import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  {
    icon: "bolt",
    title: "Urgence fuite de toiture",
    description: "Mise hors d'eau rapide et réparation durable.",
  },
  {
    icon: "roof",
    title: "Couverture",
    description: "Pose et réparation de tuiles et ardoises.",
  },
  {
    icon: "building",
    title: "Charpente",
    description: "Réparation et renforcement de charpente.",
  },
  {
    icon: "layers",
    title: "Rénovation de toiture",
    description: "Réfection partielle ou complète de votre toit.",
  },
  {
    icon: "sparkles",
    title: "Nettoyage de toiture",
    description: "Démoussage et traitement hydrofuge.",
  },
  {
    icon: "wrench",
    title: "Zinguerie",
    description: "Gouttières, chéneaux et descentes d'eau.",
  },
] as const;

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Nos services"
            title="Nos services de couverture à Balma et Toulouse"
            description="De la simple tuile déplacée à la rénovation complète, nous nous occupons de votre toiture du diagnostic jusqu'au nettoyage du chantier."
          />
          <ButtonLink
            href="/services"
            size="md"
            className="shrink-0"
          >
            Découvrir tous les services
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={(index % 3) * 80}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,42,51,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_50px_-28px_rgba(15,42,51,0.35)] sm:p-7">
                <div
                  className="pointer-events-none absolute inset-x-7 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden
                />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white">
                    <Icon
                      name={service.icon}
                      className="size-5"
                    />
                  </span>
                  <span className="rounded-full border border-ink/10 bg-cream px-3 py-1 font-display text-xs font-semibold tracking-[0.12em] text-ink/55 transition-colors group-hover:border-brand/20 group-hover:bg-brand-50 group-hover:text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-brand sm:text-xl">
                  {service.title}
                </h3>
                <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-ink/70">
                  {service.description}
                </p>
                <Link
                  href="/contact#devis"
                  className="relative mt-6 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-sm font-semibold text-ink/70 transition-colors group-hover:text-brand"
                >
                  <span>Demander un devis</span>
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon name="arrowRight" className="size-4" />
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
