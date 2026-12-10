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
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,42,51,0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/35 hover:shadow-[0_24px_50px_-28px_rgba(15,42,51,0.45)] sm:p-7">
                <div
                  className="pointer-events-none absolute -right-10 -top-12 size-36 rounded-full bg-brand/5 blur-2xl transition-colors duration-300 group-hover:bg-brand/15"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-brand/35 to-transparent"
                  aria-hidden
                />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex size-14 items-center justify-center rounded-2xl border border-brand/10 bg-gradient-to-br from-brand-50 to-white text-brand shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon
                      name={service.icon}
                      className="size-6 transition-transform duration-300 group-hover:rotate-[-4deg]"
                    />
                  </span>
                  <span
                    className="font-display text-5xl leading-none font-semibold tracking-tight text-ink/[0.06] transition-colors group-hover:text-brand/20"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand">
                  {service.title}
                </h3>
                <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">
                  {service.description}
                </p>
                <Link
                  href="/contact"
                  className="relative mt-6 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-sm font-semibold text-brand"
                >
                  <span>Demander un devis</span>
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-50 transition-colors group-hover:bg-brand group-hover:text-white">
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
