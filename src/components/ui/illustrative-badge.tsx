import { cn } from "@/lib/utils";

interface IllustrativeBadgeProps {
  className?: string;
  variant?: "default" | "small";
}

export function IllustrativeBadge({
  className,
  variant = "default",
}: IllustrativeBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-review-amber/30 bg-review-amber/5 px-3 py-1.5 text-xs font-medium text-review-amber",
        variant === "small" && "px-2 py-1 text-[11px]",
        className
      )}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-review-amber" />
      Illustrative concept · Not for clinical use
    </div>
  );
}
