import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DevisForm } from "@/components/forms/DevisForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/site/Logo";
import { getService } from "@/lib/services";
import { siteConfig } from "@/lib/site";

function getRoofLeakService() {
  const service = getService("fuite-toiture");
  if (!service) {
    throw new Error(
      "The roof-leak service is missing from the service catalogue.",
    );
  }
  return service;
}

const service = getRoofLeakService();

const description =
  "Fuite de toiture à Balma, Toulouse et alentours ? Appelez CBT Habitat pour trouver l'origine de l'infiltration et demander un devis gratuit.";

export const metadata: Metadata = {
  title: "Fuite de toiture à Toulouse et Balma",
  description,
  alternates: { canonical: "/fuite-toiture" },
  openGraph: {
    title: "Fuite de toiture à Toulouse et Balma | CBT Habitat",
    description,
    images: [{ url: service.image, alt: service.imageAlt }],
  },
};

const faqs = [
  {
    question: "Que faire en attendant l'intervention ?",
    answer:
      "Protégez vos meubles et vos équipements, puis placez un récipient sous la fuite si vous pouvez le faire sans risque. Ne montez pas sur le toit : une toiture humide est dangereuse.",
  },
  {
    question: "Comment trouvez-vous l'origine de la fuite ?",
    answer:
      "Nous vérifions les tuiles, les raccords, la cheminée, les fenêtres de toit et les sorties de ventilation. L'eau peut cheminer sous la couverture : la tache au plafond n'indique pas toujours l'endroit de l'infiltration.",
  },
  {
    question: "Le diagnostic et le devis sont-ils gratuits ?",
    answer:
      "Oui, le diagnostic et le devis sont gratuits et sans engagement dans notre zone d'intervention autour de Toulouse.",
  },
  {
    question: "Dans quelles villes intervenez-vous ?",
    answer:
      "CBT Habitat intervient à Balma, Toulouse et dans les communes alentour. Appelez-nous pour vérifier la disponibilité dans votre secteur.",
  },
];

export default function RoofLeakLandingPage() {
  return (
    <>
      <header className="border-b border-ink/10 bg-white">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Logo compact linkToHome={false} />
          <ButtonLink
            href={siteConfig.phoneHref}
            size="md"
            data-visible-phone-number
          >
            <Icon name="phone" className="size-4" />
            Appeler {siteConfig.phone}
          </ButtonLink>
        </Container>
      </header>

      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src={service.image}
          alt="Couvreur CBT Habitat réparant une fuite de toiture à Toulouse"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/60" />
        <Container className="relative grid gap-8 py-12 sm:py-16 md:min-h-[620px] md:grid-cols-[1fr_0.85fr] md:items-center md:gap-10 md:py-16 lg:gap-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
              <Icon name="bolt" className="size-4 text-brand" />
              Fuite de toiture · Balma & Toulouse
            </p>
            <h1 className="mt-6 font-hero text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
              Une fuite de toiture ?{" "}
              <span className="mt-2 block text-brand">
                On vous aide à agir.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Tache au plafond ou infiltration après la pluie ? Nous
              recherchons l&apos;origine de la fuite et vous proposons une
              solution adaptée. Appelez-nous pour expliquer la situation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={siteConfig.phoneHref}
                size="lg"
                className="w-full sm:w-auto"
                data-visible-phone-number
              >
                <Icon name="phone" className="size-4" />
                Appeler le {siteConfig.phone}
              </ButtonLink>
              <ButtonLink
                href="#devis"
                variant="light"
                size="lg"
                className="w-full sm:w-auto"
              >
                Demander à être rappelé
                <Icon name="arrowRight" className="size-4" />
              </ButtonLink>
            </div>
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
            >
              <span className="flex gap-0.5 text-amber-400" aria-hidden>
                {Array.from({ length: 5 }, (_, index) => (
                  <Icon
                    key={index}
                    name="star"
                    className="size-4 fill-current"
                  />
                ))}
              </span>
              <span>
                <strong className="text-white">
                  {siteConfig.googleReviewRating}/5
                </strong>{" "}
                · {siteConfig.googleReviewCount} avis Google
              </span>
            </a>
          </div>

          <div id="devis" className="scroll-mt-28">
            <DevisForm
              variant="compact"
              serviceSlug={service.slug}
              title="Décrivez-nous la fuite"
              description="Laissez votre numéro : nous vous rappelons rapidement."
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-white">
        <Container>
          <ul className="grid gap-3 py-5 text-sm font-medium text-ink/75 sm:grid-cols-3 sm:py-6">
            {[
              "Diagnostic et devis gratuits",
              "Intervention à Balma et Toulouse",
              "Assurance décennale",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Icon
                  name="checkCircle"
                  className="size-4 shrink-0 text-brand"
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Repérer l&apos;infiltration
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl">
                Les signes d&apos;une fuite de toiture
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/65">
                Une fuite peut s&apos;aggraver et l&apos;eau peut apparaître loin
                de son point d&apos;entrée. Faites vérifier votre toit dès les
                premiers signes.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.warningSigns.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4 text-sm leading-relaxed text-ink/75"
                >
                  <Icon
                    name="checkCircle"
                    className="mt-0.5 size-4 shrink-0 text-brand"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Une intervention ciblée
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl">
              Trouver la cause, puis réparer
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/65">
              Nous vérifions la toiture et ses raccords pour identifier
              l&apos;origine de l&apos;infiltration avant de vous proposer les
              travaux nécessaires.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-cream p-5 text-sm leading-relaxed text-ink/75"
              >
                <Icon
                  name="check"
                  className="mt-0.5 size-4 shrink-0 text-brand"
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ProcessSection serviceSlug={service.slug} quoteHref="#devis" />
      <TestimonialsSection />
      {/*}
      <FaqSection
        eyebrow="Urgence fuite"
        title="Vos questions sur les fuites de toiture"
        description="Les bons réflexes et le déroulement de notre intervention."
        items={faqs}
      />
      */}

      <section className="bg-brand py-12 text-white sm:py-16">
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Vous avez une fuite ? Parlons-en.
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Appelez-nous directement ou laissez-nous votre numéro.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={siteConfig.phoneHref}
              variant="white"
              size="lg"
              className="w-full sm:w-auto"
              data-visible-phone-number
            >
              <Icon name="phone" className="size-4 text-brand" />
              Appeler le {siteConfig.phone}
            </ButtonLink>
            <ButtonLink
              href="#devis"
              variant="light"
              size="lg"
              className="w-full sm:w-auto"
            >
              Être rappelé
            </ButtonLink>
          </div>
        </Container>
      </section>

      <footer className="bg-ink py-6 text-sm text-white/70">
        <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>CBT Habitat · Couvreur à Balma et Toulouse</p>
          <nav aria-label="Informations légales" className="flex gap-5">
            <Link
              href="/mentions-legales"
              className="underline underline-offset-4 hover:text-white"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="underline underline-offset-4 hover:text-white"
            >
              Confidentialité
            </Link>
          </nav>
        </Container>
      </footer>
    </>
  );
}
