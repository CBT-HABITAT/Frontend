"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { getServicePath, services } from "@/lib/services";

const serviceMenuOrder = [
  "fuite-toiture",
  "couverture",
  "charpente",
  "nettoyage-toiture",
  "zinguerie",
];
const menuServices = [...services].sort((left, right) => {
  const leftOrder = serviceMenuOrder.indexOf(left.slug);
  const rightOrder = serviceMenuOrder.indexOf(right.slug);
  return (
    (leftOrder === -1 ? serviceMenuOrder.length : leftOrder) -
    (rightOrder === -1 ? serviceMenuOrder.length : rightOrder)
  );
});

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHash() {
  return window.location.hash;
}

function getServerHash() {
  return "";
}

function isActivePath(pathname: string, hash: string, href: string) {
  const [path, anchor] = href.split("#");
  const targetPath = path || "/";

  if (anchor) {
    return pathname === targetPath && hash === `#${anchor}`;
  }

  if (targetPath === "/") {
    return pathname === "/" && hash === "";
  }

  return pathname === targetPath || pathname.startsWith(`${targetPath}/`);
}

export function Header() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  // The menu is open only for the pathname it was opened from, so navigating
  // closes it without an effect that resets state.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [desktopServicesDismissed, setDesktopServicesDismissed] =
    useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHomeHref, setActiveHomeHref] = useState("/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionHrefs = new Map([
      ["accueil", "/"],
      ["services", "/#services"],
      ["realisations", "/#realisations"],
      ["devis", "/#devis"],
    ]);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          )[0];
        const href = current && sectionHrefs.get(current.target.id);
        if (href) setActiveHomeHref(href);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );

    for (const id of sectionHrefs.keys()) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/#services" && pathname.startsWith("/services/")
      ? true
      : pathname === "/"
      ? activeHomeHref === href
      : isActivePath(pathname, hash, href);

  return (
    <>
      <div className="hidden bg-ink text-white/75 lg:block">
        <Container className="flex h-11 items-center justify-between text-[12.5px]">
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Icon name="phone" className="size-3.5 text-brand" />
              {siteConfig.phone}
            </a>
            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Icon name="mail" className="size-3.5 text-brand" />
              {siteConfig.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <Icon name="mapPin" className="size-3.5 text-brand" />
              {siteConfig.address.street}, {siteConfig.address.postalCode}{" "}
              {siteConfig.address.city}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2 font-medium text-white">
              <Icon name="shield" className="size-3.5 text-brand" />
              Certifié RGE
            </span>
            <span className="h-4 w-px bg-white/15" />
            <SocialLinks />
          </div>
        </Container>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur-md transition-shadow duration-300",
          scrolled && "shadow-[0_18px_45px_-30px_rgba(15,42,51,0.6)]",
        )}
      >
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Logo compact />

          <nav
            aria-label="Navigation principale"
            className="hidden h-full lg:flex"
          >
            <ul className="flex h-full items-center gap-1">
              {siteConfig.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li
                    key={item.href}
                    className={cn(
                      "flex h-full items-center",
                      item.href === "/#services" && "group relative",
                    )}
                    onMouseEnter={
                      item.href === "/#services"
                        ? () => setDesktopServicesDismissed(false)
                        : undefined
                    }
                    onFocusCapture={
                      item.href === "/#services"
                        ? () => setDesktopServicesDismissed(false)
                        : undefined
                    }
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                        active
                          ? "text-ink"
                          : "text-ink/65 hover:bg-ink/[0.04] hover:text-ink",
                      )}
                    >
                      {item.label}
                      {item.href === "/#services" ? (
                        <Icon
                          name="chevronDown"
                          className={cn(
                            "ml-1 inline-block size-3 transition-transform duration-200",
                            !desktopServicesDismissed &&
                              "group-hover:-rotate-180 group-focus-within:-rotate-180",
                          )}
                        />
                      ) : null}
                      {active ? (
                        <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand" />
                      ) : null}
                    </Link>
                    {item.href === "/#services" ? (
                      <div
                        className={cn(
                          "absolute left-0 top-full z-50 mt-px w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-ink/10 bg-white p-3 shadow-2xl transition-all before:absolute before:-top-px before:left-0 before:h-px before:w-full before:content-['']",
                          desktopServicesDismissed
                            ? "invisible translate-y-2 opacity-0"
                            : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
                        )}
                      >
                        <ul className="grid grid-cols-2 gap-1">
                          {menuServices.map((service, index) => (
                            <li
                              key={service.slug}
                              className={
                                index === menuServices.length - 1
                                  ? "col-span-2"
                                  : undefined
                              }
                            >
                              <Link
                                href={getServicePath(service.slug)}
                                onClick={() =>
                                  setDesktopServicesDismissed(true)
                                }
                                className="group/service flex h-full gap-3 rounded-xl p-3 transition-colors hover:bg-cream focus-visible:bg-cream focus-visible:outline-none"
                              >
                                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors group-hover/service:bg-brand group-hover/service:text-white">
                                  <Icon
                                    name={service.icon}
                                    className="size-4"
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold leading-snug text-ink">
                                    {service.title}
                                  </span>
                                  <span className="mt-1 line-clamp-2 block text-[11px] leading-relaxed text-ink/55">
                                    {service.short}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/#services"
                          onClick={() => setDesktopServicesDismissed(true)}
                          className="mt-2 flex items-center justify-center gap-2 border-t border-ink/10 pt-3 text-xs font-semibold text-ink/70 transition-colors hover:text-brand"
                        >
                          Voir tous les services
                          <Icon name="arrowRight" className="size-3.5" />
                        </Link>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ButtonLink
              href={siteConfig.phoneHref}
              variant="outline"
              size="md"
            >
              <Icon name="phone" className="size-4 text-brand" />
              Appeler
            </ButtonLink>
            <ButtonLink href="/#devis" variant="primary" size="md">
              Devis gratuit
              <Icon
                name="arrowRight"
                className="size-4 transition-transform group-hover/btn:translate-x-0.5"
              />
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ButtonLink
              href="/#devis"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Devis gratuit
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpenPath(open ? null : pathname)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-ink/25"
            >
              <Icon name={open ? "x" : "menu"} className="size-5" />
            </button>
          </div>
        </Container>

        <div
          id="mobile-menu"
          className={cn(
            "absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-ink/10 bg-cream shadow-2xl transition-all duration-300 lg:hidden",
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0",
          )}
        >
          <Container
            className="py-6"
            onClick={() => setOpenPath(null)}
          >
            <nav aria-label="Navigation mobile">
              <ul className="flex flex-col gap-1">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        isActive(item.href)
                          ? "bg-ink text-white"
                          : "text-ink/80 hover:bg-ink/[0.05]",
                      )}
                    >
                      {item.label}
                      <Icon name="arrowUpRight" className="size-4 opacity-60" />
                    </Link>
                    {item.href === "/#services" ? (
                      <ul className="mb-2 ml-4 border-l border-ink/10 pl-3">
                        {menuServices.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={getServicePath(service.slug)}
                              className="block rounded-lg px-3 py-2 transition-colors hover:bg-white"
                            >
                              <span className="block text-sm font-medium text-ink/75">
                                {service.title}
                              </span>
                              <span className="mt-0.5 block text-xs text-ink/50">
                                {service.short}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-5 grid gap-2.5">
              <ButtonLink href="/#devis" size="lg" className="w-full">
                Demander un devis gratuit
                <Icon name="arrowRight" className="size-4" />
              </ButtonLink>
              <ButtonLink
                href={siteConfig.phoneHref}
                variant="outline"
                size="lg"
                className="w-full"
              >
                <Icon name="phone" className="size-4 text-brand" />
                {siteConfig.phone}
              </ButtonLink>
            </div>

            <div className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-sm text-ink/70">
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-2.5"
              >
                <Icon name="mail" className="size-4 text-brand" />
                {siteConfig.email}
              </a>
              <p className="flex items-center gap-2.5">
                <Icon name="mapPin" className="size-4 text-brand" />
                {siteConfig.address.street}, {siteConfig.address.postalCode}{" "}
                {siteConfig.address.city}
              </p>
              <p className="flex items-center gap-2.5">
                <Icon name="clock" className="size-4 text-brand" />
                {siteConfig.hours}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                <Icon name="shield" className="size-4 text-brand" />
                Certifié RGE
              </span>
              <SocialLinks tone="light" />
            </div>
          </Container>
        </div>
      </header>
    </>
  );
}
