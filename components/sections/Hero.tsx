import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <Image
        src="/images/banniere-accueil.jpg"
        alt="Couvreur en intervention sur une toiture pour CBT Habitat"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[62%_center] opacity-75"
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
              <span>Fuite de toit</span>
              <span aria-hidden>·</span>
              <span>Intervention rapide</span>
              <span aria-hidden>·</span>
              <span>Garantie sur chaque chantier</span>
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
            <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-[4.2rem]">
              Couvreur à <span className="text-brand">Balma et Toulouse</span> :
              couverture, charpente et urgence fuite de toiture
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
              Couverture, charpente, rénovation, nettoyage de toiture et
              zinguerie. Devis gratuit et intervention rapide en cas de fuite à
              Balma, Toulouse et alentours.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                href={siteConfig.phoneHref}
                variant="light"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Icon name="phone" className="size-4" />
                +33 6 61 12 46 34
              </ButtonLink>
              <ButtonLink
                href="/contact"
                size="lg"
                className="w-full sm:w-auto"
              >
                Demander un devis gratuit
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
