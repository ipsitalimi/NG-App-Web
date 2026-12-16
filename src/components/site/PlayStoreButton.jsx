import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site-config";

const variants = {
  light: "border border-forest/20 bg-card text-forest hover:border-forest/45",
  dark: "bg-forest text-cream hover:bg-forest-light",
  cream: "bg-cream text-forest hover:bg-white",
};

export default function PlayStoreButton({ variant = "light", className = "" }) {
  return (
    <a
      href={SITE.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Nature's Grace on Google Play"
      className={cn(
        "inline-flex min-h-[48px] items-center justify-center gap-3 rounded-[10px] px-5 py-2.5 transition-all duration-300",
        variants[variant],
        className,
      )}
    >
      <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[9px] uppercase tracking-[0.2em] opacity-70">Get it on</span>
        <span className="mt-1 text-[13px] font-medium tracking-[0.02em]">Google Play</span>
      </span>
    </a>
  );
}