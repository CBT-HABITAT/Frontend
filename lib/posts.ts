export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  author: string;
  blocks: PostBlock[];
};

// Contenus d'exemple : à enrichir avec les articles réels de CBT Habitat.
export const posts: Post[] = [
  {
    slug: "comment-eliminer-lhumidite-durablement",
    title:
      "Comment éliminer l'humidité durablement ? Les bonnes pratiques",
    excerpt:
      "Murs qui suintent, odeurs de moisi, condensation : avant de traiter, il faut comprendre d'où vient l'humidité. Nos conseils pour retrouver un intérieur sain.",
    date: "2026-02-19",
    readingTime: "5 min",
    category: "Humidité & ventilation",
    image: "/images/service-humidite.jpg",
    author: "CBT Habitat",
    blocks: [
      {
        type: "p",
        text: "L'humidité est l'un des désordres les plus fréquents dans l'habitat. Elle dégrade les murs, favorise les moisissures et dégrade la qualité de l'air intérieur. La bonne nouvelle : lorsqu'elle est correctement diagnostiquée, elle se traite durablement.",
      },
      { type: "h2", text: "Identifier la source avant de traiter" },
      {
        type: "p",
        text: "On distingue généralement trois origines principales : la condensation liée à un manque de ventilation, les remontées capillaires depuis le sol et les infiltrations d'eau (toiture, façade, plomberie). Chaque cause appelle une solution différente.",
      },
      {
        type: "ul",
        items: [
          "Condensation : vitres qui ruissellent, moisissures dans les angles et les pièces humides.",
          "Remontées capillaires : murs humides en partie basse, salpêtre, peinture qui cloque.",
          "Infiltrations : taches localisées, souvent après une pluie ou en période de gel.",
        ],
      },
      { type: "h2", text: "Les solutions selon l'origine de l'humidité" },
      {
        type: "ul",
        items: [
          "Pour la condensation : installer ou rénover une VMC adaptée et aérer quotidiennement.",
          "Pour les remontées capillaires : traiter les murs avec des solutions curatives et drainantes.",
          "Pour les infiltrations : réparer la toiture, la zinguerie ou la façade avant d'envisager un traitement.",
        ],
      },
      { type: "h2", text: "La ventilation, alliée indispensable" },
      {
        type: "p",
        text: "Une VMC bien dimensionnée renouvelle l'air, évacue l'humidité produite par la cuisine, la salle de bain et la respiration, et limite fortement les risques de condensation. Elle doit être entretenue et adaptée aux volumes de votre logement.",
      },
      {
        type: "quote",
        text: "Traiter l'humidité sans corriger la cause, c'est repousser le problème de quelques mois.",
      },
      { type: "h2", text: "Quand faire appel à un professionnel ?" },
      {
        type: "p",
        text: "Dès que les désordres sont visibles depuis plusieurs semaines ou qu'ils s'étendent, un diagnostic est nécessaire. Nos équipes identifient l'origine de l'humidité et vous proposent une solution globale : ventilation, traitement des murs ou réparation de l'enveloppe du bâtiment.",
      },
    ],
  },
  {
    slug: "cest-quoi-lisolation-des-combles-perdus",
    title: "C'est quoi l'isolation des combles perdus ?",
    excerpt:
      "Les combles perdus sont l'une des premières sources de déperdition de chaleur. Bien isolés, ils font baisser les factures et gagner en confort.",
    date: "2026-02-12",
    readingTime: "4 min",
    category: "Isolation thermique",
    image: "/images/service-isolation.jpg",
    author: "CBT Habitat",
    blocks: [
      {
        type: "p",
        text: "Les combles perdus sont l'espace situé entre le dernier plafond de votre logement et la toiture, lorsqu'il n'est pas aménagé. Non isolés, ils laissent s'échapper une grande partie de la chaleur en hiver et surchauffent la maison en été.",
      },
      { type: "h2", text: "Pourquoi commencer par les combles ?" },
      {
        type: "p",
        text: "C'est souvent la zone la plus simple à isoler et celle qui offre le meilleur rapport entre coût des travaux et économies d'énergie. Une isolation performante y est généralement rapide à mettre en œuvre, sans gros travaux intérieurs.",
      },
      {
        type: "ul",
        items: [
          "Réduction des déperditions de chaleur par le toit.",
          "Confort amélioré en été comme en hiver.",
          "Travaux rapides, sans perte de surface habitable.",
          "Éligibilité possible à des aides à la rénovation énergétique.",
        ],
      },
      { type: "h2", text: "Soufflage ou rouleaux ?" },
      {
        type: "p",
        text: "L'isolation par soufflage consiste à projeter un isolant en vrac sur le plancher des combles : la mise en œuvre est rapide et épouse parfaitement les irrégularités. Les rouleaux, eux, sont adaptés à certaines configurations et permettent d'atteindre d'excellentes performances.",
      },
      {
        type: "p",
        text: "Le choix dépend de l'accessibilité, de l'état du support, de la performance recherchée et du budget. Un diagnostic permet de trancher.",
      },
      { type: "h2", text: "Aides et rentabilité" },
      {
        type: "p",
        text: "Selon votre projet et vos revenus, l'isolation des combles peut être soutenue par des dispositifs d'aide à la rénovation énergétique. Vérifiez les conditions d'éligibilité auprès des organismes compétents avant d'engager les travaux.",
      },
      {
        type: "quote",
        text: "Une isolation bien dimensionnée est l'un des investissements les plus rentables pour un logement.",
      },
    ],
  },
  {
    slug: "demoussage-toiture-pourquoi-et-quand-agir",
    title: "Démoussage de toiture : pourquoi et quand agir ?",
    excerpt:
      "Les mousses retiennent l'humidité et abîment les tuiles. Démoussage, traitement hydrofuge : les bons réflexes pour préserver votre couverture.",
    date: "2026-02-05",
    readingTime: "4 min",
    category: "Toiture",
    image: "/images/gallery-2.jpg",
    author: "CBT Habitat",
    blocks: [
      {
        type: "p",
        text: "Avec le temps, les mousses, lichens et algues s'installent sur les tuiles. Au-delà de l'aspect esthétique, ils retiennent l'humidité et accélèrent le vieillissement de votre couverture.",
      },
      { type: "h2", text: "Pourquoi les mousses s'installent-elles ?" },
      {
        type: "p",
        text: "L'ombre, l'humidité, la pente et la porosité des tuiles favorisent leur développement. Les versants nord et les zones ombragées par des arbres sont particulièrement concernés.",
      },
      { type: "h2", text: "Les risques d'une toiture envahie" },
      {
        type: "ul",
        items: [
          "Rétention d'eau et infiltration progressive.",
          "Dégradation des tuiles et de la zinguerie.",
          "Prolifération dans les gouttières et les évacuations.",
          "Perte d'esthétique et dévalorisation du bien.",
        ],
      },
      { type: "h2", text: "Quand prévoir un démoussage ?" },
      {
        type: "p",
        text: "Un contrôle tous les deux à trois ans permet d'agir avant que les mousses ne s'installent profondément. Si votre toiture est visiblement verte ou noire, ou si des tuiles commencent à se dégrader, il est temps d'intervenir.",
      },
      { type: "h2", text: "Démoussage et hydrofuge : le bon duo" },
      {
        type: "p",
        text: "Un démoussage soigné, suivi d'un traitement hydrofuge, protège la couverture contre l'eau et ralentit le retour des mousses. C'est un entretien préventif simple qui prolonge la durée de vie de votre toit.",
      },
      {
        type: "quote",
        text: "Mieux vaut entretenir une toiture que la remplacer : le démoussage est un investissement, pas une dépense.",
      },
    ],
  },
  {
    slug: "renovation-energetique-aides-2026",
    title: "Rénovation énergétique : les aides à connaître en 2026",
    excerpt:
      "MaPrimeRénov', CEE, TVA réduite : faites le point sur les dispositifs qui peuvent financer vos travaux d'isolation, de toiture ou de solaire.",
    date: "2026-01-28",
    readingTime: "6 min",
    category: "Rénovation énergétique",
    image: "/images/service-solaire.jpg",
    author: "CBT Habitat",
    blocks: [
      {
        type: "p",
        text: "La rénovation énergétique bénéficie de plusieurs coups de pouce. Les dispositifs et les conditions évoluent régulièrement : voici les principales aides à connaître et les bons réflexes pour préparer votre projet.",
      },
      { type: "h2", text: "MaPrimeRénov'" },
      {
        type: "p",
        text: "Cette aide de l'État soutient les travaux d'amélioration de la performance énergétique. Son montant dépend notamment des revenus du foyer, de la nature des travaux et du gain énergétique visé. Elle nécessite généralement le recours à un professionnel certifié RGE.",
      },
      { type: "h2", text: "Les certificats d'économie d'énergie (CEE)" },
      {
        type: "p",
        text: "Les fournisseurs d'énergie peuvent financer une partie de vos travaux en contrepartie d'économies d'énergie. Les primes CEE sont cumulables avec d'autres dispositifs sous certaines conditions.",
      },
      { type: "h2", text: "La TVA réduite" },
      {
        type: "p",
        text: "Pour les travaux d'amélioration énergétique réalisés dans un logement achevé depuis plus de deux ans, un taux de TVA réduit peut s'appliquer. Il concerne notamment l'isolation, la toiture et certains équipements.",
      },
      { type: "h2", text: "Un accompagnement pour ne rien oublier" },
      {
        type: "ul",
        items: [
          "Faire réaliser un diagnostic et un devis détaillé.",
          "Vérifier les conditions d'éligibilité avant de commencer.",
          "Conserver les factures et attestations remises par l'entreprise.",
          "Faire appel à des artisans certifiés RGE pour les travaux concernés.",
        ],
      },
      {
        type: "p",
        text: "Nos équipes vous accompagnent dans la compréhension des aides mobilisables et dans la préparation de votre dossier. Les montants et conditions doivent toujours être vérifiés auprès des organismes compétents.",
      },
      {
        type: "quote",
        text: "Un projet bien préparé est un projet mieux financé : commencez par un diagnostic et un devis clair.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3) {
  return posts.filter((post) => post.slug !== slug).slice(0, limit);
}
