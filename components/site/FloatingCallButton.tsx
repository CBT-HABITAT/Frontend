"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/icons";

function subscribeToViewport(callback: () => void) {
  const content = document.getElementById("contenu") ?? document.body;
  const observer = new MutationObserver(callback);
  observer.observe(content, { childList: true, subtree: true });
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", callback);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", callback);
  };
}

function hasVisiblePhoneNumber() {
  return Array.from(
    document.querySelectorAll<HTMLElement>("[data-visible-phone-number]"),
  ).some((element) => {
    const bounds = element.getBoundingClientRect();
    const style = window.getComputedStyle(element);

    return (
      bounds.width > 0 &&
      bounds.height > 0 &&
      bounds.top < window.innerHeight &&
      bounds.bottom > 0 &&
      bounds.left < window.innerWidth &&
      bounds.right > 0 &&
      style.display !== "none" &&
      style.visibility !== "hidden"
    );
  });
}

function getServerSnapshot() {
  return true;
}

export function FloatingCallButton() {
  const pathname = usePathname();
  const phoneNumberVisible = useSyncExternalStore(
    subscribeToViewport,
    hasVisiblePhoneNumber,
    getServerSnapshot,
  );

  if (pathname === "/fuite-toiture" && phoneNumberVisible) return null;

  return (
    <a
      href={siteConfig.phoneHref}
      aria-label={`Appeler CBT Habitat au ${siteConfig.phone}`}
      title={`Appeler le ${siteConfig.phone}`}
      className="floating-call fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 inline-flex size-[4.5rem] items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#22c55e] to-[#15803d] text-white shadow-[0_10px_30px_rgba(21,128,61,0.38)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(21,128,61,0.46)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16a34a] active:translate-y-0"
    >
      <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/35 bg-white/15 shadow-inner">
        <Icon name="phone" className="size-7 fill-current" />
      </span>
    </a>
  );
}
