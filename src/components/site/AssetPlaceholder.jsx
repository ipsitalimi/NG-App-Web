import { cn } from "@/lib/utils";

const tones = {
  sage: "border-sage-deep bg-sage/45 text-ink/75",
  cream: "border-sage-deep bg-cream text-ink/75",
  dark: "border-cream/25 bg-cream/5 text-cream/70",
};

/**
 * Neutral, dimension-preserving slot for a real asset.
 * Never renders imagery — only a labelled frame with the final aspect ratio.
 */
export default function AssetPlaceholder({
  label,
  note,
  ratio = "4 / 5",
  tone = "sage",
  className = "",
}) {
  return (
    <div
      role="img"
      aria-label={`Asset placeholder: ${label}`}
      style={{ aspectRatio: ratio }}
      className={cn(
        "flex w-full flex-col items-center justify-center gap-2 rounded-[16px] border px-4 py-5 text-center",
        tones[tone],
        className,
      )}
    >
      <span className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.2em]">
        {label}
      </span>
      {note ? (
        <span className="text-[10px] uppercase tracking-[0.16em] opacity-60">{note}</span>
      ) : null}
    </div>
  );
}