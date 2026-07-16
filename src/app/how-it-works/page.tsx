import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { HOW_IT_WORKS_METADATA } from "@/content/metadata";
import { METHODOLOGY_PAGE } from "@/content/methodology";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = HOW_IT_WORKS_METADATA;

export default function HowItWorksPage() {
  return (
    <>
      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow={METHODOLOGY_PAGE.hero.eyebrow}
                heading={METHODOLOGY_PAGE.hero.headline}
                body={METHODOLOGY_PAGE.hero.body}
                align="left"
              />
            </div>
            <div className="relative overflow-hidden rounded-xl">
              <Image
                src={IMAGES.howItWorks.assistant}
                alt="Dental assistant reviewing records on a tablet"
                width={IMAGES.howItWorks.assistantWidth}
                height={IMAGES.howItWorks.assistantHeight}
                className="w-full object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <SectionHeading heading="Inputs" align="left" />
              <ul className="mt-8 space-y-3">
                {METHODOLOGY_PAGE.inputs.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
                  >
                    <span className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-evidence-blue/10 text-[10px] font-bold text-evidence-blue flex items-center justify-center">
                      i
                    </span>
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-slate italic">
                Public forms are not inputs to the clinical workflow.
              </p>
            </div>

            <div>
              <SectionHeading heading="Process" align="left" />
              <div className="mt-8 space-y-2">
                {METHODOLOGY_PAGE.process.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 rounded-lg border border-border-tint bg-surface-white p-4"
                  >
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-clinical-teal/10 text-sm font-bold text-clinical-teal">
                      {i + 1}
                    </div>
                    <span className="text-sm font-medium text-deep-ink">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl">
              <Image
                src={IMAGES.howItWorks.review}
                alt="Dental team reviewing wall-mounted documentation"
                width={IMAGES.howItWorks.reviewWidth}
                height={IMAGES.howItWorks.reviewHeight}
                className="w-full object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>

            <div>
              <SectionHeading heading="Outputs" align="left" />
              <ul className="mt-8 space-y-3">
                {METHODOLOGY_PAGE.outputs.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
                  >
                    <span className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-clinical-teal/10 text-[10px] font-bold text-clinical-teal flex items-center justify-center">
                      o
                    </span>
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading heading="Measurement principles" align="left" />
              <ul className="mt-8 space-y-3">
                {METHODOLOGY_PAGE.measurement.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-surface-white p-4"
                  >
                    <span className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-evidence-blue/10 text-[10px] font-bold text-evidence-blue flex items-center justify-center">
                      m
                    </span>
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading heading="Trust principles" align="left" />
              <ul className="mt-8 space-y-3">
                {METHODOLOGY_PAGE.trust.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
                  >
                    <span className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-clinical-teal/10 text-[10px] font-bold text-clinical-teal flex items-center justify-center">
                      t
                    </span>
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading heading="Regulatory boundary" align="left" />
              <div className="mt-6 rounded-lg border border-border-tint bg-warm-canvas/50 p-6">
                <p className="text-sm leading-relaxed text-deep-ink">
                  {METHODOLOGY_PAGE.regulatoryBoundary}
                </p>
              </div>
            </div>

            <div>
              <SectionHeading
                heading="Privacy and security boundary"
                align="left"
              />
              <div className="mt-6 rounded-lg border border-border-tint bg-warm-canvas/50 p-6">
                <p className="text-sm leading-relaxed text-deep-ink">
                  {METHODOLOGY_PAGE.privacyBoundary}
                </p>
              </div>
            </div>

            <div>
              <SectionHeading heading="Limitations" align="left" />
              <ul className="mt-8 space-y-3">
                {METHODOLOGY_PAGE.limitations.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-surface-white p-4"
                  >
                    <span className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-review-amber/10 text-[10px] font-bold text-review-amber flex items-center justify-center">
                      !
                    </span>
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 flex justify-center">
            <Link
              href={METHODOLOGY_PAGE.cta.href}
              className="inline-flex items-center gap-2 rounded-lg border border-border-tint bg-surface-white px-6 py-3 text-sm font-semibold text-deep-ink transition-colors hover:bg-warm-canvas"
            >
              {METHODOLOGY_PAGE.cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
