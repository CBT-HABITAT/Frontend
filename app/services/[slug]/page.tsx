import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getService } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CtaSection } from "@/components/sections/CtaSection";

type Params = { slug: string };

// The whole page is driven by the route param (hero, content, related links),
// so there is no reusable App Shell to prefetch: let this route block.
export const instant = false;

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

  if (!service) return {};

  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.short,
      images: [{ url: service.image, alt: service.title }],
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

  const related = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.number}`}
        title={service.heroTitle}
        description={service.intro}
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.navTitle },
        ]}
        image={{ src: service.image, alt: service.title }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href={`/contact?service=${service.slug}#devis`}
            size="lg"
          >
            Demander un devis
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
          <ButtonLink href={siteConfig.phoneHref} variant="light" size="lg">
            <Icon name="phone" className="size-4" />
            {siteConfig.phone}
          </ButtonLink>
        </div>
      </PageHero>

      <TrustStrip />

      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Les bénéfices"
                title="Pourquoi nous confier votre projet ?"
                description="Une approche locale, transparente et durable, du premier échange à la réception des travaux."
              />

              <ul className="mt-8 space-y-4">
                {service.benefits.map((benefit, index) => (
                  <Reveal key={benefit} delay={index * 60}>
                    <li className="flex items-start gap-3 text-sm text-ink/75">
                      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                        <Icon name="check" className="size-3.5" />
                      </span>
                      {benefit}
                    </li>
                  </Reveal>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <p className="font-display text-lg font-semibold text-ink">
                  Un projet à concrétiser ?
                </p>
                <p className="mt-1.5 text-sm text-ink/60">
                  Diagnostic et devis gratuits, sans engagement.
                </p>
                <ButtonLink
                  href={`/contact?service=${service.slug}#devis`}
                  size="md"
                  className="mt-4 w-full"
                >
                  Demander un devis
                  <Icon name="arrowRight" className="size-4" />
                </ButtonLink>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Notre prestation"
                title="Ce que comprend notre intervention"
                description="Un accompagnement complet, avec des solutions adaptées à votre logement et à votre budget."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.includes.map((item, index) => (
                  <Reveal key={item.title} delay={index * 70}>
                    <div className="h-full rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ink text-white">
                        <Icon name={service.icon} className="size-4" />
                      </span>
                      <h3 className="mt-4 font-display text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/60">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ProcessSection />

      <FaqSection
        items={service.faq}
        title={`Questions sur ${service.navTitle.toLowerCase()}`}
        description="Une interrogation sur votre chantier ? Nos équipes vous répondent et vous conseillent."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="À découvrir aussi"
              title="Nos autres services"
            />
            <ButtonLink
              href="/services"
              variant="outline"
              size="md"
              className="shrink-0"
            >
              Tous les services
              <Icon name="arrowRight" className="size-4" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80} className="h-full">
                <ServiceCard service={item} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
