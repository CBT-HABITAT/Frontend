import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/PostCard";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Blog & conseils",
  description:
    "Conseils d'experts CBT Habitat : entretien de toiture, isolation, humidité, aides à la rénovation énergétique et projets de rénovation à Toulouse.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Astuces & blog"
        title={
          <>
            Nos conseils pour{" "}
            <span className="text-brand">bien entretenir</span> votre habitat
          </>
        }
        description="Démoussage, isolation, humidité, aides à la rénovation : nos guides pratiques pour vous aider à faire les bons choix."
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Blog" },
        ]}
      />

      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          {featured ? (
            <Reveal>
              <article className="group grid overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm lg:grid-cols-2">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="relative block aspect-[16/11] overflow-hidden lg:aspect-auto"
                  aria-label={featured.title}
                >
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                    À la une
                  </span>
                </Link>

                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink/50">
                    <span className="rounded-full bg-ink/5 px-2.5 py-1 font-medium text-ink/70">
                      {featured.category}
                    </span>
                    <span>{formatDate(featured.date)}</span>
                    <span className="size-1 rounded-full bg-ink/25" />
                    <span>{featured.readingTime} de lecture</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-balance text-ink sm:text-3xl">
                    <Link href={`/blog/${featured.slug}`}>
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink/65 sm:text-base">
                    {featured.excerpt}
                  </p>
                  <ButtonLink
                    href={`/blog/${featured.slug}`}
                    variant="dark"
                    size="md"
                    className="mt-6 self-start"
                  >
                    Lire l&apos;article
                    <Icon name="arrowRight" className="size-4" />
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ) : null}

          {rest.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, index) => (
                <Reveal key={post.slug} delay={index * 80} className="h-full">
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      <CtaSection
        eyebrow="Besoin d'un conseil ?"
        title="Une question sur votre toiture ou votre isolation ?"
        description="Nos artisans vous répondent et vous accompagnent dans le choix des solutions adaptées à votre logement."
      />
    </>
  );
}
