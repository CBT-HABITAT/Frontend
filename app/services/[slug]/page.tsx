import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { GallerySection } from "@/components/sections/GallerySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServiceDetails, OtherServices } from "@/components/sections/ServiceDetails";
import { getService, services } from "@/lib/services";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return [
    ...services.map((service) => ({ slug: service.slug })),
    { slug: "urgence-fuite-toiture" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(
    slug === "urgence-fuite-toiture" ? "fuite-toiture" : slug,
  );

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

export default function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  return (
    <Suspense fallback={<ServicePageLoading />}>
      <ServicePageContent params={params} />
    </Suspense>
  );
}

function ServicePageLoading() {
  return (
    <div
      role="status"
      className="flex min-h-[50vh] items-center justify-center bg-cream px-5"
    >
      <p className="text-sm text-ink/60">Chargement du service…</p>
    </div>
  );
}

async function ServicePageContent({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (slug === "urgence-fuite-toiture") {
    permanentRedirect("/services/fuite-toiture");
  }

  const service = getService(slug);

  if (!service) notFound();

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
