import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { getServicePath, type Service } from "@/lib/services";

export function ServiceImageCard({ service }: { service: Service }) {
  const curveId = `service-card-curve-${service.slug}`;
  const serviceHref = getServicePath(service.slug);

  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_12px_32px_-22px_rgba(15,42,51,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_50px_-28px_rgba(15,42,51,0.35)] sm:min-h-64 sm:flex-row">
      <div className="relative z-10 order-2 h-36 w-full overflow-hidden sm:absolute sm:inset-y-0 sm:right-0 sm:order-none sm:h-full sm:w-[42%]">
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
      </div>

      <svg aria-hidden className="absolute h-px w-px overflow-hidden" viewBox="0 0 1 1">
        <defs>
          <clipPath id={curveId} clipPathUnits="objectBoundingBox">
            <path d="M 0 0 H 1 C 0.853 0.25, 0.853 0.6875, 1 1 H 0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[75%] bg-white sm:block"
        style={{ clipPath: `url(#${curveId})` }}
      />

      <div className="relative z-30 flex w-full flex-1 flex-col items-start bg-white p-5 sm:w-[68%] sm:flex-none sm:bg-transparent sm:p-5 lg:p-6 lg:pb-5">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white sm:size-14">
          <Icon name={service.icon} className="size-5 sm:size-6" />
        </span>
        <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-brand sm:text-xl">
          <Link
            href={serviceHref}
            className="inline-flex min-h-11 items-center"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">
          {service.short}
        </p>
        <Link
          href={serviceHref}
          className="mt-5 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand/10 px-3 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-sm"
        >
          En savoir plus
          <Icon
            name="arrowRight"
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
