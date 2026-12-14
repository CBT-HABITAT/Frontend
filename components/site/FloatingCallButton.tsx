"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/icons";

export function FloatingCallButton() {
  const pathname = usePathname();
  const [visibility, setVisibility] = useState({ pathname: "", show: false });
  const show = visibility.pathname === pathname && visibility.show;

  useEffect(() => {
    const heroSections = document.querySelectorAll<HTMLElement>(
      "[data-hide-floating-call]",
    );

    if (heroSections.length === 0) {
      const frame = requestAnimationFrame(() =>
        setVisibility({ pathname, show: true }),
      );
      return () => cancelAnimationFrame(frame);
    }

    const intersectingSections = new Set<Element>();
    let active = true;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingSections.add(entry.target);
          } else {
            intersectingSections.delete(entry.target);
          }
        });

        if (active) {
          setVisibility({
            pathname,
            show: intersectingSections.size === 0,
          });
        }
      },
      { threshold: 0 },
    );

    heroSections.forEach((section) => observer.observe(section));
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [pathname]);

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
