import { DIFFERENTIATION } from "@/content/homepage";
import { SectionHeading } from "@/components/ui/section-heading";

export function DifferentiationSection() {
  return (
    <section className="py-24 sm:py-32 bg-surface-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={DIFFERENTIATION.eyebrow}
          heading={DIFFERENTIATION.headline}
          body={DIFFERENTIATION.body}
        />

        <div className="mt-16 space-y-6 max-w-3xl mx-auto">
          {DIFFERENTIATION.comparisons.map((row) => (
            <div
              key={row.category}
              className="rounded-xl border border-border-tint bg-surface-white p-6"
            >
              <p className="text-sm font-semibold text-deep-ink mb-3">
                {row.category}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border-tint bg-warm-canvas/50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-slate mb-1">
                    Typical scope
                  </p>
                  <p className="text-xs leading-relaxed text-deep-ink">
                    {row.theirFocus}
                  </p>
                </div>
                <div className="rounded-lg border border-clinical-teal/30 bg-clinical-teal/5 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-clinical-teal mb-1">
                    AuraDent&apos;s focus
                  </p>
                  <p className="text-xs leading-relaxed text-deep-ink">
                    {row.auraDentFocus}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-slate italic max-w-2xl mx-auto">
          {DIFFERENTIATION.disclaimer}
        </p>
      </div>
    </section>
  );
}
