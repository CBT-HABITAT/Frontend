import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment CBT Habitat utilise et protège les données personnelles transmises lors d'une demande de devis.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: false, follow: true },
};

const dataItems = [
  "Identité et coordonnées : nom, numéro de téléphone et adresse e-mail.",
  "Informations sur le projet : ville, type de travaux, créneau souhaité pour être rappelé et message libre.",
  "Données techniques nécessaires au fonctionnement et à la sécurité du site, comme les journaux de connexion traités par l'hébergeur.",
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Données personnelles"
        title="Politique de confidentialité"
        description="Cette page explique quelles données CBT Habitat utilise, pourquoi elles sont nécessaires et comment exercer vos droits."
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Politique de confidentialité" },
        ]}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <article className="mx-auto max-w-3xl space-y-10 text-[15px] leading-relaxed text-ink/70">
            <p className="text-sm text-ink/50">
              Dernière mise à jour : 15 décembre 2026.
            </p>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Responsable du traitement
              </h2>
              <p className="mt-3">
                Le responsable du traitement est Caubet Jason, nom commercial
                CBT Habitat, situé Rue de la Découverte, 31670 Labège, France
                (SIRET 884 396 300 00011). Vous pouvez le contacter à l&apos;adresse{" "}
                <a
                  className="font-medium text-brand underline underline-offset-2"
                  href={siteConfig.emailHref}
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Données utilisées et finalités
              </h2>
              <p className="mt-3">
                Lorsque vous demandez un devis ou un rappel, les données
                renseignées dans le formulaire peuvent comprendre :
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                {dataItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-3">
                Ces informations servent uniquement à répondre à votre demande,
                vous recontacter et préparer un devis. La base juridique est la
                prise de mesures précontractuelles à votre demande
                (article 6, paragraphe 1, point b du RGPD). Le message libre ne
                doit pas contenir de données sensibles qui ne sont pas
                nécessaires au devis.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Envoi et destinataires
              </h2>
              <p className="mt-3">
                Lorsque la configuration d&apos;envoi est active, le formulaire
                transmet votre demande à{" "}
                <a
                  className="font-medium text-brand underline underline-offset-2"
                  href={siteConfig.emailHref}
                >
                  {siteConfig.email}
                </a>
                , depuis l&apos;adresse d&apos;envoi du site.
              </p>
              <p className="mt-3">
                Le courriel est envoyé depuis l&apos;adresse Gmail de CBT Habitat
                via le service SMTP de Google. Si vous indiquez une adresse
                e-mail dans le formulaire, elle sera utilisée uniquement pour
                vous répondre. Google assure l&apos;acheminement des courriels ;
                OVH SAS, qui héberge le site de production, assure
                l&apos;hébergement. Les informations ne sont ni vendues ni
                utilisées à des fins de prospection commerciale.
              </p>
              <p className="mt-3">
                Le site de production est hébergé par OVH SAS, 2 rue
                Kellermann, 59100 Roubaix, France. La version de préproduction
                peut être hébergée par Vercel et est destinée aux tests :
                n&apos;y saisissez pas de données réelles.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Durée de conservation
              </h2>
              <p className="mt-3">
                Les données des personnes qui demandent un devis sans devenir
                clientes sont conservées au maximum trois ans après le dernier
                contact. Pour les clients, les informations liées à la relation
                contractuelle sont conservées pendant celle-ci, puis pendant la
                durée imposée par les obligations légales applicables,
                notamment comptables.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Vos droits
              </h2>
              <p className="mt-3">
                Dans les conditions prévues par le RGPD, vous pouvez demander
                l&apos;accès à vos données, leur rectification ou leur effacement,
                la limitation de leur traitement, et vous opposer à certains
                traitements. Vous pouvez aussi demander la portabilité des
                données lorsque ce droit s&apos;applique.
              </p>
              <p className="mt-3">
                Pour exercer vos droits, écrivez à{" "}
                <a
                  className="font-medium text-brand underline underline-offset-2"
                  href={siteConfig.emailHref}
                >
                  {siteConfig.email}
                </a>
                . Vous pouvez également adresser une réclamation à la{" "}
                <a
                  className="font-medium text-brand underline underline-offset-2"
                  href="https://www.cnil.fr/fr/plaintes"
                  target="_blank"
                  rel="noreferrer"
                >
                  CNIL
                </a>
                .
              </p>
              <p className="mt-3">
                Une réponse est apportée dans un délai d&apos;un mois. Ce délai
                peut être prolongé de deux mois en cas de demande complexe ou
                nombreuse ; vous en serez informé.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Décisions automatisées
              </h2>
              <p className="mt-3">
                Aucune décision produisant un effet juridique à votre égard
                n&apos;est prise uniquement sur la base d&apos;un traitement
                automatisé de votre demande.
              </p>
            </section>

            <section id="cookies">
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Cookies et mesure d&apos;audience
              </h2>
              <p className="mt-3">
                Lorsque les identifiants correspondants sont configurés, les
                balises Google Ads et Meta servent à mesurer les visites et
                conversions issues des campagnes publicitaires. Elles ne sont
                chargées qu&apos;après votre consentement explicite et ne
                transmettent aucun champ du formulaire. Vous pouvez accepter ou
                refuser dans la bannière de consentement.
              </p>
              <p className="mt-3">
                Votre choix est mémorisé dans votre navigateur. Vous pouvez le
                modifier à tout moment avec le bouton « Préférences cookies »
                affiché en bas de page. Les liens vers Google Maps et les autres
                services externes sont soumis aux règles de confidentialité de
                ces services.
              </p>
            </section>

            <p className="rounded-2xl border border-ink/10 bg-white p-5 text-sm">
              Pour les informations sur l&apos;éditeur et l&apos;hébergement du site,
              consultez également les{" "}
              <Link
                className="font-medium text-brand underline underline-offset-2"
                href="/mentions-legales"
              >
                mentions légales
              </Link>
              .
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
