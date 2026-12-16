import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Couvreur à Balma et Toulouse | CBT Habitat",
  description:
    "Couverture, charpente, rénovation, nettoyage de toiture et zinguerie. Devis gratuit et intervention rapide en cas de fuite à Balma, Toulouse et alentours.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section
        aria-label="Urgence fuite de toiture"
        className="bg-brand text-white"
      >
        <Container className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:py-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Icon name="bolt" className="size-5" />
            </span>
            <div>
              <p className="font-semibold leading-tight">
                Une fuite sur votre toiture ?
              </p>
              <p className="mt-1 text-sm text-white/85">
                Appelez CBT Habitat pour en parler directement.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 min-[380px]:flex-row min-[380px]:items-center">
            <ButtonLink
              href={siteConfig.phoneHref}
              variant="white"
              size="md"
              className="w-full min-[380px]:w-auto"
            >
              <Icon name="phone" className="size-4 text-brand" />
              Appeler le {siteConfig.phone}
            </ButtonLink>
            <Link
              href="/fuite-toiture"
              className="inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm font-semibold text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white"
            >
              En savoir plus
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
      <Hero />
      <StatsBar />
      <ServicesSection />
      <GallerySection />
      <ProcessSection />
      <TestimonialsSection />
      <CtaSection
        eyebrow="Contact & devis"
        title="Demandez votre devis gratuit"
        description="Expliquez-nous votre problème en quelques mots. Nous vous rappelons rapidement pour fixer un rendez-vous."
      />
      <ContactSection showFaqSection={false} />
    </>
  );
}
