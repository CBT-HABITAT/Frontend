import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { getServicePath, services } from "@/lib/services";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const companyLinks = [
  { label: "Nos réalisations", href: "/#realisations" },
  { label: "Contact & devis", href: "/#devis" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand/15 blur-3xl"
        aria-hidden
      />

      <Container className="relative pt-16 pb-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.8fr_0.7fr_1.05fr]">
          <Reveal>
            <div className="inline-flex rounded-2xl bg-white px-5 py-3 shadow-lg shadow-black/20">
              <Logo />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
              CBT Habitat vous accompagne pour vos travaux de toiture,
              charpente et zinguerie à Balma, Toulouse et alentours.
            </p>
            <p className="mt-3 text-xs text-white/45">
              SIRET : 884 396 300 00011
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/80">
              <Icon name="shield" className="size-4 text-brand" />
              Artisans certifiés RGE
            </div>
            <SocialLinks className="mt-5" />
          </Reveal>

          <Reveal delay={80}>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Nos services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={getServicePath(service.slug)}
                    className="text-white/70 transition-colors hover:text-brand"
                  >
                    {service.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160}>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Entreprise
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={240}>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Contact
            </h3>
            <div className="mt-5 space-y-4 text-sm text-white/70">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 text-lg font-semibold text-white transition-colors hover:text-brand"
              >
                <Icon name="phone" className="size-4 text-brand" />
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Icon name="mail" className="size-4 text-brand" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Icon name="mapPin" className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.postalCode} {siteConfig.address.city}
                </span>
              </a>
              <p className="flex items-center gap-3">
                <Icon name="clock" className="size-4 text-brand" />
                {siteConfig.hours}
              </p>
            </div>
            <ButtonLink
              href="/#devis"
              variant="primary"
              size="md"
              className="mt-6 w-full"
            >
              Demander un devis
              <Icon name="arrowRight" className="size-4" />
            </ButtonLink>
          </Reveal>
        </div>

        {/*
        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
            Zones d&apos;intervention
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            {siteConfig.zones.join(" · ")}
          </p>
        </div>
        */}

        <Reveal className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {siteConfig.name}. Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-white"
            >
              Mentions légales
            </Link>
            <a
              href="#contenu"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              Retour en haut
              <Icon name="arrowUpRight" className="size-3.5" />
            </a>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
}
