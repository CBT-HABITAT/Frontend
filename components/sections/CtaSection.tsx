import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function CtaSection({
  eyebrow = "Votre projet",
  title = "Un projet de rénovation ? Parlons-en.",
  description = "Décrivez-nous votre besoin : un conseiller vous recontacte rapidement pour une première analyse et un devis gratuit.",
  className,
}: Props) {
  return (
    <section className={cn("pt-12 pb-6 sm:pt-16 sm:pb-8", className)}>
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-16">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
          <div
            className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-brand/30 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 size-64 rounded-full bg-brand/10 blur-3xl"
            aria-hidden
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <Reveal className="max-w-2xl">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                <span className="h-px w-6 bg-brand" />
                {eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                {description}
              </p>
            </Reveal>

            <Reveal
              className="flex flex-col gap-3 sm:flex-row lg:flex-col"
              delay={100}
            >
              <ButtonLink href="/#devis" size="lg" className="w-full sm:w-auto">
                Demander un devis gratuit
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                />
              </ButtonLink>
              <ButtonLink
                href={siteConfig.phoneHref}
                variant="light"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Icon name="phone" className="size-4" />
                {siteConfig.phone}
              </ButtonLink>
            </Reveal>
          </div>

          <ul className="relative z-10 mt-10 grid gap-3 border-t border-white/10 pt-6 text-sm text-white/70 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.trust.map((item, index) => (
              <li key={item}>
                <Reveal
                  className="flex items-center gap-2"
                  delay={(index % 4) * 70}
                >
                  <Icon name="checkCircle" className="size-4 text-brand" />
                  {item}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
