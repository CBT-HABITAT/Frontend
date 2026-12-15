import type { Metadata } from "next";
import Link from "next/link";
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
      "Les données personnelles transmises pour une demande de devis sont traitées selon les modalités décrites dans notre politique de confidentialité.",
      "Pour exercer vos droits, contactez-nous à l'adresse : " +
        siteConfig.email +
        ".",
    ],
  },
  {
    title: "Cookies",
    content: [
      "La refonte du site n'intègre actuellement aucun outil de mesure d'audience ni cookie publicitaire.",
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

            <p className="text-[15px] leading-relaxed text-ink/70">
              Consultez notre{" "}
              <Link
                href="/confidentialite"
                className="font-medium text-brand underline underline-offset-2"
              >
                politique de confidentialité
              </Link>{" "}
              pour en savoir plus sur les données personnelles.
            </p>

              {/*
            <Reveal>
              <p className="rounded-2xl border border-ink/10 bg-white p-5 text-xs leading-relaxed text-ink/50">
                Vérifiez que les informations relatives à l&apos;éditeur et aux
                hébergeurs correspondent aux contrats et à la configuration
                effective du site avant sa mise en ligne.
              </p>
            </Reveal>
            */}

          </div>
        </Container>
      </section>
    </>
  );
}
