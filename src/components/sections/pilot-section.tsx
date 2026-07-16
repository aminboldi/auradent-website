import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { PILOT } from "@/content/homepage";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { WideImageBanner } from "@/components/ui/wide-image-banner";

export function PilotSection() {
  return (
    <section className="bg-warm-canvas">
      <WideImageBanner
        src={IMAGES.pilot.background}
        alt="Dentists collaborating on a chart reconciliation workflow"
        width={IMAGES.pilot.width}
        height={IMAGES.pilot.height}
      />
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <SectionHeading
          eyebrow={PILOT.eyebrow}
          heading={PILOT.headline}
          body={PILOT.body}
        />

        <div className="mt-16 flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PILOT.timeline.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-clinical-teal text-xs font-bold text-surface-white">
                  {i + 1}
                </div>
                <span className="text-sm font-medium text-deep-ink hidden sm:inline">
                  {step}
                </span>
                {i < PILOT.timeline.length - 1 && (
                  <div className="h-px w-8 bg-clinical-teal/30" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-border-tint bg-surface-white p-8">
            <h3 className="text-lg font-semibold text-deep-ink mb-4">
              Beta includes
            </h3>
            <ul className="space-y-3">
              {PILOT.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-clinical-teal" />
                  <span className="text-sm leading-relaxed text-deep-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border-tint bg-surface-white p-8">
            <h3 className="text-lg font-semibold text-deep-ink mb-4">
              Beta excludes
            </h3>
            <ul className="space-y-3">
              {PILOT.excludes.map((item) => (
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

        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={PILOT.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg bg-deep-ink px-8 py-3 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
            >
              {PILOT.primaryCta.label}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href={PILOT.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg border border-border-tint bg-surface-white px-8 py-3 text-base font-semibold text-deep-ink transition-colors hover:bg-warm-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
            >
              {PILOT.secondaryCta.label}
            </Link>
          </div>
          <p className="text-sm text-muted-slate italic max-w-xl text-center">
            {PILOT.microcopy}
          </p>
        </div>
      </div>
    </section>
  );
}
