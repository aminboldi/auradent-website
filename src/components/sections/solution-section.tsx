import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTION } from "@/content/homepage";
import { SectionHeading } from "@/components/ui/section-heading";

export function SolutionSection() {
  return (
    <section className="py-24 sm:py-32 bg-warm-canvas">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SOLUTION.eyebrow}
          heading={SOLUTION.headline}
          body={SOLUTION.body}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTION.capabilities.map((cap, i) => (
            <div
              key={cap.title}
              className="rounded-xl border border-border-tint bg-surface-white p-6 transition-shadow hover:shadow-sm"
            >
              <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-md bg-clinical-teal/10 text-sm font-bold text-clinical-teal">
                {i + 1}
              </div>
              <h3 className="text-base font-semibold text-deep-ink">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-slate">
                {cap.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Link
            href={SOLUTION.cta.href}
            className="inline-flex items-center gap-2 rounded-lg border border-border-tint bg-surface-white px-6 py-3 text-sm font-semibold text-deep-ink transition-colors hover:bg-warm-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {SOLUTION.cta.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-sm text-muted-slate italic max-w-2xl text-center">
            {SOLUTION.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
