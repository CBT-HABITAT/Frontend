import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "cbthabitat.vercel.app" }],
        destination: "https://cbthabitat.fr/:path*",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#devis",
        permanent: true,
      },
      {
        source: "/a-propos",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/services/isolation-thermique",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/services/renovation-facade",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/services/panneaux-solaires",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/services/electricite-mise-en-conformite",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/services/traitement-humidite-ventilation",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/services/renovation-toiture-couverture",
        destination: "/services/couverture",
        permanent: true,
      },
      {
        source: "/services/renovation-toiture",
        destination: "/services/couverture",
        permanent: true,
      },
      {
        source: "/realisations/:path*",
        destination: "/#realisations",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
