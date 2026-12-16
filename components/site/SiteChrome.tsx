"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function SiteChrome({
  children,
  header,
  footer,
  floatingCall,
}: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
  floatingCall: ReactNode;
}) {
  const pathname = usePathname();
  const isStandalonePage =
    pathname === "/fuite-toiture" || pathname === "/merci";

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      {isStandalonePage ? null : header}
      <main id="contenu">{children}</main>
      {isStandalonePage ? null : footer}
      {floatingCall}
    </>
  );
}
