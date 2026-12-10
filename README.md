# CBT Habitat — site vitrine

Site vitrine de **CBT Habitat**, entreprise de couverture, isolation, façade et
rénovation énergétique à Toulouse et en Occitanie.

Le site est en français, optimisé pour le référencement local et pensé mobile
d'abord. Les pages sont prégénérées lorsque possible ; les avis Google sont
consultés sur la fiche Google de l'entreprise.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Cache Components)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- TypeScript
- Polices `Sora` (titres) et `Inter` (texte) via `next/font`

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
```

Autres commandes :

```bash
npm run build    # build de production
npm run start    # serveur de production (après build)
npm run lint     # ESLint
```

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil (couverture, réalisations, note Google, méthode, avis, devis) |
| `/services` | Liste des 6 services + FAQ |
| `/services/[slug]` | Détail d'un service (bénéfices, prestation, FAQ) |
| `/a-propos` | Présentation, valeurs, zone d'intervention |
| `/blog` | Liste des articles |
| `/blog/[slug]` | Article de blog |
| `/contact` | Formulaire de devis et coordonnées |
| `/mentions-legales` | Mentions légales |

Les pages dynamiques sont générées statiquement via `generateStaticParams`.

## Organisation

```
app/                  Routes, layout, SEO (sitemap, robots, icônes)
  globals.css         Thème Tailwind, couleurs, animations
  layout.tsx          Métadonnées, JSON-LD, header/footer
components/
  forms/              Formulaire de devis
  sections/           Sections de page réutilisables
  site/               Header, footer, logo, réseaux sociaux
  ui/                 Boutons, conteneurs, Reveal, icônes, titres
lib/
  site.ts             Coordonnées, navigation, stats, zones
  services.ts         Données des services
  posts.ts            Articles du blog
  utils.ts            Utilitaires (cn, formatDate)
public/images/        Logo, photos services, galerie, visuels blog
```

Pour modifier les textes, coordonnées, services ou articles, éditez les fichiers
de `lib/` : le contenu est centralisé et typé.

## Formulaire de devis

Le formulaire (`components/forms/DevisForm.tsx`) valide les champs côté client et
prépare un e-mail avec les informations saisies :

- l'utilisateur relit le message et valide lui-même son envoi depuis sa
  messagerie ;
- aucune donnée n'est envoyée ou stockée par le site.

Pour recevoir les demandes directement depuis le site, il faudra connecter un
service d'envoi ou un CRM et gérer les retours d'erreur.

## Avis Google

La page d'accueil affiche la note `4,9/5` et les `356 avis` indiqués dans le
brief client, puis une carte Google Maps et un lien de recherche. Ces chiffres
sont statiques et doivent être vérifiés avant publication. Aucun avis individuel
n'est copié et cette intégration ne nécessite ni clé API ni compte Google Cloud.
Le lien recherche CBT Habitat à Labège ; remplacez `googleReviewsUrl` dans
`lib/site.ts` par l'URL directe de la fiche si elle est disponible.

## Direction artistique

- Orange de marque : `#FD7801`
- Ardoise : `#0F2A33` / `#1F3A44`
- Fond crème : `#F7F4EF`

Le thème et les animations sont définis dans `app/globals.css`. Les animations
d'apparition (`Reveal`) respectent `prefers-reduced-motion` et restent visibles
si JavaScript est désactivé.

## SEO

- Métadonnées par page (title, description, canonical, Open Graph)
- Données structurées `RoofingContractor` (JSON-LD)
- `sitemap.xml` et `robots.txt` générés par Next.js
- Images optimisées avec `next/image`

## Déploiement

Le site se déploie sur n'importe quelle plateforme compatible Next.js
(Vercel, Node.js auto-hébergé, etc.). Pensez à mettre à jour
`siteConfig.url` dans `lib/site.ts` avec le domaine définitif.
