import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

const stats = [
  { value: 8, suffix: "+", label: "années d'expérience" },
  { value: 200, suffix: "+", label: "clients satisfaits" },
  { value: 99, suffix: "%", label: "de satisfaction" },
] satisfies Stat[];

export function StatsBar() {
  return (
    <div className="relative z-10 -mt-12">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 shadow-[0_30px_60px_-35px_rgba(15,42,51,0.5)] sm:grid-cols-3">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 80}
              className={`flex flex-col items-center justify-center bg-white px-4 py-7 text-center ${
                index === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[2rem]">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/50">
                {stat.label}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
