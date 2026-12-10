import type { IconName } from "@/components/ui/icons";

export type FaqItem = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  number: string;
  title: string;
  navTitle: string;
  short: string;
  heroTitle: string;
  intro: string;
  image: string;
  icon: IconName;
  benefits: string[];
  includes: { title: string; text: string }[];
  faq: FaqItem[];
};

export const services: Service[] = [
  {
    slug: "renovation-toiture-couverture",
    number: "01",
    title: "Rénovation de toiture & couverture",
    navTitle: "Toiture & couverture",
    short:
      "Nettoyage, réparation, remplacement complet et traitement hydrofuge de votre toiture.",
    heroTitle: "Rénovation de toiture & couverture",
    intro:
      "Une toiture saine protège votre maison des intempéries et préserve sa valeur. Nous intervenons sur tous types de couvertures — tuiles, ardoises, bac acier — pour réparer, rénover ou remplacer votre toit dans les règles de l'art.",
    image: "/images/service-toiture.jpg",
    icon: "roof",
    benefits: [
      "Diagnostic complet de votre couverture",
      "Réparation de fuites et de tuiles cassées",
      "Réfection complète et zinguerie",
      "Traitement hydrofuge et anti-mousse",
      "Garantie décennale sur nos travaux",
    ],
    includes: [
      {
        title: "Nettoyage & démoussage",
        text: "Élimination des mousses, lichens et dépôts pour retrouver une toiture saine et durable.",
      },
      {
        title: "Réparation & remplacement",
        text: "Intervention sur les tuiles cassées, les faîtages, les noues et toute la zinguerie.",
      },
      {
        title: "Réfection complète",
        text: "Pose d'une couverture neuve avec écran sous-toiture et ventilation adaptée.",
      },
      {
        title: "Traitement hydrofuge",
        text: "Protection durable contre l'humidité, les UV et le développement des mousses.",
      },
    ],
    faq: [
      {
        question: "Quand faut-il rénover sa toiture ?",
        answer:
          "Dès les premiers signes : tuiles cassées, infiltrations, mousses importantes ou toiture de plus de 25 ans. Un diagnostic permet de définir la solution la plus adaptée.",
      },
      {
        question: "Proposez-vous un traitement anti-mousse ?",
        answer:
          "Oui. Nous réalisons un démoussage minutieux puis appliquons un traitement hydrofuge pour protéger durablement votre couverture.",
      },
      {
        question: "Intervenez-vous en urgence ?",
        answer:
          "Nous intervenons rapidement pour les fuites et les dégâts liés aux intempéries, à Toulouse et dans toute l'Occitanie.",
      },
    ],
  },
  {
    slug: "isolation-thermique",
    number: "02",
    title: "Isolation thermique",
    navTitle: "Isolation thermique",
    short:
      "Combles perdus, rampants, murs et sols pour un confort optimal et des économies d'énergie.",
    heroTitle: "Isolation thermique",
    intro:
      "Combien de chaleur s'échappe par votre toit ? Une isolation bien réalisée réduit vos factures, améliore votre confort été comme hiver et valorise votre logement. Nous isolons combles, rampants, murs et sols avec des matériaux performants.",
    image: "/images/service-isolation.jpg",
    icon: "layers",
    benefits: [
      "Audit de votre isolation existante",
      "Combles perdus, rampants et murs",
      "Matériaux performants et durables",
      "Accompagnement aux aides à la rénovation",
      "Confort et économies d'énergie",
    ],
    includes: [
      {
        title: "Combles perdus",
        text: "Soufflage ou pose de rouleaux pour isoler la zone la plus stratégique de votre maison.",
      },
      {
        title: "Rampants & toiture",
        text: "Isolation sous toiture pour transformer vos combles en espace de vie confortable.",
      },
      {
        title: "Murs & sols",
        text: "Traitement des ponts thermiques et isolation des parois pour un confort global.",
      },
      {
        title: "Aides & accompagnement",
        text: "Nous vous aidons à identifier les aides disponibles et à monter votre dossier.",
      },
    ],
    faq: [
      {
        question: "Quelle épaisseur d'isolation faut-il prévoir ?",
        answer:
          "Elle dépend de votre logement et de l'objectif de performance. Nous dimensionnons l'isolation après un diagnostic, selon les exigences RGE.",
      },
      {
        question: "L'isolation des combles est-elle éligible aux aides ?",
        answer:
          "Oui, sous conditions. Nos équipes vous accompagnent dans le choix des solutions éligibles et le montage de votre dossier.",
      },
      {
        question: "Combien de temps prennent les travaux ?",
        answer:
          "Une isolation de combles perdus se réalise généralement en une à deux journées, selon la surface et la technique retenue.",
      },
    ],
  },
  {
    slug: "renovation-facade",
    number: "03",
    title: "Rénovation de façade",
    navTitle: "Rénovation de façade",
    short:
      "Nettoyage, ravalement, traitement et peinture extérieure pour une façade protégée et valorisée.",
    heroTitle: "Rénovation de façade",
    intro:
      "Une façade entretenue, c'est une maison protégée et un bien valorisé. Nous nettoyons, ravalons, traitons et embellissons vos façades pour corriger les fissures et préserver les murs de l'humidité.",
    image: "/images/service-facade.jpg",
    icon: "building",
    benefits: [
      "Nettoyage et préparation des supports",
      "Ravalement et enduits",
      "Traitement des fissures et de l'humidité",
      "Peinture extérieure durable",
      "Un résultat esthétique et protecteur",
    ],
    includes: [
      {
        title: "Nettoyage & préparation",
        text: "Nettoyage adapté au support, décapage et préparation avant toute finition.",
      },
      {
        title: "Ravalement & enduits",
        text: "Réparation des fissures et application d'enduits adaptés à votre façade.",
      },
      {
        title: "Traitement hydrofuge",
        text: "Protection contre les infiltrations, les UV et les salissures.",
      },
      {
        title: "Peinture extérieure",
        text: "Finitions durables et esthétiques pour un rendu impeccable.",
      },
    ],
    faq: [
      {
        question: "À quelle fréquence ravaler une façade ?",
        answer:
          "En général tous les 10 à 15 ans, mais cela dépend du support et de son exposition. Un contrôle régulier permet d'agir au bon moment.",
      },
      {
        question: "Peut-on traiter une façade fissurée ?",
        answer:
          "Oui. Nous traitons les fissures avant ravalement afin d'éviter les infiltrations et d'assurer une finition durable.",
      },
      {
        question: "Travaillez-vous sur les bâtiments anciens ?",
        answer:
          "Oui, nos équipes savent s'adapter aux supports anciens et aux contraintes particulières de ce type de bâti.",
      },
    ],
  },
  {
    slug: "electricite-mise-en-conformite",
    number: "04",
    title: "Électricité & mise en conformité",
    navTitle: "Électricité & conformité",
    short:
      "Diagnostic, remise aux normes et sécurisation de votre installation électrique.",
    heroTitle: "Électricité & mise en conformité",
    intro:
      "Une installation vétuste est un risque pour votre sécurité et peut faire obstacle à la vente de votre logement. Nous diagnostiquons, remettons aux normes et sécurisons votre installation électrique.",
    image: "/images/service-electricite.jpg",
    icon: "bolt",
    benefits: [
      "Diagnostic complet de l'installation",
      "Remise aux normes NF C 15-100",
      "Sécurisation et remplacement du tableau",
      "Mise en conformité avant vente",
      "Intervention propre et soignée",
    ],
    includes: [
      {
        title: "Diagnostic électrique",
        text: "Repérage des anomalies, des risques et des points à mettre en conformité.",
      },
      {
        title: "Tableau & protections",
        text: "Remplacement du tableau, des disjoncteurs et des dispositifs différentiels.",
      },
      {
        title: "Mise aux normes",
        text: "Adaptation de l'installation aux exigences de sécurité en vigueur.",
      },
      {
        title: "Sécurité & sérénité",
        text: "Conseils d'usage et vérifications finales pour un logement serein.",
      },
    ],
    faq: [
      {
        question: "Quand faut-il refaire son installation électrique ?",
        answer:
          "Lorsque le tableau est ancien, que les protections sont absentes ou que des signes de surchauffe apparaissent. Un diagnostic permet d'y voir plus clair.",
      },
      {
        question: "La mise en conformité est-elle obligatoire pour vendre ?",
        answer:
          "Un diagnostic électrique est requis pour la vente d'un logement de plus de 15 ans. En cas d'anomalies, la mise en sécurité est fortement recommandée.",
      },
      {
        question: "Intervenez-vous sur les logements occupés ?",
        answer:
          "Oui, nous organisons l'intervention pour limiter la gêne et sécuriser les occupants pendant les travaux.",
      },
    ],
  },
  {
    slug: "traitement-humidite-ventilation",
    number: "05",
    title: "Traitement de l'humidité & ventilation",
    navTitle: "Humidité & ventilation",
    short:
      "Solutions hygrométriques, VMC et traitement des murs humides pour un intérieur sain.",
    heroTitle: "Traitement de l'humidité & ventilation",
    intro:
      "Murs humides, moisissures, air confiné : l'humidité fragilise votre logement et votre santé. Nous identifions la cause et mettons en place des solutions durables : ventilation, traitement des murs et gestion de l'hygrométrie.",
    image: "/images/service-humidite.jpg",
    icon: "wind",
    benefits: [
      "Diagnostic de l'origine de l'humidité",
      "Traitement des murs humides",
      "Installation et rénovation de VMC",
      "Amélioration de la qualité de l'air",
      "Solutions durables et adaptées",
    ],
    includes: [
      {
        title: "Diagnostic de l'humidité",
        text: "Identification des remontées capillaires, condensations et défauts de ventilation.",
      },
      {
        title: "Ventilation adaptée",
        text: "Installation ou remplacement de VMC pour renouveler l'air et évacuer l'humidité.",
      },
      {
        title: "Traitement des murs",
        text: "Solutions curatives pour assainir les parois et stopper les dégradations.",
      },
      {
        title: "Qualité de l'air",
        text: "Conseils et équipements pour un intérieur sain au quotidien.",
      },
    ],
    faq: [
      {
        question: "Comment reconnaître un problème d'humidité ?",
        answer:
          "Taches sur les murs, odeur de moisi, condensation sur les vitres ou peinture qui cloque sont des signaux à ne pas négliger.",
      },
      {
        question: "Une VMC suffit-elle à régler l'humidité ?",
        answer:
          "Elle est souvent essentielle, mais un diagnostic permet de vérifier s'il faut aussi traiter les murs ou corriger un défaut d'étanchéité.",
      },
      {
        question: "Ces travaux améliorent-ils la qualité de l'air ?",
        answer:
          "Oui. Une ventilation correcte et des murs assainis réduisent l'humidité et améliorent nettement le confort intérieur.",
      },
    ],
  },
  {
    slug: "panneaux-solaires",
    number: "06",
    title: "Installation de panneaux solaires",
    navTitle: "Panneaux solaires",
    short:
      "Photovoltaïque pour l'autoconsommation ou la revente d'électricité, études et pose sur mesure.",
    heroTitle: "Installation de panneaux solaires",
    intro:
      "Produisez votre propre électricité et réduisez vos factures grâce à une installation photovoltaïque dimensionnée pour votre consommation. Nous étudions votre projet, posons les panneaux et assurons le suivi.",
    image: "/images/service-solaire.jpg",
    icon: "sun",
    benefits: [
      "Étude de faisabilité et de rentabilité",
      "Installation photovoltaïque sur mesure",
      "Autoconsommation ou revente",
      "Pose soignée et matériel fiable",
      "Accompagnement administratif",
    ],
    includes: [
      {
        title: "Étude personnalisée",
        text: "Analyse de votre toiture, de votre consommation et de la rentabilité du projet.",
      },
      {
        title: "Installation sur mesure",
        text: "Pose de panneaux adaptés à votre logement et à vos objectifs.",
      },
      {
        title: "Autoconsommation",
        text: "Solutions pour consommer votre production et réduire vos factures.",
      },
      {
        title: "Suivi & démarches",
        text: "Accompagnement dans les démarches et le suivi de votre installation.",
      },
    ],
    faq: [
      {
        question: "Mon toit est-il adapté aux panneaux solaires ?",
        answer:
          "L'exposition, l'inclinaison et l'état de la toiture sont déterminants. Nous réalisons une étude pour valider la faisabilité.",
      },
      {
        question: "Autoconsommation ou revente ?",
        answer:
          "Les deux sont possibles. Nous comparons les solutions selon votre consommation et les tarifs en vigueur.",
      },
      {
        question: "Quel est le délai de retour sur investissement ?",
        answer:
          "Il varie selon votre consommation, l'ensoleillement et le mode de valorisation. Notre étude détaille les estimations.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
