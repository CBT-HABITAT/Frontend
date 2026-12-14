import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceImageCard } from "@/components/sections/ServiceImageCard";
import { services } from "@/lib/services";

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Nos services"
            title="Nos services de couverture à Balma et Toulouse"
            description="De la simple tuile déplacée à la rénovation complète, nous nous occupons de votre toiture, du diagnostic jusqu'au nettoyage du chantier."
          />
          <ButtonLink
            href="/#devis"
            size="md"
            className="shrink-0"
          >
            Parler de mon projet
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={(index % 3) * 80}
              className={
                index >= services.length - 2
                  ? "h-full lg:col-span-3"
                  : "h-full lg:col-span-2"
              }
            >
              <ServiceImageCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
