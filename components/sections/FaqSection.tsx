import type { FaqItem } from "@/lib/services";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = {
  items: FaqItem[];
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
};

export function FaqSection({
  items,
  eyebrow = "Questions fréquentes",
  title = "Vous vous posez des questions ?",
  description,
}: Props) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={
              description ??
              "Une question sur votre projet ? Notre équipe vous répond avec clarté et sans engagement."
            }
          />

          <div className="divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white px-6 shadow-sm">
            {items.map((item, index) => (
              <Reveal key={item.question} delay={(index % 3) * 70}>
                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[15px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Icon
                      name="chevronDown"
                      className="size-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-ink/65">
                    {item.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
