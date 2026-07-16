import { PROBLEM } from "@/content/homepage";
import { SectionHeading } from "@/components/ui/section-heading";
import { BeforeAfterComparison } from "@/components/mockups/before-after-comparison";

export function ProblemSection() {
  return (
    <section className="py-24 sm:py-32 bg-warm-canvas">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={PROBLEM.eyebrow}
          heading={PROBLEM.headline}
          body={PROBLEM.body}
        />

        <div className="mt-16 space-y-12">
          <div className="rounded-xl border-2 border-dashed border-muted-slate/30 p-8">
            <p className="text-center text-sm font-medium text-muted-slate mb-6">
              Chart Record
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {PROBLEM.questions.map((question, i) => (
                <div
                  key={question}
                  className="rounded-lg border border-border-tint bg-surface-white px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-unresolved-red/10 text-[10px] font-bold text-unresolved-red">
                      ?
                    </span>
                    <span className="text-sm text-muted-slate">
                      {question}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <BeforeAfterComparison />

          <div>
            <div className="rounded-lg border border-border-tint bg-surface-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-evidence-blue mb-2">
                Evidence note
              </p>
              <p className="text-sm leading-relaxed text-deep-ink">
                {PROBLEM.evidenceNote}
              </p>
            </div>
            <p className="mt-4 text-sm text-muted-slate italic">
              {PROBLEM.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
