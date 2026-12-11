import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { PageHero } from "@/components/sections/PageHero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { DevisForm } from "@/components/forms/DevisForm";
import { ZonesSection } from "@/components/sections/ZonesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { SocialLinks } from "@/components/site/SocialLinks";
import { MapEmbed } from "@/components/site/MapEmbed";

export const metadata: Metadata = {
  title: "Contact & devis gratuit",
  description:
    "Demandez votre devis gratuit CBT Habitat : couvreur, isolation, façade et rénovation énergétique à Toulouse et en Occitanie. Réponse sous 24h ouvrées.",
  alternates: { canonical: "/contact" },
};

const contactFaq = [
  {
    question: "Sous quel délai suis-je recontacté ?",
    answer:
      "Nous nous engageons à vous répondre sous 24h ouvrées. Pour les demandes urgentes (fuite, infiltration), nous vous invitons à nous appeler directement.",
  },
  {
    question: "Le déplacement est-il payant ?",
    answer:
      "Non. Le diagnostic et le devis sont gratuits et sans engagement dans notre zone d'intervention autour de Toulouse.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Nous acceptons les virements, chèques et moyens de paiement classiques. Un échéancier peut être étudié selon la nature du projet.",
  },
  {
    question: "Travaillez-vous avec des assurances ?",
    answer:
      "Oui. Nos travaux sont couverts par une assurance décennale. Nous fournissons les attestations nécessaires avant le démarrage du chantier.",
  },
];

const guarantees = [
  "Devis gratuit et détaillé",
  "Artisans certifiés RGE",
  "Assurance décennale",
  "Un interlocuteur unique",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & devis"
        title={
          <>
            Demandez votre{" "}
            <span className="text-brand">devis gratuit</span>
          </>
        }
        description="Décrivez-nous votre projet : un conseiller vous recontacte rapidement pour une première analyse et un devis détaillé, sans engagement."
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Contact" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-brand"
          >
            <Icon name="phone" className="size-4 text-brand" />
            {siteConfig.phone}
          </a>
          <span className="inline-flex items-center gap-2">
            <Icon name="clock" className="size-4 text-brand" />
            {siteConfig.hours}
          </span>
        </div>
      </PageHero>

      <TrustStrip />

      <section
        id="devis"
        className="scroll-mt-24 pb-10 pt-16 sm:pb-12 sm:pt-20 lg:pb-14 lg:pt-24"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] lg:items-start">
            <DevisForm />

            <aside className="space-y-5">
              <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
                <div
                  className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand/25 blur-3xl"
                  aria-hidden
                />
                <div className="relative z-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                    Coordonnées
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold">
                    Parlons de votre projet
                  </h2>

                  <div className="mt-5 space-y-4 text-sm text-white/70">
                    <a
                      href={siteConfig.phoneHref}
                      className="flex items-center gap-3 text-lg font-semibold text-white transition-colors hover:text-brand"
                    >
                      <Icon name="phone" className="size-4 text-brand" />
                      {siteConfig.phone}
                    </a>
                    <a
                      href={siteConfig.emailHref}
                      className="flex items-center gap-3 transition-colors hover:text-white"
                    >
                      <Icon name="mail" className="size-4 text-brand" />
                      {siteConfig.email}
                    </a>
                    <a
                      href={siteConfig.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start gap-3 transition-colors hover:text-white"
                    >
                      <Icon
                        name="mapPin"
                        className="mt-0.5 size-4 shrink-0 text-brand"
                      />
                      <span>
                        {siteConfig.address.street}
                        <br />
                        {siteConfig.address.postalCode} {siteConfig.address.city}
                      </span>
                    </a>
                    <p className="flex items-center gap-3">
                      <Icon name="clock" className="size-4 text-brand" />
                      {siteConfig.hours}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-white/80">
                      <Icon name="shield" className="size-4 text-brand" />
                      Certifié RGE
                    </span>
                    <SocialLinks />
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                      Pourquoi nous choisir ?
                    </p>
                    <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
                      {guarantees.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-snug text-white/75"
                        >
                          <Icon
                            name="check"
                            className="mt-0.5 size-3.5 shrink-0 text-brand"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Notre atelier
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink/60">
                      {siteConfig.address.street}, {siteConfig.address.postalCode}{" "}
                      {siteConfig.address.city}
                    </p>
                  </div>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                    <Icon name="mapPin" className="size-5" />
                  </span>
                </div>
                <div className="mt-4 aspect-video overflow-hidden rounded-2xl border border-ink/10 bg-ink/5">
                  <MapEmbed />
                </div>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-all hover:gap-3"
                >
                  Voir l&apos;itinéraire dans Google Maps
                  <Icon name="arrowUpRight" className="size-4" />
                </a>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <ZonesSection className="pb-20 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-16" />

      <FaqSection
        items={contactFaq}
        title="Avant de nous contacter"
        description="Quelques réponses utiles pour préparer votre demande et gagner du temps."
      />
    </>
  );
}
