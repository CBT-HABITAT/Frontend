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
  const isStandaloneLanding = usePathname() === "/fuite-toiture";

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      {isStandaloneLanding ? null : header}
      <main id="contenu">{children}</main>
      {isStandaloneLanding ? null : footer}
      {floatingCall}
    </>
  );
}
