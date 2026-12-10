import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  { icon: "shield", label: "Certifié RGE" },
  { icon: "users", label: "200+ clients" },
  { icon: "star", label: "Avis Google" },
  { icon: "calendar", label: "Devis gratuit" },
] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src="/images/hero-toiture.jpg"
        alt="Couvreur CBT Habitat en intervention sur une toiture à Toulouse"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 size-[28rem] rounded-full bg-brand/20 blur-[120px]"
        aria-hidden
      />

      <Container className="relative pb-28 pt-20 sm:pt-28 lg:pb-36 lg:pt-32">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur">
              <span className="size-1.5 rounded-full bg-brand" />
              Couvreur certifié RGE · Toulouse &amp; Occitanie
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-[4.3rem]">
              Donnez une nouvelle vie à{" "}
              <span className="text-brand">votre habitat.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Toiture, isolation, façade, ventilation et énergie solaire : CBT
              Habitat réalise vos travaux de rénovation avec des artisans
              qualifiés, certifiés RGE, partout à Toulouse et en Occitanie.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                href="/contact"
                size="lg"
                className="w-full sm:w-auto"
              >
                Demander mon devis gratuit
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                />
              </ButtonLink>
              <ButtonLink
                href="/services"
                variant="light"
                size="lg"
                className="w-full sm:w-auto"
              >
                Découvrir nos services
                <Icon name="arrowUpRight" className="size-4" />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <ul className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/80 sm:grid-cols-4">
              {highlights.map((highlight) => (
                <li key={highlight.label} className="flex items-center gap-2">
                  <Icon name={highlight.icon} className="size-4 text-brand" />
                  {highlight.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>

      <div className="pointer-events-none absolute bottom-8 right-8 hidden items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white/50 lg:flex">
        <span className="h-px w-10 bg-white/30" />
        Découvrir
      </div>
    </section>
  );
}
