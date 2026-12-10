import { posts } from "@/lib/posts";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostCard } from "./PostCard";

export function BlogSection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Astuces & blog"
            title={
              <>
                Nos conseils pour{" "}
                <span className="text-brand">bien entretenir</span> votre habitat
              </>
            }
            description="Démoussage, isolation, humidité, aides à la rénovation : nos guides pratiques pour vous aider à faire les bons choix."
          />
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post, index) => (
            <Reveal key={post.slug} delay={index * 80} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
