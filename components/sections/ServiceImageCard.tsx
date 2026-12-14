import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import type { Service } from "@/lib/services";

export function ServiceImageCard({ service }: { service: Service }) {
  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_12px_32px_-22px_rgba(15,42,51,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_50px_-28px_rgba(15,42,51,0.35)] sm:min-h-80 sm:flex-row">
      <div className="relative order-2 h-40 w-full overflow-hidden sm:absolute sm:inset-y-0 sm:right-0 sm:order-none sm:h-full sm:w-[42%]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-brand/10 via-transparent to-transparent"
        />
        <div
          aria-hidden
          className="absolute -left-10 -top-8 hidden h-[calc(100%+4rem)] w-24 rotate-[12deg] rounded-[50%] bg-white sm:block"
        />
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col items-start p-6 sm:w-[68%] sm:flex-none sm:p-6 lg:p-8">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white sm:size-16">
          <Icon name={service.icon} className="size-6 sm:size-7" />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand sm:text-2xl">
          <Link href={`/services/${service.slug}`}>{service.title}</Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink/70 sm:text-base">
          {service.short}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-auto inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand/10 px-4 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          En savoir plus
          <Icon
            name="arrowRight"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
