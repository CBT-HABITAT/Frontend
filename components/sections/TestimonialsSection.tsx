import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section id="avis" className="bg-cream py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
            Avis
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl">
            Ce que disent nos clients
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-ink/70">
            <Icon name="star" className="size-5 fill-brand text-brand" />
            <span className="font-semibold text-ink">
              {siteConfig.googleReviewRating} sur 5
            </span>
            <span>sur Google,</span>
            <span className="font-semibold text-ink">
              {siteConfig.googleReviewCount} avis
            </span>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto"
            >
              <Icon name="star" className="size-4 fill-current" />
              Laisser un avis sur Google
            </a>
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto"
            >
              Voir la fiche et tous les avis
              <Icon name="arrowUpRight" className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
