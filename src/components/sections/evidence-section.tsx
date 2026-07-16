import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { EVIDENCE } from "@/content/homepage";
import { SectionHeading } from "@/components/ui/section-heading";

export function EvidenceSection() {
  return (
    <section className="py-24 sm:py-32 bg-warm-canvas">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={EVIDENCE.eyebrow}
          heading={EVIDENCE.headline}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-border-tint bg-surface-white p-8">
            <h3 className="text-lg font-semibold text-clinical-teal mb-6">
              Known category facts
            </h3>
            <ul className="space-y-4">
              {EVIDENCE.knownFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-clinical-teal" />
                  <span className="text-sm leading-relaxed text-deep-ink">
                    {fact}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border-tint bg-surface-white p-8">
            <h3 className="text-lg font-semibold text-review-amber mb-6">
              Not yet proven for AuraDent
            </h3>
            <ul className="space-y-4">
              {EVIDENCE.notYetProven.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-review-amber" />
                  <span className="text-sm leading-relaxed text-deep-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href={EVIDENCE.cta.href}
            className="inline-flex items-center gap-2 rounded-lg border border-border-tint bg-surface-white px-6 py-3 text-sm font-semibold text-deep-ink transition-colors hover:bg-warm-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {EVIDENCE.cta.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
