import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";
import { Icon } from "@/components/ui/icons";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
      <Link
        href={`/services/${service.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={service.title}
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <span className="absolute left-5 top-5 inline-flex size-11 items-center justify-center rounded-2xl bg-white/95 text-brand shadow-lg">
          <Icon name={service.icon} className="size-5" />
        </span>
        <span className="absolute right-5 top-5 font-display text-sm font-semibold tracking-widest text-white/80">
          {service.number}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
          <Link href={`/services/${service.slug}`}>{service.title}</Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">
          {service.short}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-all hover:gap-3"
        >
          En savoir plus
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
