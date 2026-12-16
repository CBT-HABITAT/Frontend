import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, Sora } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingCallButton } from "@/components/site/FloatingCallButton";
import { MarketingTags } from "@/components/site/MarketingTags";
import { SiteChrome } from "@/components/site/SiteChrome";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-barlow-condensed",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} — ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "couvreur Toulouse",
    "couvreur Balma",
    "rénovation toiture Toulouse",
    "urgence fuite toiture Toulouse",
    "charpente Toulouse",
    "zinguerie Toulouse",
    "nettoyage toiture Toulouse",
    "CBT Habitat",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "CBT Habitat, couvreur à Toulouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: ["/images/og-cover.jpg"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2A33",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: siteConfig.name,
  image: `${siteConfig.url}/images/og-cover.jpg`,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    postalCode: siteConfig.address.postalCode,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    addressCountry: "FR",
  },
  areaServed: siteConfig.zones.map((zone) => ({
    "@type": "City",
    name: zone,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: siteConfig.openingHours.days,
      opens: siteConfig.openingHours.opens,
      closes: siteConfig.openingHours.closes,
    },
  ],
  knowsAbout: [
    "Urgence et recherche de fuite de toiture",
    "Couverture et rénovation de toiture",
    "Charpente",
    "Nettoyage et traitement hydrofuge de toiture",
    "Zinguerie",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${sora.variable} ${barlowCondensed.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-cream font-sans text-ink antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <SiteChrome
          header={<Header />}
          footer={<Footer />}
          floatingCall={<FloatingCallButton />}
        >
          {children}
        </SiteChrome>
        <MarketingTags />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
