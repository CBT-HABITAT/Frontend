import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { DevisForm } from "@/components/forms/DevisForm";
import { FaqSection } from "./FaqSection";
import { ZonesSection } from "./ZonesSection";
import { MapEmbed } from "@/components/site/MapEmbed";
import { SocialLinks } from "@/components/site/SocialLinks";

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

export function ContactSection() {
  return (
    <>
      <section
        id="devis"
        className="scroll-mt-24 bg-cream/60 py-20 sm:py-24 lg:py-28"
      >
        <Container>
          <div className="mb-10 max-w-3xl">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              <span className="h-px w-6 bg-brand" />
              Contact & devis
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
              Parlons de votre projet
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/65 sm:text-lg">
              Décrivez-nous votre besoin : un conseiller vous recontacte sous
              24h ouvrées pour une première analyse et un devis gratuit.
            </p>
          </div>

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
                  <h3 className="mt-2 font-display text-xl font-semibold">
                    Parlons directement
                  </h3>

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
                  <MapEmbed loading="lazy" />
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
