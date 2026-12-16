import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Merci pour votre demande",
  description: "Votre demande a bien été transmise à CBT Habitat.",
  alternates: { canonical: "/merci" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="flex min-h-[75vh] items-center bg-cream py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand">
            <Icon name="checkCircle" className="size-7" />
          </span>
          <h1 className="mt-6 font-display text-3xl font-semibold text-ink">
            Merci, votre demande est bien transmise.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink/65">
            CBT Habitat a bien reçu votre demande et vous rappellera rapidement.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink/55">
            En cas de fuite urgente, vous pouvez nous appeler avec le bouton
            d&apos;appel affiché en bas de l&apos;écran.
          </p>
        </div>
      </Container>
    </section>
  );
}
