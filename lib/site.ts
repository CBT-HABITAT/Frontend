export type Social = {
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "linkedin";
};

export type NavItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "CBT Habitat",
  legalName: "CBT Habitat",
  tagline: "Couvreur à Toulouse et en Occitanie",
  description:
    "CBT Habitat, votre couvreur à Toulouse et en Occitanie : toiture, isolation thermique, façade, électricité, traitement de l'humidité et panneaux solaires. Artisans certifiés RGE, devis gratuit.",
  url: "https://cbthabitat.fr",
  phone: "06 61 12 46 34",
  phoneHref: "tel:+33661124634",
  email: "contact@cbthabitat31.com",
  emailHref: "mailto:contact@cbthabitat31.com",
  address: {
    street: "Rue de la Découverte",
    postalCode: "31670",
    city: "Labège",
    region: "Occitanie",
    country: "France",
  },
  hours: "Lun – Ven : 9h00 – 18h30",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rue+de+la+D%C3%A9couverte+31670+Lab%C3%A8ge",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=CBT+Habitat+Rue+de+la+D%C3%A9couverte+31670+Lab%C3%A8ge",
  socials: [
    {
      label: "Facebook",
      href: "https://web.facebook.com/NormesRenovation",
      icon: "facebook",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/normesrenovation",
      icon: "instagram",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/normes-r%C3%A9novation/",
      icon: "linkedin",
    },
  ] satisfies Social[],
  nav: [
    { label: "Accueil", href: "/" },
    { label: "Services", href: "/services" },
    { label: "À propos", href: "/a-propos" },
    { label: "Réalisations", href: "/#realisations" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  stats: [
    { value: "8+", label: "années d'expérience" },
    { value: "200+", label: "clients satisfaits" },
    { value: "99%", label: "de satisfaction" },
    { value: "Avis", label: "sur Google" },
  ],
  zones: [
    "Toulouse",
    "Labège",
    "Balma",
    "Ramonville-Saint-Agne",
    "Castanet-Tolosan",
    "Saint-Orens-de-Gameville",
    "Blagnac",
    "Colomiers",
    "Muret",
    "L'Union",
    "Aucamville",
    "Toute l'Occitanie",
  ],
  trust: [
    "Certifié RGE",
    "Assurance décennale",
    "Artisans locaux",
    "Devis gratuit",
  ],
  openingHours: {
    opens: "09:00",
    closes: "18:30",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],
  },
};

export type SiteConfig = typeof siteConfig;
