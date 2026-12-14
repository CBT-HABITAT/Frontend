import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <Container className="flex min-h-[65vh] flex-col items-center justify-center py-24 text-center">
        <Reveal>
          <p className="font-display text-[5rem] font-semibold leading-none tracking-tight text-ink/10 sm:text-[7rem]">
          404
          </p>
        </Reveal>
        <Reveal delay={70}>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Cette page a pris le large…
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/60">
          La page que vous recherchez n&apos;existe pas ou a été déplacée. Pas
          de panique : votre toiture est toujours entre de bonnes mains.
          </p>
        </Reveal>
        <Reveal delay={210} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Retour à l&apos;accueil
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
          <ButtonLink href="/#services" variant="outline" size="lg">
            Voir nos services
          </ButtonLink>
        </Reveal>
        <Reveal delay={280}>
          <p className="mt-8 text-sm text-ink/50">
          Besoin d&apos;aide ?{" "}
          <Link
            href="/#devis"
            className="font-semibold text-brand hover:underline"
          >
            Contactez-nous
          </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
