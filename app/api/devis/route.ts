import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site";

const maxBodyBytes = 10_000;
const rateLimitWindowMs = 10 * 60 * 1000;
const maxSubmissionsPerWindow = 5;
const allowedCallTimes = new Set([
  "8h – 10h",
  "10h – 12h",
  "12h – 14h",
  "14h – 16h",
  "16h – 18h",
  "N'importe quand",
]);

const submissionWindows = new Map<string, { count: number; resetAt: number }>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readRequiredString(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length > 0 && normalized.length <= maxLength
    ? normalized
    : null;
}

function readOptionalString(value: unknown, maxLength: number) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length <= maxLength ? normalized : null;
}

function getRateLimitRetryAfter(ipAddress: string) {
  const now = Date.now();

  for (const [key, window] of submissionWindows) {
    if (window.resetAt <= now) submissionWindows.delete(key);
  }

  const current = submissionWindows.get(ipAddress);
  if (current) {
    if (current.count >= maxSubmissionsPerWindow) {
      return Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    }

    current.count += 1;
    return null;
  }

  if (submissionWindows.size >= 1000) {
    const oldestAddress = submissionWindows.keys().next().value;
    if (oldestAddress) submissionWindows.delete(oldestAddress);
  }

  submissionWindows.set(ipAddress, {
    count: 1,
    resetAt: now + rateLimitWindowMs,
  });
  return null;
}

function jsonError(message: string, status: number, headers?: HeadersInit) {
  return Response.json({ message }, { status, headers });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) {
    return jsonError("Requête non autorisée.", 403);
  }

  try {
    const protocol =
      request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
      new URL(request.url).protocol.slice(0, -1);
    if (
      (protocol !== "http" && protocol !== "https") ||
      new URL(origin).origin !== `${protocol}://${host}`
    ) {
      return jsonError("Requête non autorisée.", 403);
    }
  } catch {
    return jsonError("Requête non autorisée.", 403);
  }

  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim();
  if (contentType !== "application/json") {
    return jsonError("Format de requête invalide.", 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > maxBodyBytes) {
    return jsonError("La demande est trop volumineuse.", 413);
  }

  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > maxBodyBytes) {
    return jsonError("La demande est trop volumineuse.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return jsonError("Le contenu de la demande est invalide.", 400);
  }

  if (!isRecord(payload)) {
    return jsonError("Le contenu de la demande est invalide.", 400);
  }

  const variant = payload.variant;
  const name = readRequiredString(payload.name, 100);
  const phone = readRequiredString(payload.phone, 24);
  const email = readOptionalString(payload.email, 254);
  const city = readOptionalString(payload.city, 120);
  const project = readOptionalString(payload.project, 120);
  const callTime = readOptionalString(payload.callTime, 40);
  const message = readOptionalString(payload.message, 2000);
  const website = readOptionalString(payload.website, 200);

  if (
    (variant !== "standard" && variant !== "compact") ||
    !name ||
    name.length < 2 ||
    !phone ||
    !/^[+0-9\s().-]{8,24}$/.test(phone) ||
    email === null ||
    (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    city === null ||
    project === null ||
    callTime === null ||
    (callTime !== "" && !allowedCallTimes.has(callTime)) ||
    message === null ||
    website === null ||
    payload.privacyNoticeAcknowledged !== true
  ) {
    return jsonError(
      "Vérifiez les informations obligatoires du formulaire puis réessayez.",
      400,
    );
  }

  if (website) {
    return jsonError("La demande n'a pas pu être traitée.", 400);
  }

  if (
    (variant === "standard" && (!email || !city || !project)) ||
    (variant === "compact" && !message)
  ) {
    return jsonError(
      "Vérifiez les informations obligatoires du formulaire puis réessayez.",
      400,
    );
  }

  const smtpUser = process.env.GMAIL_SMTP_USER?.trim();
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const smtpHost = process.env.GMAIL_SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.GMAIL_SMTP_PORT || 465);
  const recipient = process.env.CBT_CONTACT_EMAIL?.trim() || siteConfig.email;

  if (
    !smtpUser ||
    !appPassword ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(smtpUser) ||
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65535 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)
  ) {
    console.error("Gmail SMTP email delivery is not configured correctly.");
    return jsonError(
      "L'envoi est momentanément indisponible. Réessayez plus tard ou contactez-nous par téléphone.",
      503,
    );
  }

  const ipAddress =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const retryAfter = getRateLimitRetryAfter(ipAddress);
  if (retryAfter !== null) {
    return jsonError(
      "Trop de demandes ont été envoyées. Réessayez dans quelques minutes.",
      429,
      { "Retry-After": String(retryAfter) },
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: appPassword,
    },
  });

  const emailLines = [
    "Nouvelle demande de devis depuis le site CBT Habitat",
    "",
    `Nom : ${name}`,
    `Téléphone : ${phone}`,
    ...(email ? [`E-mail : ${email}`] : []),
    ...(city ? [`Ville : ${city}`] : []),
    ...(project ? [`Type de projet : ${project}`] : []),
    ...(variant === "standard" ? [`Créneau d'appel : ${callTime}`] : []),
    "",
    "Votre besoin :",
    message || "Non renseigné",
  ];

  try {
    await transporter.sendMail({
      from: {
        name: "CBT Habitat",
        address: smtpUser,
      },
      to: recipient,
      replyTo: email || undefined,
      subject: "Nouvelle demande de devis - CBT Habitat",
      text: emailLines.join("\n"),
    });
  } catch (error) {
    console.error("Failed to send a CBT Habitat quote request email.", error);
    return jsonError(
      "Votre demande n'a pas pu être envoyée. Réessayez plus tard ou contactez-nous par téléphone.",
      502,
    );
  }

  return Response.json({ ok: true });
}
