import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ZonesSection } from "@/components/sections/ZonesSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "À propos de CBT Habitat",
  description:
    "Découvrez CBT Habitat, entreprise de couverture à Labège, près de Toulouse. Urgences, charpente, rénovation et zinguerie par des artisans locaux.",
  alternates: { canonical: "/a-propos" },
};

const values = [
  {
    icon: "wrench",
    title: "Savoir-faire",
    text: "Des artisans qualifiés et expérimentés, formés en continu aux bonnes pratiques du métier.",
  },
  {
    icon: "clipboard",
    title: "Transparence",
    text: "Un diagnostic honnête, un devis clair et détaillé, et un chantier mené sans mauvaise surprise.",
  },
  {
    icon: "mapPin",
    title: "Proximité",
    text: "Une équipe locale, disponible et à votre écoute, à Toulouse et dans toute l'Occitanie.",
  },
  {
    icon: "leaf",
    title: "Engagement",
    text: "Des solutions durables et performantes, pensées pour votre confort et pour durer.",
  },
] as const;

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Toiture rénovée par CBT Habitat" },
  { src: "/images/gallery-6.jpg", alt: "Travaux de couverture et zinguerie" },
  { src: "/images/gallery-9.jpg", alt: "Couverture en ardoise" },
  {
    src: "/images/realisations/toiture-22.webp",
    alt: "Toiture en tuiles dans un environnement résidentiel",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={
          <>
            Professionnel, innovant,{" "}
            <span className="text-brand">fiable.</span>
          </>
        }
        description="CBT Habitat est une entreprise de couverture basée à Labège, au cœur de la région toulousaine. Nous intervenons sur tous types de travaux de toiture."
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "À propos" },
        ]}
        image={{
          src: "/images/about-chantier.jpg",
          alt: "Artisan CBT Habitat en intervention sur un toit",
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/#devis" size="lg">
            Parler de mon projet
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
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Notre histoire"
                title="Un acteur local de la rénovation"
              />
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/70">
                <Reveal>
                  <p>
                    CBT Habitat accompagne particuliers et professionnels pour
                    leurs travaux de couverture, de charpente et de zinguerie.
                    Basés à Labège, nous intervenons dans toute la région
                    toulousaine et en Occitanie.
                  </p>
                </Reveal>
                <Reveal delay={70}>
                  <p>
                    Notre force&nbsp;: une équipe locale qui vous accompagne de
                    la recherche de fuite aux travaux de couverture, de
                    charpente, de nettoyage et de zinguerie.
                  </p>
                </Reveal>
                <Reveal delay={140}>
                  <p>
                    Nous croyons qu&apos;un beau chantier est d&apos;abord un
                    chantier bien préparé. Chaque projet démarre par un
                    diagnostic honnête et un devis détaillé, sans mauvaise
                    surprise.
                  </p>
                </Reveal>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {siteConfig.stats.map((stat, index) => (
                  <Reveal
                    key={stat.label}
                    delay={(index % 4) * 70}
                    className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm"
                  >
                    <p className="font-display text-3xl font-semibold text-ink">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink/50">
                      {stat.label}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {galleryImages.map((image, index) => (
                  <Reveal
                    key={image.src}
                    delay={(index % 4) * 70}
                    className="relative aspect-square overflow-hidden rounded-2xl"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-cover"
                    />
                  </Reveal>
                ))}
              </div>

              <Reveal className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
                <div className="relative z-10 flex items-center gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
                    <Icon name="shield" className="size-6" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">
                      Certifié RGE
                    </p>
                    <p className="mt-0.5 text-sm text-white/65">
                      Des travaux éligibles aux aides à la rénovation
                      énergétique.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Nos valeurs"
            align="center"
            title={
              <>
                Ce qui guide{" "}
                <span className="text-brand">chacun de nos chantiers</span>
              </>
            }
            description="Quatre principes simples, appliqués du premier rendez-vous à la réception de vos travaux."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="h-full rounded-3xl border border-ink/10 bg-cream/60 p-6">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
                    <Icon name={value.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ZonesSection />
      <CtaSection />
    </>
  );
}
