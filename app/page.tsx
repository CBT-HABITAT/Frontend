import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Couvreur à Balma et Toulouse | CBT Habitat",
  description:
    "Couverture, charpente, rénovation, nettoyage de toiture et zinguerie. Devis gratuit et intervention rapide en cas de fuite à Balma, Toulouse et alentours.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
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
