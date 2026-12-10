import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    icon: "search",
    title: "Contact & analyse",
    text: "Un conseiller vous contacte pour discuter de votre projet et analyser vos besoins.",
  },
  {
    number: "02",
    icon: "ruler",
    title: "Étude technique",
    text: "Un technicien qualifié évalue la faisabilité des travaux et vous remet un devis détaillé.",
  },
  {
    number: "03",
    icon: "clipboard",
    title: "Validation & planning",
    text: "Vous validez le devis et nous planifions les travaux selon vos disponibilités.",
  },
  {
    number: "04",
    icon: "wrench",
    title: "Réalisation",
    text: "Nos artisans certifiés RGE interviennent avec soin pour un résultat de qualité.",
  },
] as const;

export function ProcessSection() {
  return (
    <section
      id="methode"
      className="relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-25" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 size-[28rem] rounded-full bg-brand/10 blur-[130px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-brand/15 blur-[120px]"
        aria-hidden
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            eyebrow="Notre méthode"
            align="left"
            tone="dark"
            title={
              <>
                Votre projet en{" "}
                <span className="text-brand">4 étapes simples</span>
              </>
            }
            description="De la première prise de contact à la réception des travaux, nous avançons avec vous, en toute transparence."
          />

          <div className="flex w-fit items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 backdrop-blur-sm">
            <div>
              <p className="font-display text-2xl font-semibold text-brand">4</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-white/50">
                étapes claires
              </p>
            </div>
            <span className="h-9 w-px bg-white/10" aria-hidden />
            <div>
              <p className="font-display text-2xl font-semibold text-brand">1</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-white/50">
                interlocuteur unique
              </p>
            </div>
          </div>
        </div>

        <ol className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.number} className="relative flex flex-col">
              {index < steps.length - 1 ? (
                <>
                  <span
                    aria-hidden
                    className="absolute left-8 top-8 hidden h-px w-[calc(100%+1.5rem)] -translate-y-1/2 bg-gradient-to-r from-brand/60 to-brand/10 lg:block"
                  />
                  <span
                    aria-hidden
                    className="absolute -bottom-8 left-8 h-8 w-px bg-gradient-to-b from-brand/40 to-brand/5 sm:hidden"
                  />
                </>
              ) : null}

              <Reveal delay={index * 90} className="flex w-full flex-1 flex-col">
                <div className="relative z-10 flex size-16 items-center justify-center rounded-2xl border border-brand/30 bg-ink shadow-[0_0_0_6px_var(--color-ink),0_12px_28px_-16px_rgba(253,120,1,0.7)]">
                  <span
                    className="absolute inset-2 rounded-xl bg-brand/10"
                    aria-hidden
                  />
                  <span className="relative font-display text-xl font-semibold text-brand">
                    {step.number}
                  </span>
                </div>

                <div className="group relative mt-6 flex w-full flex-1 flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white/[0.07] hover:shadow-2xl hover:shadow-black/20">
                  <span
                    className="pointer-events-none absolute right-4 top-4 font-display text-6xl font-semibold leading-none text-white/[0.05] transition-colors duration-300 group-hover:text-brand/10"
                    aria-hidden
                  >
                    {step.number}
                  </span>

                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon name={step.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <ButtonLink href="/contact" size="lg">
            Décrivez-nous votre projet
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
          <p className="text-xs text-white/50">
            Réponse sous 24h ouvrées · Devis gratuit et sans engagement
          </p>
        </div>
      </Container>
    </section>
  );
}
