import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { GallerySection } from "@/components/sections/GallerySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceDetails, OtherServices } from "@/components/sections/ServiceDetails";
import { getService, services } from "@/lib/services";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  return {
    title: `${service.title} à Balma et Toulouse`,
    description: service.heroDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} à Balma et Toulouse | CBT Habitat`,
      description: service.heroDescription,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  if (service.slug === "urgence-fuite-toiture") {
    return (
      <>
        <Hero
          image={{ src: service.image, alt: service.imageAlt }}
          imagePositionClass="object-center"
          badgeLabels={["Urgence fuite", "Balma & Toulouse", "Devis gratuit"]}
          title={
            <>
              Fuite de toiture à{" "}
              <span className="text-brand">Balma et Toulouse</span>
            </>
          }
          subtitle="Diagnostic et réparation rapides"
          description="Une infiltration ? CBT Habitat recherche l'origine de la fuite, protège votre toiture si nécessaire et vous propose une réparation adaptée. Appelez-nous pour nous expliquer la situation."
          quoteHref="#devis"
          quoteLabel="Demander un diagnostic gratuit"
        />
        <ServiceDetails service={service} />
        <ProcessSection serviceSlug={service.slug} quoteHref="#devis" />
        <TestimonialsSection />
        {/*}
        <FaqSection
          eyebrow="Fuite de toiture"
          title="Les réponses à vos questions"
          description="Les bons réflexes en cas d'infiltration et le déroulement de notre intervention."
          items={[
            {
              question: "Que faire en attendant l'intervention ?",
              answer:
                "Protégez vos meubles et vos équipements, puis placez un récipient sous la fuite si vous pouvez le faire sans risque. Ne montez pas sur le toit : une toiture humide est dangereuse.",
            },
            {
              question: "Comment trouvez-vous l'origine de la fuite ?",
              answer:
                "Nous vérifions les tuiles, les raccords, la cheminée, les fenêtres de toit et les sorties de ventilation. L'eau pouvant cheminer sous la couverture, la tache au plafond n'indique pas toujours l'endroit de l'infiltration.",
            },
            {
              question: "Le diagnostic et le devis sont-ils gratuits ?",
              answer:
                "Oui, le diagnostic et le devis sont gratuits et sans engagement dans notre zone d'intervention autour de Toulouse.",
            },
            {
              question: "Dans quelles villes intervenez-vous ?",
              answer:
                "CBT Habitat intervient à Balma, Toulouse et dans les communes alentour. Appelez-nous pour vérifier la disponibilité dans votre secteur.",
            },
          ]}
        />
        */}
        <ContactSection serviceSlug={service.slug} showSupplementarySections={false} />
      </>
    );
  }

  return (
    <>
      <Hero
        id={null}
        image={{ src: service.image, alt: service.imageAlt }}
        imagePositionClass="object-center"
        badgeLabels={["Service toiture", "Devis gratuit", "Intervention locale"]}
        title={
          <>
            Couvreur à <span className="text-brand">Balma et Toulouse</span>
          </>
        }
        subtitle={service.title}
        description={service.heroDescription}
        quoteHref="#devis"
        quoteLabel="Demander un devis"
      />
      <ServiceDetails service={service} />
      <OtherServices currentSlug={service.slug} />
      <GallerySection serviceSlug={service.slug} />
      <ProcessSection serviceSlug={service.slug} />
      <TestimonialsSection />
      <ContactSection serviceSlug={service.slug} showSupplementarySections={false} />
    </>
  );
}
