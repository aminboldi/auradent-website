import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { DESIGN_PARTNER_CRITERIA } from "@/content/homepage";
import { SectionHeading } from "@/components/ui/section-heading";

export function DesignPartnerCriteria() {
  return (
    <section className="py-24 sm:py-32 bg-surface-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={DESIGN_PARTNER_CRITERIA.eyebrow}
          heading={DESIGN_PARTNER_CRITERIA.headline}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-border-tint bg-warm-canvas/50 p-8">
            <h3 className="text-lg font-semibold text-clinical-teal mb-6">
              Good fit
            </h3>
            <ul className="space-y-4">
              {DESIGN_PARTNER_CRITERIA.goodFit.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-clinical-teal" />
                  <span className="text-sm leading-relaxed text-deep-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border-tint bg-unresolved-red/5 p-8">
            <h3 className="text-lg font-semibold text-unresolved-red mb-6">
              Not a fit yet
            </h3>
            <ul className="space-y-4">
              {DESIGN_PARTNER_CRITERIA.notAFit.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-unresolved-red" />
                  <span className="text-sm leading-relaxed text-deep-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={DESIGN_PARTNER_CRITERIA.primaryCta.href}
            className="inline-flex items-center gap-2 rounded-lg bg-deep-ink px-8 py-3 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {DESIGN_PARTNER_CRITERIA.primaryCta.label}
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href={DESIGN_PARTNER_CRITERIA.secondaryCta.href}
            className="inline-flex items-center gap-2 rounded-lg border border-border-tint bg-surface-white px-8 py-3 text-base font-semibold text-deep-ink transition-colors hover:bg-warm-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {DESIGN_PARTNER_CRITERIA.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
