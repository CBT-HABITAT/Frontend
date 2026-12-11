import type { Metadata } from "next";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Nos services de rénovation",
  description:
    "Toiture, isolation thermique, façade, électricité, humidité et panneaux solaires : découvrez tous les services de CBT Habitat à Toulouse et en Occitanie.",
  alternates: { canonical: "/services" },
};

const generalFaq = [
  {
    question: "Intervenez-vous à Toulouse et en Occitanie ?",
    answer:
      "Oui. Nos équipes se déplacent à Toulouse, Labège, Balma, Ramonville-Saint-Agne, Castanet-Tolosan, Blagnac, Colomiers, Muret et plus largement dans toute l'Occitanie.",
  },
  {
    question: "Le devis est-il vraiment gratuit ?",
    answer:
      "Oui, le diagnostic et le devis sont gratuits et sans engagement. Un technicien peut se déplacer pour évaluer précisément votre projet.",
  },
  {
    question: "Puis-je regrouper plusieurs travaux ?",
    answer:
      "Absolument. Toiture, isolation, façade, ventilation et solaire peuvent être coordonnés pour un projet global, avec un seul interlocuteur et un planning optimisé.",
  },
  {
    question: "Vos travaux sont-ils éligibles aux aides ?",
    answer:
      "Une partie de nos prestations peut être éligible aux dispositifs de rénovation énergétique. Nous vous accompagnons dans l'identification des aides et la constitution de votre dossier.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title={
          <>
            Toutes les compétences pour{" "}
            <span className="text-brand">votre habitat</span>
          </>
        }
        description="Un seul interlocuteur pour vos travaux de toiture, d'isolation, de façade, de ventilation et d'énergie solaire, à Toulouse et en Occitanie."
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Services" },
        ]}
        image={{
          src: "/images/service-toiture.jpg",
          alt: "Couvreur CBT Habitat au travail sur une toiture",
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact#devis" size="lg">
            Demander un devis gratuit
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
          <ButtonLink
            href={siteConfig.phoneHref}
            variant="light"
            size="lg"
          >
            <Icon name="phone" className="size-4" />
            {siteConfig.phone}
          </ButtonLink>
        </div>
      </PageHero>

      <TrustStrip />

      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              <span className="h-px w-6 bg-brand" />
              Notre expertise
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
              Des solutions complètes,{" "}
              <span className="text-brand">du diagnostic à la réalisation</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/65 sm:text-lg">
              Chaque intervention commence par une analyse de votre logement et
              de vos besoins. Nous vous proposons ensuite la solution la plus
              adaptée, avec un devis clair et détaillé.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal
                key={service.slug}
                delay={(index % 3) * 80}
                className="h-full"
              >
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSection />

      <FaqSection
        items={generalFaq}
        title="Les questions que l'on nous pose souvent"
        description="Vous ne trouvez pas votre réponse ? Appelez-nous, nous vous répondrons avec plaisir."
      />

      <CtaSection />
    </>
  );
}
