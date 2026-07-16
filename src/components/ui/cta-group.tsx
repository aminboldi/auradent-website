import Link from "next/link";
import { cn } from "@/lib/utils";
import { StageDisclaimer } from "./stage-disclaimer";

interface CTAGroupProps {
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  microcopy?: string;
  className?: string;
}

export function CTAGroup({
  primaryCta,
  secondaryCta,
  microcopy,
  className,
}: CTAGroupProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {primaryCta && (
          <Link
            href={primaryCta.href}
            className="inline-flex items-center justify-center rounded-lg bg-deep-ink px-8 py-3 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {primaryCta.label}
          </Link>
        )}
        {secondaryCta && (
          <Link
            href={secondaryCta.href}
            className="inline-flex items-center justify-center rounded-lg border border-border-tint bg-surface-white px-8 py-3 text-base font-semibold text-deep-ink transition-colors hover:bg-warm-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {secondaryCta.label}
          </Link>
        )}
      </div>
      {microcopy && <StageDisclaimer />}
    </div>
  );
}
