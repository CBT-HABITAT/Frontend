import type { IconName } from "@/components/ui/icons";

export type FaqItem = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  short: string;
  heroDescription: string;
  description: string[];
  includes: string[];
  warningSigns: string[];
  warningConclusion: string;
  image: string;
  imageAlt: string;
  icon: IconName;
};

export const services: Service[] = [
  {
    slug: "fuite-toiture",
    title: "Urgence fuite de toiture",
    navTitle: "Urgence fuite de toiture",
    short:
      "Intervention rapide pour stopper la fuite, en trouver l'origine et réparer le toit.",
    heroDescription:
      "Intervention rapide pour stopper la fuite, trouver son origine et réparer votre toit, à Balma, Toulouse et alentours.",
    description: [
      "Une tache au plafond n'est pas forcément sous l'endroit où l'eau entre. L'eau peut couler sous les tuiles sur plusieurs mètres avant d'apparaître chez vous. C'est pour ça qu'il faut d'abord trouver la vraie cause, plutôt que de défaire le toit au hasard.",
      "Nous vérifions toute la toiture : les tuiles, les raccords, la cheminée, les fenêtres de toit et les sorties de ventilation. Ensuite seulement, nous vous disons ce qu'il faut faire.",
      "Si c'est urgent, nous protégeons votre toit le jour même. Puis nous vous remettons un devis pour la réparation, en ne changeant que ce qui est vraiment abîmé.",
    ],
    includes: [
      "Vérification complète de la toiture et des raccords",
      "Contrôle de la cheminée, des fenêtres de toit et des sorties de ventilation",
      "Test à l'eau si l'origine de la fuite n'est pas claire",
      "Bâche ou protection provisoire le jour même si besoin",
      "Devis détaillé après le diagnostic",
      "Réparation de ce qui est abîmé, sans changer le reste",
    ],
    warningSigns: [
      "Une tache au plafond qui grandit à chaque pluie",
      "Un bruit de goutte dans les combles",
      "Du papier peint qui se décolle ou de la peinture qui s'écaille en haut des murs",
      "Une odeur d'humidité à l'étage",
      "Le disjoncteur qui saute quand il pleut",
    ],
    warningConclusion:
      "Au moindre signe, appelez-nous : une vérification rapide coûte toujours moins cher qu'un plafond à refaire.",
    image: "/images/realisations/toiture-09.webp",
    imageAlt: "Outils utilisés pour une intervention sur une toiture en tuiles",
    icon: "bolt",
  },
  {
    slug: "couverture",
    title: "Couverture",
    navTitle: "Couverture",
    short:
      "Pose, réparation et rénovation de toitures en tuiles ou en ardoises.",
    heroDescription:
      "Pose, réparation et rénovation de toitures. CBT Habitat intervient à Balma, Toulouse et dans un rayon de 30 km.",
    description: [
      "Avant de poser une nouvelle couverture, nous retirons l'ancienne et vérifions tout ce qu'il y a en dessous. Si le bois est humide ou si la protection sous les tuiles est abîmée, nous le réparons d'abord. Même les meilleures tuiles ne tiennent pas longtemps sur une base en mauvais état.",
      "Le bon choix dépend de la pente de votre toit, de son exposition et des règles d'urbanisme de votre commune. Nous vous expliquons ce qui est possible avant de vous faire un prix.",
      "Sur chaque chantier, nous posons une protection sous les tuiles, nous veillons à la bonne aération du toit et nous emportons tous les déchets. Le devis détaille chaque étape des travaux.",
    ],
    includes: [
      "Retrait de l'ancienne couverture et évacuation en benne",
      "Vérification du bois et de l'état de la charpente",
      "Remplacement des pièces de bois abîmées",
      "Pose d'un écran sous les tuiles, qui laisse respirer le toit",
      "Pose de la nouvelle couverture en tuiles ou en ardoises",
      "Finitions sur les bords et le haut du toit",
      "Nettoyage complet du chantier",
    ],
    warningSigns: [
      "Des tuiles cassées, déplacées ou manquantes, visibles depuis la rue",
      "Des tuiles qui noircissent et restent mouillées longtemps après la pluie",
      "Une tache au plafond qui revient à chaque grosse pluie",
      "Du jour qui passe entre les tuiles quand vous êtes dans les combles",
      "Des morceaux de tuile au sol après un coup de vent",
    ],
    warningConclusion:
      "Au moindre signe, faites vérifier votre toit : un contrôle coûte toujours moins cher que les dégâts qu'une fuite peut causer.",
    image: "/images/realisations/client-toiture-03.webp",
    imageAlt: "Pose de tuiles sur une toiture en rénovation",
    icon: "roof",
  },
  {
    slug: "charpente",
    title: "Charpente",
    navTitle: "Charpente",
    short:
      "Réparation, renforcement et remplacement des pièces de charpente abîmées.",
    heroDescription:
      "Réparation, renforcement et remplacement des pièces de charpente abîmées. CBT Habitat intervient à Balma, Toulouse et dans un rayon de 30 km.",
    description: [
      "L'humidité et les insectes peuvent abîmer le bois de votre charpente sans que vous le voyiez. Chaque cas est différent : nous ouvrons, nous vérifions l'état réel du bois, puis seulement nous vous faisons un devis.",
      "Quand une pièce de bois est trop abîmée, nous la remplaçons par une pièce de même taille et de même essence, bien fixée au reste de la charpente. Une pièce trop fine ne supporte pas le poids du toit, qui finit par se déformer.",
      "Si la charpente est encore saine, il suffit souvent de renforcer les parties fragiles, ce qui coûte bien moins cher que de tout refaire. Dans ce cas, nous vous le disons.",
    ],
    includes: [
      "Vérification complète de la charpente et test de la solidité du bois",
      "Traitement contre les champignons et les insectes",
      "Remplacement des pièces abîmées par des pièces identiques",
      "Renforcement des pièces fragiles quand la charpente est encore saine",
      "Reprise des fixations et des assemblages",
      "Isolation des combles si le chantier le permet",
    ],
    warningSigns: [
      "De la poussière de bois au pied d'une poutre",
      "De petits trous ronds dans le bois, signe de passage d'insectes",
      "Une poutre qui plie, ou le haut du toit qui ondule vu de la rue",
      "Un bois qui sonne creux quand on tape dessus",
      "Une trace sombre sur le bois à l'endroit d'une ancienne fuite",
    ],
    warningConclusion:
      "Au moindre signe, faites vérifier votre charpente : un contrôle coûte toujours moins cher qu'une réparation lourde.",
    image: "/images/realisations/client-toiture-01.webp",
    imageAlt: "Liteaux en bois et écran sous-toiture en cours de pose",
    icon: "wrench",
  },
  {
    slug: "nettoyage-toiture",
    title: "Nettoyage de toiture",
    navTitle: "Nettoyage de toiture",
    short:
      "Démoussage, nettoyage et traitement hydrofuge pour protéger vos tuiles plus longtemps.",
    heroDescription:
      "Démoussage, nettoyage et traitement hydrofuge pour protéger vos tuiles plus longtemps. CBT Habitat intervient à Balma, Toulouse et dans un rayon de 30 km.",
    description: [
      "La mousse garde l'humidité contre les tuiles. Avec le froid et la pluie, elles s'abîment plus vite et finissent par laisser passer l'eau. Le côté nord du toit, moins exposé au soleil, est toujours le plus touché.",
      "Nous nettoyons vos tuiles en douceur. Un jet trop puissant arrache leur couche de protection, et le toit se salit ensuite encore plus vite. Nous appliquons un produit anti-mousse, puis un traitement hydrofuge une fois les tuiles bien sèches, pour qu'elles résistent mieux à l'eau.",
      "Un nettoyage ne répare pas une tuile cassée. Si nous en trouvons, nous les changeons avant le traitement : un toit propre mais fissuré laisse toujours passer l'eau.",
    ],
    includes: [
      "Nettoyage avec une pression adaptée à vos tuiles et à leur âge",
      "Grattage à la main des endroits les plus sales",
      "Produit anti-mousse qui agit dans la durée",
      "Rinçage et nettoyage des gouttières",
      "Traitement hydrofuge une fois les tuiles sèches",
      "Remplacement des tuiles cassées trouvées pendant le nettoyage",
    ],
    warningSigns: [
      "Un côté du toit devenu vert foncé ou noir",
      "Des tuiles qui restent mouillées plus longtemps que les autres",
      "De la mousse qui bouche les gouttières",
      "Une tuile qui s'effrite quand on la touche",
      "Des taches grises collées sur les tuiles",
    ],
    warningConclusion:
      "Au moindre signe, faites nettoyer votre toit : l'entretenir coûte bien moins cher que de le refaire.",
    image: "/images/realisations/client-entretien-01.webp",
    imageAlt: "Entretien d'une toiture pour retirer les mousses et dépôts",
    icon: "sparkles",
  },
  {
    slug: "zinguerie",
    title: "Zinguerie",
    navTitle: "Zinguerie",
    short: "Gouttières, chéneaux, descentes d'eau et raccords en zinc.",
    heroDescription:
      "Gouttières, chéneaux, descentes d'eau et raccords en zinc. CBT Habitat intervient à Balma, Toulouse et dans un rayon de 30 km.",
    description: [
      "Le zinc protège les endroits où les tuiles s'arrêtent : au bas du toit, contre un mur ou autour d'une cheminée. C'est presque toujours par là que l'eau s'infiltre, bien plus souvent qu'au milieu du toit.",
      "Nous refaisons vos gouttières, chéneaux, noues et raccords en zinc ou en cuivre. Les jonctions sont soudées, pas collées : un joint collé lâche au bout de quelques hivers, alors qu'une soudure dure aussi longtemps que le toit.",
      "Les descentes d'eau sont calculées selon la surface de votre toit. Une descente trop petite déborde à chaque orage et finit par abîmer la façade.",
    ],
    includes: [
      "Retrait des éléments rouillés ou déformés",
      "Fabrication sur mesure en zinc ou en cuivre",
      "Pose des gouttières, chéneaux et descentes d'eau",
      "Soudure de toutes les jonctions, sans colle",
      "Reprise des raccords contre les murs et les cheminées",
      "Finitions des noues et des bords du toit",
    ],
    warningSigns: [
      "Des traces vertes ou marron sur la façade, sous la gouttière",
      "Une gouttière qui déborde à chaque orage",
      "De la mousse ou de l'herbe qui pousse dans la gouttière",
      "Un joint fissuré ou décollé contre un mur",
      "Une trace d'humidité sur le mur, au niveau du toit",
    ],
    warningConclusion:
      "Au moindre signe, faites vérifier votre zinguerie : une petite réparation aujourd'hui évite de gros dégâts demain.",
    image: "/images/realisations/toiture-12.webp",
    imageAlt: "Finition de couverture et raccord de toiture",
    icon: "building",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getServicePath(slug: string) {
  return `/services/${slug}`;
}
