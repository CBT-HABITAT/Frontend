import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site CBT Habitat, entreprise de couverture à Labège, près de Toulouse.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

const sections = [
  {
    title: "Éditeur du site",
    content: [
      `Le présent site, accessible à l'adresse ${siteConfig.url}, est édité par :`,
      "Caubet Jason",
      "Nom commercial : CBT Habitat",
      "Rue de la découverte, 31670 Labège, France",
      "SIRET : 884 396 300 00011",
      "Directeur de la publication : Caubet Jason.",
    ],
  },
  {
    title: "Hébergement",
    content: [
      "Production : OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.",
      "Préproduction : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.",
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
      "Nos artisans disposent de la certification RGE. Les domaines couverts sont précisés dans les attestations disponibles sur demande.",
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
            {sections.map((section, index) => (
              <Reveal key={section.title} delay={(index % 3) * 70}>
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
              </Reveal>
            ))}

            <Reveal>
              <p className="rounded-2xl border border-ink/10 bg-white p-5 text-xs leading-relaxed text-ink/50">
                Vérifiez que les informations relatives à l&apos;éditeur et aux
                hébergeurs correspondent aux contrats et à la configuration
                effective du site avant sa mise en ligne.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
