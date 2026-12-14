import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: Crumb[];
  image?: { src: string; alt: string };
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  image,
  children,
}: Props) {
  return (
    <section
      data-hide-floating-call
      className="relative overflow-hidden bg-ink text-white"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div
        className="pointer-events-none absolute -right-32 top-0 size-[30rem] rounded-full bg-brand/20 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 size-80 rounded-full bg-brand/10 blur-[100px]"
        aria-hidden
      />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav aria-label="Fil d'Ariane" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
              {breadcrumb.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{crumb.label}</span>
                  )}
                  {index < breadcrumb.length - 1 ? (
                    <span className="text-white/25">/</span>
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="max-w-3xl">
            {eyebrow ? (
              <Reveal>
                <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                  <span className="h-px w-6 bg-brand" />
                  {eyebrow}
                </p>
              </Reveal>
            ) : null}
            <Reveal delay={80}>
              <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {title}
              </h1>
            </Reveal>
            {description ? (
              <Reveal delay={160}>
                <div className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                  {description}
                </div>
              </Reveal>
            ) : null}
            {children ? (
              <Reveal delay={240}>
                <div className="mt-8">{children}</div>
              </Reveal>
            ) : null}
          </div>

          {image ? (
            <Reveal delay={200} className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/30">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1000}
                  height={750}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                  preload
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl sm:flex">
                <Icon name="shield" className="size-5 text-brand" />
                <div className="leading-tight">
                  <p className="text-sm font-semibold">Artisans RGE</p>
                  <p className="text-[11px] text-ink/55">Travaux garantis</p>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
