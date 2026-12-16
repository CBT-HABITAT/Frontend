import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    icon: "phone",
    title: "Votre appel",
    text: "Vous nous expliquez le problème en quelques minutes. Nous vous disons tout de suite si c'est urgent.",
  },
  {
    number: "02",
    icon: "search",
    title: "La visite",
    text: "Nous montons sur le toit pour trouver l'origine du problème. Une fuite ne se voit presque jamais depuis le sol.",
  },
  {
    number: "03",
    icon: "clipboard",
    title: "Le devis",
    text: "Un devis clair et détaillé, gratuit et sans engagement.",
  },
  {
    number: "04",
    icon: "wrench",
    title: "Le chantier",
    text: "Dates respectées, abords protégés et chantier nettoyé à la fin.",
  },
] as const;

export function ProcessSection({
  serviceSlug,
  quoteHref: quoteHrefOverride,
}: {
  serviceSlug?: string;
  quoteHref?: string;
} = {}) {
  const quoteHref =
    quoteHrefOverride ??
    (serviceSlug
      ? `/?${new URLSearchParams({ service: serviceSlug })}#devis`
      : "/#devis");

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
      <div
        aria-hidden
        className="pointer-events-none absolute right-10 top-8 hidden size-20 opacity-35 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.75) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-72 -right-56 size-[34rem] rounded-full border border-brand/50"
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            eyebrow="Notre méthode"
            align="left"
            tone="dark"
            title={
              <>
                Comment ça{" "}
                <span className="text-brand">se passe ?</span>
              </>
            }
            description="De votre appel à la fin du chantier, en 4 étapes simples."
          />

          <div className="flex w-fit items-center gap-6 rounded-2xl border border-white/15 bg-white/[0.07] px-6 py-5 backdrop-blur-sm">
            <div>
              <p className="font-display text-2xl font-semibold text-brand">4</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-white/70">
                étapes claires
              </p>
            </div>
            <span className="h-9 w-px bg-white/10" aria-hidden />
            <div>
              <p className="font-display text-2xl font-semibold text-brand">1</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-white/70">
                interlocuteur unique
              </p>
            </div>
          </div>
        </div>

        <ol className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.number} className="relative flex h-full flex-col pt-14">
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute left-1/2 top-7 z-0 hidden h-px w-[calc(100%+1.5rem)] bg-gradient-to-r from-brand/80 via-white/35 to-white/20 lg:block"
                />
              ) : null}

              <span className="absolute left-1/2 top-0 z-20 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-brand text-white shadow-[0_0_0_6px_var(--color-ink),0_12px_28px_-16px_rgba(253,120,1,0.7)]">
                <span className="font-display text-lg font-bold">
                  {step.number}
                </span>
              </span>

              <Reveal delay={index * 90} className="relative z-10 flex w-full flex-1 flex-col">
                <div className="group relative flex min-h-[260px] w-full flex-1 flex-col overflow-hidden rounded-3xl border border-white/70 bg-white p-6 text-left shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-black/15">
                  <svg
                    aria-hidden
                    className="pointer-events-none absolute bottom-0 right-0 z-0 h-14 w-28"
                    viewBox="0 0 112 56"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M112 0C94 24 76 48 0 56h112Z"
                      fill="var(--color-brand-50)"
                    />
                    <path
                      d="M112 34C90 45 72 54 38 56h74Z"
                      fill="var(--color-brand)"
                    />
                  </svg>
                  <span className="relative z-10 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand sm:size-14">
                    <Icon name={step.icon} className="size-5 sm:size-6" />
                  </span>
                  <h3 className="relative z-10 mt-4 font-display text-xl font-semibold text-ink sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="relative z-10 mt-2 text-base leading-relaxed text-ink/70">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
          <ButtonLink href={quoteHref} size="lg">
            Demander un devis gratuit
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
          <span
            aria-hidden
            className="hidden h-10 w-px bg-white/35 sm:block"
          />
          <p className="text-xs text-white/50">
            Devis gratuit et sans engagement
          </p>
        </div>
      </Container>
    </section>
  );
}
