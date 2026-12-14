import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { ReviewsCarousel, type GoogleReview } from "./ReviewsCarousel";
import { siteConfig } from "@/lib/site";

const reviews = [
  {
    name: "Enzo Denis",
    initials: "E",
    age: "Modifié il y a 6 mois",
    rating: 4,
    text: "Lors de l'achat de notre maison, nous savions que la toiture était à refaire. Nous avons contacté cette entreprise sur recommandation du notaire. Devis reçu rapidement, travaux réalisés deux mois plus tard. Charpente vérifiée, isolation posée, tuiles remplacées. Facture conforme, aucun problème depuis. Un excellent partenaire.",
  },
  {
    name: "Germain Bousquet",
    initials: "G",
    age: "Il y a un an",
    rating: 5,
    text: "Entreprise très professionnelle. Ils ont réparé mon toit avec des matériaux de qualité et beaucoup de précision. L’équipe est sympathique, à l’écoute et toujours ponctuelle. Résultat impeccable, je suis entièrement satisfait.",
  },
  {
    name: "Auriville Beaujolie",
    initials: "A",
    age: "Il y a un an",
    rating: 5,
    text: "Excellent travail réalisé sur ma toiture par l’équipe de CBT HABITAT. Professionnels, ponctuels et très attentifs aux détails. Le nettoyage et la rénovation ont redonné une seconde vie à ma maison. Service rapide et de qualité, je recommande vivement à tous ceux qui cherchent un couvreur sérieux à Toulouse.",
  },
] satisfies GoogleReview[];

export function TestimonialsSection() {
  return (
    <section id="avis" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
            Avis de nos clients
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl">
            Ce que <span className="text-brand">nos clients</span> disent
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/65 sm:text-lg">
            Sur votre couvreur à Toulouse et en Occitanie
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-stretch lg:gap-8">
          <Reveal className="flex flex-col items-center rounded-3xl border border-ink/10 bg-cream px-6 py-7 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Excellent
            </p>
            <p className="mt-2 font-display text-5xl font-semibold leading-none text-ink">
              {siteConfig.googleReviewRating}
            </p>
            <div
              role="img"
              className="mt-3 flex items-center gap-1 text-amber-400"
              aria-label={`Note moyenne de ${siteConfig.googleReviewRating} sur 5`}
            >
              {Array.from({ length: 5 }, (_, index) => (
                <Icon
                  key={index}
                  name="star"
                  className="size-5 fill-current"
                />
              ))}
            </div>
            <p className="mt-2 text-sm text-ink/65">
              Basée sur{" "}
              <span className="font-semibold text-ink">
                {siteConfig.googleReviewCount} avis
              </span>
            </p>
            <p className="mt-4 font-bold tracking-tight text-[#4285f4]">
              Google
            </p>
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Voir tous les avis
              <Icon name="arrowUpRight" className="size-4" />
            </a>
          </Reveal>

          <Reveal className="min-w-0" delay={100}>
            <ReviewsCarousel
              reviews={reviews}
              googleReviewsUrl={siteConfig.googleReviewsUrl}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
