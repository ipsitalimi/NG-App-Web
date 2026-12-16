import { Image } from "@/components/ui/image";
import AssetPlaceholder from "@/components/site/AssetPlaceholder";
import { cn } from "@/lib/utils";

/**
 * Renders a real asset when the slot has one, and the labelled placeholder
 * (same aspect ratio) when it does not yet.
 */
export default function AssetMedia({ asset, tone, className = "", fittingType = "fit" }) {
  if (!asset?.src) {
    return (
      <AssetPlaceholder
        label={asset.label}
        note={asset.note}
        ratio={asset.ratio}
        tone={tone}
        className={className}
      />
    );
  }

  return (
    <div
      style={{ aspectRatio: asset.ratio }}
      className={cn("w-full overflow-hidden rounded-[16px]", className)}
    >
      <Image
        src={asset.src}
        alt={asset.alt || asset.label}
        fittingType={fittingType}
        className={cn("h-full w-full", fittingType === "fill" ? "object-cover" : "object-contain")}
      />
    </div>
  );
}