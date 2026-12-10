import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const address = `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`;

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  address,
)}&z=16&hl=fr&output=embed`;

export function MapEmbed({
  className,
  title = `Carte Google Maps — ${siteConfig.name}, ${address}`,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <iframe
      src={mapSrc}
      title={title}
      className={cn("h-full w-full border-0", className)}
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
