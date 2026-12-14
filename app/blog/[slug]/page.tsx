import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getRelatedPosts, posts } from "@/lib/posts";
import type { PostBlock } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/PostCard";
import { CtaSection } from "@/components/sections/CtaSection";

type Params = { slug: string };

// The whole page is driven by the route param (hero, cover, content, related
// posts), so there is no reusable App Shell to prefetch: let this route block.
export const instant = false;

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

function renderBlock(block: PostBlock, index: number) {
  switch (block.type) {
    case "p":
      return (
        <p key={index} className="text-[15px] leading-relaxed text-ink/75 sm:text-base">
          {block.text}
        </p>
      );
    case "h2":
      return (
        <h2
          key={index}
          className="pt-4 font-display text-2xl font-semibold tracking-tight text-ink"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={index}
          className="pt-2 font-display text-xl font-semibold tracking-tight text-ink"
        >
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={index} className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/75">
              <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                <Icon name="check" className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={index} className="space-y-2.5">
          {block.items.map((item, itemIndex) => (
            <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/75">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
                {itemIndex + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote
          key={index}
          className="rounded-r-2xl border-l-2 border-brand bg-white px-5 py-4 font-display text-lg font-medium italic leading-relaxed text-ink/80"
        >
          {block.text}
        </blockquote>
      );
    default:
      return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const related = getRelatedPosts(post.slug);

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <article>
              <Reveal>
                <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover"
                    preload
                  />
                </div>
              </Reveal>

              <Reveal className="mt-6 flex flex-wrap items-center gap-2.5 text-xs text-ink/50">
                <span className="rounded-full bg-ink/5 px-2.5 py-1 font-medium text-ink/70">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="calendar" className="size-3.5" />
                  {formatDate(post.date)}
                </span>
                <span className="size-1 rounded-full bg-ink/25" />
                <span>{post.readingTime} de lecture</span>
              </Reveal>

              <div className="mt-8 space-y-5">
                {post.blocks.map((block, index) => (
                  <Reveal key={index} delay={(index % 4) * 60}>
                    {renderBlock(block, index)}
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-10 flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-white">
                    {post.author.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{post.author}</p>
                    <p className="text-xs text-ink/50">
                      Couvreur & rénovation à Toulouse
                    </p>
                  </div>
                </div>
                <ButtonLink href="/#devis" variant="outline" size="md">
                  Demander un conseil
                  <Icon name="arrowRight" className="size-4" />
                </ButtonLink>
              </Reveal>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <Reveal className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
                <div className="relative z-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                    Un projet ?
                  </p>
                  <h2 className="mt-3 font-display text-xl font-semibold">
                    Parlons de votre rénovation
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    Diagnostic et devis gratuits, sans engagement.
                  </p>
                  <ButtonLink href="/#devis" size="md" className="mt-5 w-full">
                    Demander un devis
                    <Icon name="arrowRight" className="size-4" />
                  </ButtonLink>
                  <a
                    href={siteConfig.phoneHref}
                    className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brand"
                  >
                    <Icon name="phone" className="size-4 text-brand" />
                    {siteConfig.phone}
                  </a>
                </div>
              </Reveal>

              <Reveal className="rounded-3xl border border-ink/10 bg-white p-6">
                <p className="font-display text-base font-semibold text-ink">
                  À lire aussi
                </p>
                <ul className="mt-4 space-y-4">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/blog/${item.slug}`}
                        className="group flex gap-3"
                      >
                        <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="64px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </span>
                        <span>
                          <span className="line-clamp-2 text-sm font-medium text-ink transition-colors group-hover:text-brand">
                            {item.title}
                          </span>
                          <span className="mt-1 block text-[11px] text-ink/45">
                            {item.readingTime} de lecture
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                <span className="h-px w-6 bg-brand" />
                À découvrir aussi
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Nos autres conseils
              </h2>
            </div>
            <ButtonLink
              href="/blog"
              variant="outline"
              size="md"
              className="shrink-0"
            >
              Tous les articles
              <Icon name="arrowRight" className="size-4" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80} className="h-full">
                <PostCard post={item} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
