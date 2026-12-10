import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site CBT Habitat, entreprise de couverture et de rénovation énergétique à Labège, près de Toulouse.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

const sections = [
  {
    title: "Éditeur du site",
    content: [
      `${siteConfig.name} — ${siteConfig.tagline}.`,
      `Adresse : ${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}, ${siteConfig.address.country}.`,
      `Téléphone : ${siteConfig.phone} — Email : ${siteConfig.email}.`,
      "Numéro SIRET : [à compléter]. Forme juridique : [à compléter]. Capital social : [à compléter].",
      "Responsable de la publication : [à compléter].",
    ],
  },
  {
    title: "Hébergement",
    content: [
      "Le site est hébergé par : [nom de l'hébergeur à compléter].",
      "Adresse de l'hébergeur : [à compléter].",
    ],
  },
  {
    title: "Propriété intellectuelle",
    content: [
      "L'ensemble des contenus présents sur ce site (textes, images, logos, éléments graphiques) est protégé par le droit de la propriété intellectuelle. Toute reproduction ou représentation, totale ou partielle, sans autorisation écrite préalable est interdite.",
      "Les photographies de chantiers présentées sur ce site sont fournies à titre illustratif et peuvent être remplacées par des visuels définitifs.",
    ],
  },
  {
    title: "Données personnelles",
    content: [
      "Les informations transmises via le formulaire de contact sont utilisées uniquement pour répondre à votre demande et préparer un éventuel devis. Elles ne sont ni vendues ni cédées à des tiers.",
      "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition sur vos données. Pour exercer ces droits, contactez-nous à l'adresse : " +
        siteConfig.email +
        ".",
      "Les données sont conservées pendant la durée nécessaire au traitement de votre demande et aux obligations légales applicables.",
    ],
  },
  {
    title: "Cookies",
    content: [
      "Ce site n'utilise pas de cookies publicitaires. Seuls des cookies techniques nécessaires au bon fonctionnement du site peuvent être utilisés.",
      "Vous pouvez configurer votre navigateur pour refuser les cookies ; certaines fonctionnalités pourraient alors être limitées.",
    ],
  },
  {
    title: "Assurance & garanties",
    content: [
      "CBT Habitat est couvert par une assurance décennale pour ses travaux de couverture et de rénovation. Les attestations peuvent être communiquées sur demande avant le démarrage du chantier.",
      "Nos artisans sont certifiés RGE, garantissant la qualité des travaux et l'éligibilité de certaines prestations aux aides à la rénovation énergétique.",
    ],
  },
];

export default function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales"
        description="Informations relatives à l'éditeur, à l'hébergement et au traitement des données personnelles du site CBT Habitat."
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Mentions légales" },
        ]}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.content.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[15px] leading-relaxed text-ink/70"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <p className="rounded-2xl border border-ink/10 bg-white p-5 text-xs leading-relaxed text-ink/50">
              Ces mentions légales sont fournies à titre indicatif dans le cadre
              de la refonte du site. Les informations entre crochets doivent
              être complétées avec les données officielles de l&apos;entreprise
              avant la mise en ligne.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
