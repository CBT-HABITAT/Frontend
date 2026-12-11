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
  icon: IconName;
};

export const services: Service[] = [
  {
    slug: "urgence-fuite-toiture",
    title: "Urgence fuite de toiture",
    navTitle: "Urgence fuite de toiture",
    short: "Mise hors d'eau rapide et réparation durable.",
    icon: "bolt",
  },
  {
    slug: "couverture",
    title: "Couverture",
    navTitle: "Couverture",
    short: "Pose et réparation de tuiles et ardoises.",
    icon: "roof",
  },
  {
    slug: "charpente",
    title: "Charpente",
    navTitle: "Charpente",
    short: "Réparation et renforcement de charpente.",
    icon: "wrench",
  },
  {
    slug: "renovation-toiture",
    title: "Rénovation de toiture",
    navTitle: "Rénovation de toiture",
    short: "Réfection partielle ou complète de votre toit.",
    icon: "layers",
  },
  {
    slug: "nettoyage-toiture",
    title: "Nettoyage de toiture",
    navTitle: "Nettoyage de toiture",
    short: "Démoussage et traitement hydrofuge.",
    icon: "sparkles",
  },
  {
    slug: "zinguerie",
    title: "Zinguerie",
    navTitle: "Zinguerie",
    short: "Gouttières, chéneaux et descentes d'eau.",
    icon: "building",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
