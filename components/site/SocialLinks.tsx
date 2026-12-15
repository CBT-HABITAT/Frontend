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
          title={social.label}
          target={social.href.startsWith("http") ? "_blank" : undefined}
          rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-full border border-[#1877F2] bg-[#1877F2] text-white shadow-sm shadow-[#1877F2]/25 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#166FE5] hover:bg-[#166FE5] hover:shadow-md hover:shadow-[#1877F2]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] focus-visible:ring-offset-2",
            tone === "dark" ? "focus-visible:ring-offset-ink" : "focus-visible:ring-offset-cream",
          )}
        >
          <Icon name={social.icon} className="size-5" />
        </a>
      ))}
    </div>
  );
}
