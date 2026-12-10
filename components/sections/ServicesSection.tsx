import { services } from "@/lib/services";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Nos services"
            title={
              <>
                Une expertise globale pour{" "}
                <span className="text-brand">votre habitat</span>
              </>
            }
            description="De la couverture à l'énergie solaire, nous prenons en charge l'ensemble de vos travaux de rénovation avec un seul interlocuteur."
          />
          <ButtonLink
            href="/services"
            variant="outline"
            size="md"
            className="shrink-0"
          >
            Tous nos services
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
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
  );
}
