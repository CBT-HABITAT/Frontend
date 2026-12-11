import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "./GalleryGrid";

export function GallerySection() {
  return (
    <section id="realisations" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Réalisations"
            title="Nos chantiers"
            description="Toutes ces photos viennent des chantiers que nous avons réalisés."
          />
          <ButtonLink
            href="/contact#devis"
            variant="outline"
            size="md"
            className="shrink-0"
          >
            Parler de mon projet
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
        </div>

        <GalleryGrid />
      </Container>
    </section>
  );
}
