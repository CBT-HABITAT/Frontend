import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const address = `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`;

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  address,
)}&t=k&z=16&hl=fr&output=embed`;

export function MapEmbed({
  className,
  title = `Carte Google Maps — ${siteConfig.name}, ${address}`,
  loading = "eager",
}: {
  className?: string;
  title?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <iframe
      src={mapSrc}
      title={title}
      className={cn("block h-full w-full border-0", className)}
      loading={loading}
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
