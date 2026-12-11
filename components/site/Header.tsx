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
      ["services", "/services"],
      ["realisations", "/#realisations"],
      ["devis", "/contact"],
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
    pathname === "/"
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

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {siteConfig.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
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
                      {active ? (
                        <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand" />
                      ) : null}
                    </Link>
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
            <ButtonLink href="/contact#devis" variant="primary" size="md">
              Devis gratuit
              <Icon
                name="arrowRight"
                className="size-4 transition-transform group-hover/btn:translate-x-0.5"
              />
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ButtonLink
              href="/contact#devis"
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
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-5 grid gap-2.5">
              <ButtonLink href="/contact#devis" size="lg" className="w-full">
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
