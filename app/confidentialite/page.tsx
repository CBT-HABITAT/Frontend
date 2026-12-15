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
                Dans la version actuelle, le formulaire prépare un courriel
                prérempli dans l&apos;application de messagerie de votre appareil.
                Le site ne transmet pas lui-même le formulaire : vous pouvez
                vérifier le message puis choisir de l&apos;envoyer à{" "}
                <a
                  className="font-medium text-brand underline underline-offset-2"
                  href={siteConfig.emailHref}
                >
                  {siteConfig.email}
                </a>
                .
              </p>
              <p className="mt-3">
                L&apos;envoi direct depuis le site via le serveur SMTP d&apos;OVH est
                prévu, mais n&apos;est pas encore activé. Lorsqu&apos;il le sera, les
                informations seront accessibles à CBT Habitat et à OVH SAS, en
                tant que prestataire technique pour l&apos;hébergement et
                l&apos;acheminement des courriels. Elles ne seront ni vendues ni
                utilisées à des fins de prospection commerciale. Cette notice
                devra être vérifiée si le fonctionnement ou les prestataires
                changent.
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

            <section>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Cookies et mesure d&apos;audience
              </h2>
              <p className="mt-3">
                La refonte du site n&apos;intègre actuellement aucun outil de
                mesure d&apos;audience ni cookie publicitaire. Les liens vers des
                services externes, comme Google Maps ou les réseaux sociaux,
                sont de simples liens : leur consultation relève des règles de
                confidentialité de ces services.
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
