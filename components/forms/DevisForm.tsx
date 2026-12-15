"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type {
  Dispatch,
  FormEvent,
  RefObject,
  SetStateAction,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";

type FormState = {
  name: string;
  phone: string;
  email: string;
  city: string;
  project: string;
  callTime: string;
  message: string;
  privacyNoticeAcknowledged: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function DevisUrlSync({
  nameInputRef,
  setState,
  defaultServiceSlug,
}: {
  nameInputRef: RefObject<HTMLInputElement | null>;
  setState: Dispatch<SetStateAction<FormState>>;
  defaultServiceSlug?: string;
}) {
  const searchParams = useSearchParams();
  const requestedServiceSlug = searchParams.get("service");

  useEffect(() => {
    let focusTimer: number | undefined;

    const focusNameInput = () => {
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);

      focusTimer = window.setTimeout(() => {
        const nameInput = nameInputRef.current;
        if (!nameInput) return;

        nameInput.focus({ preventScroll: true });
        nameInput.scrollIntoView({
          behavior: "instant",
          block: "center",
        });
      }, 100);
    };

    const syncFromUrl = () => {
      const requestedService = services.find(
        (service) => service.slug === requestedServiceSlug,
      );
      const defaultService = services.find(
        (service) => service.slug === defaultServiceSlug,
      );
      const selectedService = requestedService ?? defaultService;

      if (selectedService) {
        setState((current) =>
          current.project === selectedService.title
            ? current
            : { ...current, project: selectedService.title },
        );
      }

      if (window.location.hash !== "#devis" && !requestedService) return;
      focusNameInput();
    };

    const handleDocumentClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const destination = new URL(link.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== window.location.pathname ||
        destination.hash !== "#devis"
      ) {
        return;
      }

      focusNameInput();
    };

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    document.addEventListener("click", handleDocumentClick);
    return () => {
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);
      window.removeEventListener("hashchange", syncFromUrl);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [defaultServiceSlug, nameInputRef, requestedServiceSlug, setState]);

  return null;
}

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  city: "",
  project: "",
  callTime: "N'importe quand",
  message: "",
  privacyNoticeAcknowledged: false,
};

function getInitialState(serviceSlug?: string): FormState {
  const service = services.find((item) => item.slug === serviceSlug);
  return service ? { ...initialState, project: service.title } : initialState;
}

const callTimes = [
  "8h – 10h",
  "10h – 12h",
  "12h – 14h",
  "14h – 16h",
  "16h – 18h",
  "N'importe quand",
];

const fieldClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

const labelClass = "mb-2 block text-sm font-medium text-ink";

type DevisFormProps = {
  variant?: "standard" | "compact";
  title?: string;
  description?: string;
  serviceSlug?: string;
};

