import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Avis d'exemple : à remplacer par les avis clients réels de CBT Habitat.
const testimonials = [
  {
    quote:
      "Une équipe sérieuse et à l'écoute. Notre toiture a été refaite en un temps record, avec un rendu impeccable. Je recommande vivement.",
    name: "Sophie M.",
    city: "Toulouse",
    service: "Rénovation de toiture",
  },
  {
    quote:
      "Nous avons fait isoler les combles et installer une VMC. La maison est plus saine et les factures ont baissé. Merci pour les conseils.",
    name: "Julien R.",
    city: "Balma",
    service: "Isolation & ventilation",
  },
  {
    quote:
      "Ravalement de façade réalisé avec soin. Chantier propre, équipe ponctuelle et devis respecté. Un vrai professionnalisme.",
    name: "Nathalie D.",
    city: "Labège",
    service: "Rénovation de façade",
  },
];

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
                Ce que nos clients disent de{" "}
                <span className="text-brand">CBT Habitat</span>
              </>
            }
          />
          <div className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white px-5 py-2.5 shadow-sm">
            <span className="flex items-center gap-0.5 text-brand">
              {Array.from({ length: 5 }).map((_, index) => (
                <Icon key={index} name="star" className="size-4 fill-current" />
              ))}
            </span>
            <span className="text-sm font-semibold text-ink">5/5</span>
            <span className="text-sm text-ink/50">· Plus de 200 clients satisfaits</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 90} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-7 shadow-sm">
                <span className="flex items-center gap-0.5 text-brand">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Icon
                      key={starIndex}
                      name="star"
                      className="size-4 fill-current"
                    />
                  ))}
                </span>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/75">
                  « {testimonial.quote} »
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-white">
                    {testimonial.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-ink/50">
                      {testimonial.city} · {testimonial.service}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
