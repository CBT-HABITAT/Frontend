import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,42,51,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_50px_-28px_rgba(15,42,51,0.35)] sm:p-7">
      <div
        className="pointer-events-none absolute inset-x-7 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
        aria-hidden
      />
      <div className="relative flex items-center">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white">
          <Icon name={service.icon} className="size-5" />
        </span>
      </div>
      <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-brand sm:text-xl">
        <Link href={`/services/${service.slug}`}>{service.title}</Link>
      </h3>
      <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-ink/70">
        {service.short}
      </p>
      <Link
        href={`/services/${service.slug}`}
        className="relative mt-6 inline-flex items-center gap-2 border-t border-ink/10 pt-4 text-sm font-semibold text-brand hover:text-brand-600"
      >
        En savoir plus
        <Icon name="arrowRight" className="size-4" />
      </Link>
    </article>
  );
}
