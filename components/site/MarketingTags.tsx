"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import {
  marketingConsentStorageKey,
  pendingLeadStorageKey,
} from "@/lib/marketing";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

type ConsentChoice = "accepted" | "rejected";
type ConsentState = "loading" | "unknown" | ConsentChoice;
type ScriptStatus = "pending" | "ready" | "failed" | "disabled";

const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() ?? "";
const googleAdsConversionLabel =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim() ?? "";
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";

const hasGoogleAds =
  /^AW-\d+$/.test(googleAdsId) &&
  /^[A-Za-z0-9_=-]+$/.test(googleAdsConversionLabel);
const hasMetaPixel = /^\d+$/.test(metaPixelId);
const hasMarketingTags = hasGoogleAds || hasMetaPixel;

function subscribeToConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("cbt-marketing-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cbt-marketing-consent-change", callback);
  };
}

function getConsentSnapshot(): ConsentState {
  try {
    const storedConsent = window.localStorage.getItem(
      marketingConsentStorageKey,
    );
    return storedConsent === "accepted" || storedConsent === "rejected"
      ? storedConsent
      : "unknown";
  } catch (error) {
    console.error("Could not read the marketing consent preference.", error);
    return "unknown";
  }
}

function getServerConsentSnapshot(): ConsentState {
  return "loading";
}

function clearPendingLead() {
  try {
    window.sessionStorage.removeItem(pendingLeadStorageKey);
  } catch (error) {
    console.error("Could not clear the lead conversion marker.", error);
  }
}

export function MarketingTags() {
  const pathname = usePathname();
  const storedConsent = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [sessionConsent, setSessionConsent] =
    useState<ConsentChoice | null>(null);
  const consent = sessionConsent ?? storedConsent;
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [googleStatus, setGoogleStatus] = useState<ScriptStatus>(
    hasGoogleAds ? "pending" : "disabled",
  );
  const [metaStatus, setMetaStatus] = useState<ScriptStatus>(
    hasMetaPixel ? "pending" : "disabled",
  );
  const metaPageViewKey = useRef<string | null>(null);
  const conversionSent = useRef(false);

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;

    const hasPartialGoogleConfig = Boolean(
      googleAdsId || googleAdsConversionLabel,
    );
    if (hasPartialGoogleConfig && !hasGoogleAds) {
      console.error(
        "Google Ads tracking requires a valid conversion ID and label.",
      );
    }
    if (metaPixelId && !hasMetaPixel) {
      console.error("Meta Pixel tracking requires a numeric pixel ID.");
    }
  }, []);

  useEffect(() => {
    if (consent !== "rejected" || typeof window.gtag !== "function") return;

    window.gtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }, [consent]);

  useEffect(() => {
    if (consent !== "accepted" || metaStatus !== "ready" || !hasMetaPixel) {
      if (consent !== "accepted") metaPageViewKey.current = null;
      return;
    }

    const pageViewKey = `${consent}:${pathname}`;
    if (metaPageViewKey.current === pageViewKey) return;
    metaPageViewKey.current = pageViewKey;

    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    } else {
      console.error("Meta Pixel loaded without initializing its event queue.");
    }
  }, [consent, metaStatus, pathname]);

  useEffect(() => {
    if (pathname !== "/merci") {
      conversionSent.current = false;
      return;
    }

    let hasPendingLead = false;
    try {
      hasPendingLead =
        window.sessionStorage.getItem(pendingLeadStorageKey) === "true";
    } catch (error) {
      console.error("Could not read the lead conversion marker.", error);
      return;
    }

    if (!hasPendingLead) return;
    if (!hasMarketingTags || consent === "rejected") {
      clearPendingLead();
      return;
    }
    if (consent !== "accepted") return;
    if (googleStatus === "pending" || metaStatus === "pending") return;
    if (conversionSent.current) return;

    conversionSent.current = true;
    if (hasGoogleAds && googleStatus === "ready") {
      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: `${googleAdsId}/${googleAdsConversionLabel}`,
        });
      } else {
        console.error("Google Ads loaded without initializing gtag.");
      }
    }
    if (hasMetaPixel && metaStatus === "ready") {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead");
      } else {
        console.error("Meta Pixel loaded without initializing its event queue.");
      }
    }
    clearPendingLead();
  }, [consent, googleStatus, metaStatus, pathname]);

  function chooseConsent(choice: Exclude<ConsentChoice, null>) {
    try {
      window.localStorage.setItem(marketingConsentStorageKey, choice);
    } catch (error) {
      console.error("Could not save the marketing consent preference.", error);
    }
    setSessionConsent(choice);
    window.dispatchEvent(new Event("cbt-marketing-consent-change"));
    setPreferencesOpen(false);
  }

  if (!hasMarketingTags) return null;

  return (
    <>
      {consent === "accepted" && hasGoogleAds ? (
        <>
          <Script id="google-ads-bootstrap" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function() {
                window.dataLayer.push(arguments);
              };
              window.gtag('js', new Date());
              window.gtag('config', '${googleAdsId}', { send_page_view: false });
            `}
          </Script>
          <Script
            id="google-ads-script"
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
            strategy="afterInteractive"
            onReady={() => setGoogleStatus("ready")}
            onError={(error) => {
              console.error("Could not load the Google Ads tag.", error);
              setGoogleStatus("failed");
            }}
          />
        </>
      ) : null}
      {consent === "accepted" && hasMetaPixel ? (
        <>
          <Script id="meta-pixel-bootstrap" strategy="afterInteractive">
            {`
              if (!window.fbq) {
                window.fbq = function() {
                  (window.fbq.queue = window.fbq.queue || []).push(arguments);
                };
                window.fbq.queue = [];
                window.fbq.loaded = true;
                window.fbq.version = '2.0';
              }
              window.fbq('init', '${metaPixelId}');
            `}
          </Script>
          <Script
            id="meta-pixel-script"
            src="https://connect.facebook.net/en_US/fbevents.js"
            strategy="afterInteractive"
            onReady={() => setMetaStatus("ready")}
            onError={(error) => {
              console.error("Could not load the Meta Pixel.", error);
              setMetaStatus("failed");
            }}
          />
        </>
      ) : null}

      {(consent === "accepted" || consent === "rejected") &&
      !preferencesOpen ? (
        <button
          type="button"
          onClick={() => setPreferencesOpen(true)}
          className="fixed bottom-4 left-4 z-[60] rounded-full border border-ink/15 bg-white px-3 py-2 text-xs font-medium text-ink shadow-md"
        >
          Préférences cookies
        </button>
      ) : null}

      {consent !== "loading" &&
      (consent === "unknown" || preferencesOpen) ? (
        <aside
          role="dialog"
          aria-label="Préférences de consentement marketing"
          className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-3xl rounded-2xl border border-ink/10 bg-white p-5 shadow-2xl sm:p-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-lg font-semibold text-ink">
                Préférences cookies
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink/65">
                Avec votre accord, Google Ads et Meta mesurent les visites et
                demandes issues des campagnes. Aucun champ du formulaire
                n&apos;est transmis à ces outils.
              </p>
              <Link
                href="/confidentialite#cookies"
                className="mt-2 inline-flex text-sm font-medium text-brand underline underline-offset-2"
              >
                En savoir plus
              </Link>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => chooseConsent("rejected")}
                className="rounded-full border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-ink/[0.04]"
              >
                Refuser
              </button>
              <button
                type="button"
                onClick={() => chooseConsent("accepted")}
                className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
              >
                Accepter
              </button>
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
}
