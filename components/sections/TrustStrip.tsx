import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  { icon: "shield", label: "Certifié RGE" },
  { icon: "award", label: "Assurance décennale" },
  { icon: "users", label: "Artisans locaux" },
  { icon: "calendar", label: "Devis gratuit" },
] as const;

export function TrustStrip() {
  return (
    <section className="border-y border-ink/10 bg-white">
      <Container className="grid grid-cols-2 gap-6 py-7 sm:grid-cols-4">
        {items.map((item, index) => (
          <Reveal
            key={item.label}
            delay={index * 70}
            className="flex items-center justify-center gap-2.5 text-sm font-medium text-ink/70"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand">
              <Icon name={item.icon} className="size-4" />
            </span>
            {item.label}
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
