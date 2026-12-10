export type RealizationPhoto = {
  src: string;
  alt: string;
};

export type RealizationGallery = {
  slug: string;
  title: string;
  description: string;
  images: RealizationPhoto[];
};

function photosFor(category: string, descriptions: string[]): RealizationPhoto[] {
  return descriptions.map((alt, index) => ({
    src: `/images/realisations/${category}-${String(index + 1).padStart(2, "0")}.webp`,
    alt,
  }));
}

export const realizations: RealizationGallery[] = [
  {
    slug: "toiture",
    title: "Rénovation de toiture",
    description:
      "Réfection, couverture et finitions de toitures en tuiles.",
    images: photosFor("toiture", [
      "Toiture en tuiles terre cuite vue du dessus",
      "Couverture de tuiles terre cuite",
      "Alignement de tuiles sur toiture rénovée",
      "Pose de tuiles sur une toiture en rénovation",
      "Installation des éléments de couverture sur la charpente",
      "Finition d'une toiture en tuiles et de son faîtage",
      "Support de toiture visible avant la pose de la couverture",
      "Vue générale d'une toiture rénovée",
      "Intervention et matériel sur un toit en tuiles",
      "Rénovation d'un faîtage sur toiture en tuiles",
      "Faîtage en cours de pose",
      "Finition d'un faîtage sur une toiture",
      "Toiture en tuiles avec finitions de rive",
      "Vue d'une toiture rénovée depuis le toit",
      "Pose de tuiles le long d'un faîtage",
      "Bord de toiture en tuiles terre cuite",
      "Reprise de la jonction entre la toiture et le mur",
      "Tuiles d'une toiture vue de près",
      "Maison couverte d'une toiture en tuiles",
      "Toiture rénovée sur maison individuelle",
      "Vue générale d'une maison après travaux de toiture",
      "Toiture en tuiles dans un environnement résidentiel",
    ]),
  },
  {
    slug: "entretien-toiture",
    title: "Entretien & démoussage",
    description:
      "Nettoyage et entretien de couvertures en tuiles.",
    images: photosFor("entretien", [
      "Toiture en tuiles présentant des mousses et lichens",
      "Tuiles anciennes avec des traces de mousse",
      "Détail de tuiles en cours d'entretien",
      "Nettoyage de tuiles et reprise d'une ligne de toiture",
      "Ancienne et nouvelle couverture en tuiles",
    ]),
  },
  {
    slug: "isolation",
    title: "Isolation thermique",
    description:
      "Isolation sous toiture et travaux dans les combles.",
    images: photosFor("isolation", [
      "Isolation en cours sous une toiture en tuiles",
      "Isolation installée sous la toiture des combles",
    ]),
  },
  {
    slug: "panneaux-solaires",
    title: "Panneaux solaires",
    description:
      "Installation de panneaux photovoltaïques sur toiture.",
    images: photosFor("solaire", [
      "Panneaux solaires installés sur une toiture",
    ]),
  },
  {
    slug: "renovation-facade",
    title: "Rénovation de façade",
    description:
      "Préparation, ravalement et finitions extérieures.",
    images: photosFor("facade", [
      "Travaux de rénovation sur une façade de maison",
      "Façade avant travaux de rénovation",
      "Application d'une finition sur une façade",
      "Façade de maison après rénovation",
    ]),
  },
];
