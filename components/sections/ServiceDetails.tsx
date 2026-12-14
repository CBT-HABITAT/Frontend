import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceImageCard } from "@/components/sections/ServiceImageCard";
import { services, type Service } from "@/lib/services";

export function ServiceDetails({ service }: { service: Service }) {
  return (
    <section className="bg-white pb-20 pt-12 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title={service.title} />
          <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-ink/70 sm:text-base">
            {service.description.map((paragraph, index) => (
              <Reveal key={paragraph} delay={(index % 3) * 70}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-ink/10 bg-cream/60 p-6 sm:p-8 lg:flex lg:flex-col">
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Ce que comprend l&apos;intervention
            </h2>
            <ul className="mt-6 space-y-4 lg:flex lg:flex-1 lg:flex-col lg:justify-between lg:space-y-0">
              {service.includes.map((item, index) => (
                <li key={item}>
                  <Reveal
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink/70"
                    delay={(index % 4) * 60}
                  >
                    <Icon
                      name="check"
                      className="mt-0.5 size-4 shrink-0 text-brand"
                    />
                    {item}
                  </Reveal>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Les signes qui doivent vous alerter
            </h2>
            <ul className="mt-6 space-y-4">
              {service.warningSigns.map((item, index) => (
                <li key={item}>
                  <Reveal
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink/70"
                    delay={(index % 4) * 60}
                  >
                    <span
                      aria-hidden
                      className="mt-2 size-2 shrink-0 rounded-full bg-brand"
                    />
                    {item}
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-ink/10 pt-5 text-sm italic leading-relaxed text-ink/65">
              {service.warningConclusion}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex justify-center">
          <ButtonLink
            href="#devis"
            size="lg"
            className="w-full hover:-translate-y-0.5 sm:w-auto sm:min-w-56"
          >
            Demander un devis
            <Icon
              name="arrowRight"
              className="size-4 transition-transform group-hover/btn:translate-x-1"
            />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

export function OtherServices({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const otherServices = services.filter(
    (service) => service.slug !== currentSlug,
  );

  return (
    <section className="bg-cream/60 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Nos autres services
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl">
            Découvrez nos autres services de toiture
          </h2>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {otherServices.map((service, index) => (
            <li key={service.slug} className="h-full">
              <Reveal className="h-full" delay={(index % 2) * 80}>
                <ServiceImageCard service={service} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
