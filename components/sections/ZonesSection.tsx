import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site";

export function ZonesSection({
  className = "py-20 sm:py-24 lg:py-28",
}: {
  className?: string;
}) {
  return (
    <section className={className}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Zones d'intervention"
              title={
                <>
                  Toulouse et{" "}
                  <span className="text-brand">toute l&apos;Occitanie</span>
                </>
              }
              description="Nos équipes se déplacent à Toulouse, Labège, Balma, Ramonville, Castanet, Blagnac, Colomiers, Muret et dans toute la région."
            />

            <Reveal
              delay={70}
              className="mt-7 flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand">
                <Icon name="mapPin" className="size-5" />
              </span>
              <div className="text-sm">
                <p className="font-semibold text-ink">Notre atelier</p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block text-ink/65 transition-colors hover:text-brand"
                >
                  {siteConfig.address.street}, {siteConfig.address.postalCode}{" "}
                  {siteConfig.address.city}
                </a>
                <p className="mt-1 text-ink/50">{siteConfig.hours}</p>
              </div>
            </Reveal>

            <Reveal delay={140} className="mt-6 inline-flex">
              <ButtonLink href="/#devis" size="md">
                Vérifier ma zone d&apos;intervention
                <Icon name="arrowRight" className="size-4" />
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-xl shadow-ink/20 sm:p-8">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand/25 blur-3xl"
              aria-hidden
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white/70">
                  Nous intervenons notamment à
                </p>
                <Icon name="mapPin" className="size-5 text-brand" />
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {siteConfig.zones.map((zone) => (
                  <li
                    key={zone}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[13px] text-white/80"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                    {zone}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-white/70">
                  Un doute sur votre commune&nbsp;?
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brand"
                >
                  <Icon name="phone" className="size-4 text-brand" />
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
