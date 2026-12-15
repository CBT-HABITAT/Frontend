import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site";

type HeroProps = {
  id?: string | null;
  image?: { src: string; alt: string };
  imagePositionClass?: string;
  badgeLabels?: string[];
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  quoteHref?: string;
  quoteLabel?: string;
};

const defaultBadgeLabels = [
  "Fuite de toit",
  "Intervention rapide",
  "Garantie sur chaque chantier",
];

export function Hero({
  id = "accueil",
  image = {
    src: "/images/banniere-accueil.jpg",
    alt: "Couvreur en intervention sur une toiture pour CBT Habitat",
  },
  imagePositionClass = "object-[62%_center]",
  badgeLabels = defaultBadgeLabels,
  title = (
    <>
      Couvreur à <span className="text-brand">Balma et Toulouse</span>
    </>
  ),
  subtitle = "Couverture, charpente et urgence fuite de toiture",
  description = "Couverture, charpente, rénovation, nettoyage de toiture et zinguerie. Devis gratuit et intervention rapide en cas de fuite à Balma, Toulouse et alentours.",
  quoteHref = "/#devis",
  quoteLabel = "Demander un devis gratuit",
}: HeroProps) {
  return (
    <section
      id={id ?? undefined}
      data-hide-floating-call
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className={`object-cover ${imagePositionClass} opacity-75`}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/65 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/25" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 size-[28rem] rounded-full bg-brand/20 blur-[120px]"
        aria-hidden
      />

      <Container className="relative flex min-h-[590px] items-center py-20 sm:py-24 lg:min-h-[650px]">
        <div className="max-w-4xl">
          <Reveal>
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/20 bg-ink/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur sm:text-xs">
              {badgeLabels.map((label, index) => (
                <span key={label} className="contents">
                  {index > 0 ? <span aria-hidden>·</span> : null}
                  <span>{label}</span>
                </span>
              ))}
              <span aria-hidden>·</span>
              <a
                href={siteConfig.phoneHref}
                className="text-brand hover:text-white"
              >
                +33 6 61 12 46 34
              </a>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-8 max-w-3xl font-hero text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-balance max-[359px]:text-[2.5rem] sm:text-6xl lg:text-7xl">
              <span className="block">{title}</span>
              {subtitle ? (
                <span className="mt-2 block text-[0.72em] leading-[1.12] tracking-[-0.02em]">
                  {subtitle}
                </span>
              ) : null}
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-7 max-w-2xl text-base leading-[1.75] text-white/80 sm:text-lg">
              {description}
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                href={siteConfig.phoneHref}
                variant="light"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Icon name="phone" className="size-4" />
                Appeler le {siteConfig.phone}
              </ButtonLink>
              <ButtonLink
                href={quoteHref}
                size="lg"
                className="w-full sm:w-auto"
              >
                {quoteLabel}
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                />
              </ButtonLink>
            </div>
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Voir les ${siteConfig.googleReviewCount} avis Google de CBT Habitat, note ${siteConfig.googleReviewRating} sur 5`}
              className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-ink/55 px-4 py-3 text-left shadow-lg backdrop-blur transition-colors hover:bg-ink/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <span aria-hidden className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }, (_, index) => (
                  <Icon key={index} name="star" className="size-4 fill-current" />
                ))}
              </span>
              <span className="flex items-baseline gap-1.5 text-sm">
                <span className="font-semibold text-white">
                  {siteConfig.googleReviewRating}/5
                </span>
                <span className="text-white/75">
                  · {siteConfig.googleReviewCount} avis Google
                </span>
              </span>
              <Icon
                name="arrowUpRight"
                className="size-4 shrink-0 text-white/70"
              />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
