import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site";

const features = [
  {
    icon: "wrench",
    title: "Intervention rapide",
    text: "Des conseils personnalisés et une prise en charge réactive de votre projet.",
  },
  {
    icon: "shield",
    title: "Artisans certifiés RGE",
    text: "Des équipes qualifiées et formées en continu, pour des travaux durables.",
  },
  {
    icon: "roof",
    title: "Expertise toiture",
    text: "Des solutions adaptées à votre couverture, de la réparation à la rénovation.",
  },
  {
    icon: "layers",
    title: "Solutions complètes",
    text: "De la recherche de fuite à la zinguerie et au nettoyage, nous prenons soin de votre toiture.",
  },
] as const;

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="/images/about-chantier.jpg"
                alt="Artisan CBT Habitat sur un chantier de couverture"
                width={1200}
                height={900}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-brand px-6 py-5 text-white shadow-xl shadow-brand/30 sm:-right-6">
              <p className="font-display text-4xl font-semibold leading-none">
                8+
              </p>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/85">
                années
                <br />
                d&apos;expérience
              </p>
            </div>

            <div className="absolute -left-3 top-8 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-ink/10 sm:flex">
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand">
                <Icon name="shield" className="size-5" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-ink">Certifié RGE</p>
                <p className="text-[11px] text-ink/55">Travaux éligibles aux aides</p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Pourquoi CBT Habitat"
              title={
                <>
                  Des artisans locaux,{" "}
                  <span className="text-brand">un engagement durable</span>
                </>
              }
              description="Présents à Toulouse, Labège, Balma et dans toute l'Occitanie, nous accompagnons chaque projet avec exigence, transparence et proximité."
            />

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {features.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 70}>
                  <div className="flex gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand">
                      <Icon name={feature.icon} className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/a-propos" variant="dark" size="md">
                En savoir plus sur nous
                <Icon name="arrowRight" className="size-4" />
              </ButtonLink>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
              >
                <Icon name="phone" className="size-4 text-brand" />
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
