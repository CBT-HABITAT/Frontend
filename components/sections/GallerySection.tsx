import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "./GalleryGrid";
import { realizationGalleryPhotos } from "@/lib/realizations";

export function GallerySection({ serviceSlug }: { serviceSlug?: string } = {}) {
  const quoteHref = serviceSlug
    ? `/?${new URLSearchParams({ service: serviceSlug })}#devis`
    : "/#devis";
  const serviceCategory =
    serviceSlug === "nettoyage-toiture" ? "entretien" : "toiture";
  const galleryPhotos = serviceSlug
    ? realizationGalleryPhotos.filter(
        (photo) => photo.category === serviceCategory,
      )
    : realizationGalleryPhotos;

  return (
    <section id="realisations" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Réalisations"
            title="Nos chantiers"
            description="Découvrez nos travaux de couverture : préparation du support, pose des tuiles, reprise des faîtages et finitions."
          />
          <ButtonLink
            href={quoteHref}
            variant="outline"
            size="md"
            className="shrink-0"
          >
            Parler de mon projet
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
        </div>

        <GalleryGrid
          photos={galleryPhotos}
          showCaptions={false}
        />
      </Container>
    </section>
  );
}
