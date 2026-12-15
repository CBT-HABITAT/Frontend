import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function SocialLinks({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {siteConfig.socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          aria-label={social.label}
          target={social.href.startsWith("http") ? "_blank" : undefined}
          rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-full border transition-colors",
            tone === "dark"
              ? "border-white/15 text-white/70 hover:border-brand hover:text-brand"
              : "border-ink/10 text-ink/60 hover:border-brand hover:text-brand",
          )}
        >
          <Icon name={social.icon} className="size-3.5" />
        </a>
      ))}
    </div>
  );
}
