import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { DevisForm } from "@/components/forms/DevisForm";
import { FaqSection } from "./FaqSection";
import { ZonesSection } from "./ZonesSection";
import { SocialLinks } from "@/components/site/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";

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

export function ContactSection({
  serviceSlug,
  showSupplementarySections = true,
  showFaqSection = true,
}: {
  serviceSlug?: string;
  showSupplementarySections?: boolean;
  showFaqSection?: boolean;
} = {}) {
  return (
    <>
      <section
        id="devis"
        className="scroll-mt-24 bg-cream/60 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16"
      >
        <Container>
          <div className="mb-10 max-w-3xl">
            <Reveal>
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                <span className="h-px w-6 bg-brand" />
                Contact & devis
              </p>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
                Parlons de votre projet
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-4 text-base leading-relaxed text-ink/65 sm:text-lg">
                Décrivez-nous votre besoin : un conseiller vous recontacte sous
                24h ouvrées pour une première analyse et un devis gratuit.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-8">
            <Reveal>
              <DevisForm serviceSlug={serviceSlug} />
            </Reveal>

            <aside>
              <Reveal
                delay={80}
                className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8"
              >
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
                <div
                  className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand/25 blur-3xl"
                  aria-hidden
                />
                <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-center">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                      Coordonnées
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold">
                      Parlons directement
                    </h3>

                    <div className="mt-5 grid gap-4 text-sm text-white/70 sm:grid-cols-2">
                      <a
                        href={siteConfig.phoneHref}
                        className="flex items-center gap-3 text-lg font-semibold text-white transition-colors hover:text-brand"
                      >
                        <Icon name="phone" className="size-4 shrink-0 text-brand" />
                        {siteConfig.phone}
                      </a>
                      <a
                        href={siteConfig.emailHref}
                        className="flex items-center gap-3 transition-colors hover:text-white"
                      >
                        <Icon name="mail" className="size-4 shrink-0 text-brand" />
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
                        <Icon name="clock" className="size-4 shrink-0 text-brand" />
                        {siteConfig.hours}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div className="flex items-center justify-between gap-4">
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
                        {guarantees.map((item, index) => (
                          <li key={item}>
                            <Reveal
                              className="flex items-start gap-2 text-xs leading-snug text-white/75"
                              delay={(index % 4) * 60}
                            >
                              <Icon
                                name="check"
                                className="mt-0.5 size-3.5 shrink-0 text-brand"
                              />
                              {item}
                            </Reveal>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      {showSupplementarySections ? (
        <>
          <ZonesSection className="pb-12 pt-8 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-16" />
          {showFaqSection ? (
            <FaqSection
              items={contactFaq}
              title="Avant de nous contacter"
              description="Quelques réponses utiles pour préparer votre demande et gagner du temps."
            />
          ) : null}
        </>
      ) : null}
    </>
  );
}
