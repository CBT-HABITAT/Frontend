export type RealizationGalleryPhoto = {
  src: string;
  alt: string;
  category?: "entretien" | "toiture";
  aspect?: "portrait" | "square";
  title?: string;
  description?: string;
  details?: string;
};

export type RealizationPhoto = RealizationGalleryPhoto & {
  title: string;
  description: string;
  details: string;
};

export const realizationPhotos: RealizationPhoto[] = [
  {
    src: "/images/realisations/client-toiture-04.webp",
    alt: "Avant et après la rénovation d'un faîtage de toiture",
    title: "Rénovation de faîtage",
    description:
      "Avant et après la reprise du faîtage sur une couverture en tuiles.",
    details:
      "Le faîtage forme la jonction supérieure entre les pans du toit. Ces images montrent son état avant et après rénovation.",
  },
  {
    src: "/images/realisations/client-toiture-02.webp",
    alt: "Vue d'une couverture en tuiles avec une cheminée",
    title: "Couverture et cheminée",
    description:
      "Vue d'une couverture en tuiles et de son raccord au niveau de la cheminée.",
    details:
      "Les raccords autour d'une cheminée sont des points sensibles de la toiture. Une couverture bien ajustée contribue à limiter les infiltrations.",
  },
  {
    src: "/images/realisations/client-toiture-01.webp",
    alt: "Écran sous-toiture et liteaux en cours de pose",
    title: "Préparation de la toiture",
    description:
      "Écran sous-toiture et liteaux préparés avant la pose de la couverture.",
    details:
      "L'écran sous-toiture et les liteaux sont préparés avant la pose des tuiles. Cette étape participe à la protection et à la bonne tenue de la couverture.",
  },
  {
    src: "/images/realisations/client-toiture-03.webp",
    alt: "Pose de tuiles sur une toiture en rénovation",
    title: "Pose de tuiles",
    description:
      "Détail d'une toiture en cours de rénovation et de la pose des tuiles.",
    details:
      "Les tuiles se posent en respectant leur alignement et leur recouvrement, afin de guider les eaux de pluie vers les évacuations.",
  },
  {
    src: "/images/realisations/toiture-09.webp",
    alt: "Couvreur en intervention sur une toiture en tuiles",
    title: "Intervention en toiture",
    description:
      "Un couvreur travaille directement sur une couverture en tuiles.",
    details:
      "La photo montre un couvreur intervenant sur une couverture en tuiles. Les travaux à prévoir dépendent de l'état constaté lors du diagnostic.",
  },
  {
    src: "/images/realisations/toiture-12.webp",
    alt: "Reprise de la jonction entre la toiture et le mur",
    title: "Finitions de couverture",
    description:
      "Détail du travail de couverture au niveau d'une jonction de toiture.",
    details:
      "La jonction entre la toiture et un mur demande une finition soignée pour limiter les entrées d'eau à cet endroit.",
  },
  {
    src: "/images/realisations/toiture-13.webp",
    alt: "Tuiles d'une toiture vues de près",
    title: "Couverture en tuiles",
    description:
      "Vue rapprochée des tuiles et des finitions sur une toiture.",
    details:
      "Une inspection rapprochée permet de repérer l'état des tuiles et de contrôler les finitions de la couverture.",
  },
  {
    src: "/images/realisations/toiture-19.webp",
    alt: "Maison couverte d'une toiture en tuiles",
    title: "Toiture de maison",
    description:
      "Vue extérieure d'une maison et de sa couverture en tuiles.",
    details:
      "Cette vue d'ensemble montre la couverture en tuiles dans son contexte extérieur et résidentiel.",
  },
  {
    src: "/images/realisations/toiture-22.webp",
    alt: "Toiture en tuiles dans un environnement résidentiel",
    title: "Vue d'ensemble",
    description:
      "Perspective large sur une toiture en tuiles dans son environnement.",
    details:
      "La perspective permet d'apprécier l'étendue de la couverture et son intégration à l'habitat environnant.",
  },
];

const realizationImageFiles = [
  "client-toiture-04.webp",
  "client-toiture-02.webp",
  "client-toiture-01.webp",
  "client-toiture-03.webp",
  "toiture-09.webp",
  "toiture-12.webp",
  "toiture-13.webp",
  "toiture-19.webp",
  "toiture-22.webp",
  "client-entretien-01.webp",
  "client-entretien-02.webp",
  "client-toiture-05.webp",
  "entretien-01.webp",
  "entretien-02.webp",
  "entretien-03.webp",
  "entretien-04.webp",
  "entretien-05.webp",
  "toiture-01.webp",
  "toiture-02.webp",
  "toiture-03.webp",
  "toiture-04.webp",
  "toiture-05.webp",
  "toiture-06.webp",
  "toiture-07.webp",
  "toiture-08.webp",
  "toiture-10.webp",
  "toiture-11.webp",
  "toiture-14.webp",
  "toiture-15.webp",
  "toiture-16.webp",
  "toiture-17.webp",
  "toiture-18.webp",
  "toiture-20.webp",
  "toiture-21.webp",
];

const realizationCategoryLabels: Record<string, string> = {
  entretien: "Entretien de toiture",
  toiture: "Travaux de toiture",
};

const portraitRealizationFiles = new Set([
  "client-entretien-01.webp",
  "client-entretien-02.webp",
  "client-toiture-02.webp",
  "client-toiture-03.webp",
  "client-toiture-05.webp",
]);

const knownPhotoAlts = new Map(
  realizationPhotos.map((photo) => [photo.src, photo.alt]),
);

export const realizationGalleryPhotos: RealizationGalleryPhoto[] =
  realizationImageFiles.map((filename) => {
    const src = `/images/realisations/${filename}`;
    const match = filename.match(/^(?:client-)?([a-z]+)-(\d+)\.webp$/);
    const category = match?.[1] ?? "toiture";
    const photoNumber = match?.[2] ?? "";

    return {
      src,
      category: filename.includes("entretien-") ? "entretien" : "toiture",
      alt:
        knownPhotoAlts.get(src) ??
        `${realizationCategoryLabels[category]}, photo ${photoNumber}`,
      aspect: portraitRealizationFiles.has(filename)
        ? "portrait"
        : filename === "client-toiture-01.webp"
          ? "square"
          : undefined,
    };
  });