export function DevisForm({
  variant = "standard",
  title = "Décrivez-nous votre projet",
  description = "Réponse sous 24h ouvrées. Devis gratuit et sans engagement.",
  serviceSlug,
}: DevisFormProps) {
  const compact = variant === "compact";
  const [state, setState] = useState<FormState>(() =>
    getInitialState(serviceSlug),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setState((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const validate = () => {
    const next: FormErrors = {};

    if (!state.name.trim()) next.name = "Indiquez votre nom.";
    if (!state.phone.trim()) {
      next.phone = "Indiquez un numéro de téléphone.";
    } else if (!/^[+0-9\s().-]{8,}$/.test(state.phone)) {
      next.phone = "Le numéro semble incomplet.";
    }
    if (!compact && !state.email.trim()) {
      next.email = "Indiquez votre adresse email.";
    } else if (
      state.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)
    ) {
      next.email = "L'adresse email semble invalide.";
    }
    if (!compact) {
      if (!state.city.trim()) next.city = "Indiquez votre ville ou code postal.";
      if (!state.project) next.project = "Sélectionnez le type de projet.";
    } else if (!state.message.trim()) {
      next.message = "Décrivez brièvement votre problème.";
    }
    if (!state.privacyNoticeAcknowledged) {
      next.privacyNoticeAcknowledged =
        "Merci de confirmer avoir pris connaissance de la politique de confidentialité.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setPrepared(true);
  };

  const emailLines = [
    `Nom : ${state.name}`,
    `Téléphone : ${state.phone}`,
    ...(state.email.trim() ? [`E-mail : ${state.email}`] : []),
    ...(!compact
      ? [
          `Ville : ${state.city}`,
          `Type de projet : ${state.project}`,
          `Créneau d'appel : ${state.callTime}`,
        ]
      : []),
    ...(state.message.trim() ? [`Message :\n${state.message}`] : []),
  ];
  const mailtoHref = `mailto:${siteConfig.email}?${new URLSearchParams({
    subject: `Demande de devis CBT Habitat - ${state.name}`,
    body: emailLines.join("\n"),
  })}`;
  const urlSync = (
    <Suspense fallback={null}>
      <DevisUrlSync
        nameInputRef={nameInputRef}
        setState={setState}
        defaultServiceSlug={serviceSlug}
      />
    </Suspense>
  );

  if (prepared) {
    return (
      <>
        {urlSync}
        <div
          data-hide-floating-call-when-visible
          className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10"
        >
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand">
            <Icon name="checkCircle" className="size-7" />
          </span>
          <h2 className="mt-6 font-display text-2xl font-semibold text-ink">
            Votre demande est prête
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/65">
            Aucun message n&apos;a encore été envoyé. Ouvrez votre messagerie,
            relisez les informations, puis validez l&apos;envoi pour nous contacter.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={mailtoHref}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-brand px-7 text-[15px] font-semibold tracking-tight text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Ouvrir ma messagerie
              <Icon name="mail" className="size-4" />
            </a>
            <ButtonLink href={siteConfig.phoneHref} size="lg">
              <Icon name="phone" className="size-4" />
              {siteConfig.phone}
            </ButtonLink>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setState(getInitialState(serviceSlug));
                setErrors({});
                setPrepared(false);
              }}
            >
              Modifier ma demande
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {urlSync}
      <form
        onSubmit={onSubmit}
        noValidate
        data-hide-floating-call-when-visible
        className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8 lg:p-10"
      >
        <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            {title}
          </h2>
          <p className="mt-1.5 text-sm text-ink/55">
            {description}
          </p>
        </div>
        <span className="hidden rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand sm:inline-block">
          100% gratuit
        </span>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Nom complet <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            ref={nameInputRef}
            name="name"
            type="text"
            autoComplete="name"
            value={state.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Prénom et nom"
            className={cn(fieldClass, errors.name && "border-red-400")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name ? (
            <p id="error-name" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Téléphone <span className="text-brand">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={state.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="06 00 00 00 00"
            className={cn(fieldClass, errors.phone && "border-red-400")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
          />
          {errors.phone ? (
            <p id="error-phone" className="mt-1.5 text-xs text-red-600">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            E-mail {compact ? "(facultatif)" : <span className="text-brand">*</span>}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={state.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="vous@exemple.fr"
            className={cn(fieldClass, errors.email && "border-red-400")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
          />
          {errors.email ? (
            <p id="error-email" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          ) : null}
        </div>

        {!compact ? (
          <div>
            <label htmlFor="city" className={labelClass}>
              Ville / code postal <span className="text-brand">*</span>
            </label>
            <input
              id="city"
              name="city"
              type="text"
              autoComplete="address-level2"
              value={state.city}
              onChange={(event) => update("city", event.target.value)}
              placeholder="Toulouse 31000"
              className={cn(fieldClass, errors.city && "border-red-400")}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "error-city" : undefined}
            />
            {errors.city ? (
              <p id="error-city" className="mt-1.5 text-xs text-red-600">
                {errors.city}
              </p>
            ) : null}
          </div>
        ) : null}

        {!compact ? (
          <div className="sm:col-span-2">
            <label htmlFor="project" className={labelClass}>
              Type de projet <span className="text-brand">*</span>
            </label>
            <div className="relative">
              <select
                id="project"
                name="project"
                value={state.project}
                onChange={(event) => update("project", event.target.value)}
                className={cn(
                  fieldClass,
                  "appearance-none pr-10",
                  errors.project && "border-red-400",
                )}
                aria-invalid={Boolean(errors.project)}
                aria-describedby={errors.project ? "error-project" : undefined}
              >
                <option value="">Sélectionnez un service…</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Autre / je ne sais pas encore">
                  Autre / je ne sais pas encore
                </option>
              </select>
              <Icon
                name="chevronDown"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink/40"
              />
            </div>
            {errors.project ? (
              <p id="error-project" className="mt-1.5 text-xs text-red-600">
                {errors.project}
              </p>
            ) : null}
          </div>
        ) : null}

        {!compact ? (
          <div className="sm:col-span-2">
            <span className={labelClass}>Quand pouvons-nous vous appeler ?</span>
            <div className="flex flex-wrap gap-2">
              {callTimes.map((time) => (
                <label
                  key={time}
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                    state.callTime === time
                      ? "border-brand bg-brand text-white"
                      : "border-ink/15 bg-white text-ink/70 hover:border-ink/30",
                  )}
                >
                  <input
                    type="radio"
                    name="callTime"
                    value={time}
                    checked={state.callTime === time}
                    onChange={() => update("callTime", time)}
                    className="sr-only"
                  />
                  {time}
                </label>
              ))}
            </div>
          </div>
        ) : null}

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Votre besoin {compact ? <span className="text-brand">*</span> : null}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={state.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder={
              compact
                ? "Expliquez-nous votre problème en quelques mots…"
                : "Décrivez votre besoin, l'état de votre toiture, vos délais…"
            }
            maxLength={2000}
            className={cn(
              fieldClass,
              "resize-y",
              errors.message && "border-red-400",
            )}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
          />
          {errors.message ? (
            <p id="error-message" className="mt-1.5 text-xs text-red-600">
              {errors.message}
            </p>
          ) : null}
        </div>
        </div>

        <div className="mt-6">
          <div className="flex items-start gap-3 text-xs leading-relaxed text-ink/60">
            <input
              id="privacy-notice"
              name="privacyNoticeAcknowledged"
              type="checkbox"
              checked={state.privacyNoticeAcknowledged}
              onChange={(event) =>
                update("privacyNoticeAcknowledged", event.target.checked)
              }
              className="mt-0.5 size-4 shrink-0 rounded border-ink/25 accent-brand"
              aria-invalid={Boolean(errors.privacyNoticeAcknowledged)}
              aria-describedby={
                errors.privacyNoticeAcknowledged
                  ? "error-privacy-notice"
                  : undefined
              }
            />
            <div>
              <label htmlFor="privacy-notice" className="cursor-pointer">
                Je confirme avoir pris connaissance de la politique de
                confidentialité. Mes informations seront utilisées pour
                traiter ma demande.
              </label>
              <p className="mt-1">
                <Link
                  href="/confidentialite"
                  className="font-medium text-brand underline underline-offset-2"
                >
                  Lire la politique de confidentialité
                </Link>
              </p>
            </div>
          </div>
          {errors.privacyNoticeAcknowledged ? (
            <p id="error-privacy-notice" className="mt-1.5 text-xs text-red-600">
              {errors.privacyNoticeAcknowledged}
            </p>
          ) : null}
        </div>

        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Préparer mon e-mail
          <Icon name="send" className="size-4" />
        </Button>
        <p className="flex items-center gap-2 text-xs text-ink/50">
          <Icon name="shield" className="size-4 text-brand" />
          Vous validerez l&apos;envoi depuis votre messagerie.
        </p>
        </div>
      </form>
    </>
  );
}
