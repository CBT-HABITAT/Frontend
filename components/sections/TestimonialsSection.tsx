import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapEmbed } from "@/components/site/MapEmbed";
import { siteConfig } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading
            eyebrow="Avis clients"
            align="center"
            title={
              <>
                Les avis de CBT Habitat{" "}
                <span className="text-brand">sur Google</span>
              </>
            }
          />

          <div className="mt-6 w-full max-w-4xl overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm">
            <div className="aspect-[4/3] sm:aspect-video">
              <MapEmbed
                title="Carte Google Maps de CBT Habitat à Labège"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col items-center gap-4 px-6 py-7 text-center sm:px-10">
              <div>
                <span className="flex items-center justify-center gap-2 text-sm font-semibold text-ink">
                  <Icon name="star" className="size-5 fill-brand text-brand" />
                  Avis clients sur Google Maps
                </span>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/60">
                  Consultez la fiche Google pour lire les avis et leurs
                  informations à jour.
                </p>
              </div>
              <a
                href={siteConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                Voir les avis sur Google
                <Icon name="arrowUpRight" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
