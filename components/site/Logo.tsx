import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact = false,
  linkToHome = true,
}: {
  className?: string;
  compact?: boolean;
  linkToHome?: boolean;
}) {
  const image = (
    <Image
      src="/images/logo-cbt-habitat.png"
      alt="CBT Habitat, couvreur à Toulouse"
      width={171}
      height={80}
      loading="eager"
      className={compact ? "h-10 w-auto sm:h-12" : "h-11 w-auto sm:h-12"}
    />
  );
  const wrapperClassName = cn("inline-flex shrink-0 items-center", className);

  return linkToHome ? (
    <Link
      href="/"
      aria-label="CBT Habitat — Retour à l'accueil"
      className={wrapperClassName}
    >
      {image}
    </Link>
  ) : (
    <span className={wrapperClassName}>{image}</span>
  );
}
