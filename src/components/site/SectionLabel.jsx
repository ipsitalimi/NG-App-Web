import { cn } from "@/lib/utils";

export default function SectionLabel({ children, tone = "dark", className = "" }) {
  return (
    <p
      className={cn(
        "text-[11px] font-medium uppercase tracking-[0.22em]",
        tone === "light" ? "text-gold" : "text-ink/70",
        className,
      )}
    >
      {children}
    </p>
  );
}