import { cn } from "@/lib/utils";

interface StageDisclaimerProps {
  className?: string;
}

export function StageDisclaimer({ className }: StageDisclaimerProps) {
  return (
    <p
      className={cn(
        "text-sm text-muted-slate italic",
        className
      )}
    >
      AuraDent is a concept-stage initiative. Proposed capabilities are under
      evaluation. Not for clinical use.
    </p>
  );
}
