"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/icons";

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", callback);
  return () => {
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", callback);
  };
}

function getScrollSnapshot() {
  const formIsVisible = Array.from(
    document.querySelectorAll<HTMLElement>(
      "[data-hide-floating-call-when-visible]",
    ),
  ).some((form) => {
    const rect = form.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  });

  if (formIsVisible) return false;

  const hero = document.querySelector<HTMLElement>("[data-hide-floating-call]");
  if (!hero) return true;

  const nextSection = hero.nextElementSibling;
  if (!(nextSection instanceof HTMLElement)) return window.scrollY > 0;

  return nextSection.getBoundingClientRect().top <= window.innerHeight;
}

function getServerSnapshot() {
  return false;
}

export function FloatingCallButton() {
  const show = useSyncExternalStore(
    subscribeToScroll,
    getScrollSnapshot,
    getServerSnapshot,
  );
  if (!show) return null;

  return (
    <a
      href={siteConfig.phoneHref}
      aria-label={`Appeler CBT Habitat au ${siteConfig.phone}`}
      title={`Appeler le ${siteConfig.phone}`}
      className="floating-call fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 inline-flex size-[4.5rem] items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#22c55e] to-[#15803d] text-white shadow-[0_10px_30px_rgba(21,128,61,0.38)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(21,128,61,0.46)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16a34a] active:translate-y-0 lg:hidden"
    >
      <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/35 bg-white/15 shadow-inner">
        <Icon name="phone" className="size-7 fill-current" />
      </span>
    </a>
  );
}
