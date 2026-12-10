import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export function StatsBar() {
  return (
    <div className="relative z-10 -mt-12">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 shadow-[0_30px_60px_-35px_rgba(15,42,51,0.5)] sm:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center bg-white px-4 py-7 text-center"
            >
              <span className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[2rem]">
                {stat.value}
              </span>
              <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/50">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
