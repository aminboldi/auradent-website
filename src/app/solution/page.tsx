import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { SOLUTION_METADATA } from "@/content/metadata";
import { SOLUTION_PAGE } from "@/content/solution";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { StageDisclaimer } from "@/components/ui/stage-disclaimer";
import { IllustrativeBadge } from "@/components/ui/illustrative-badge";

export const metadata: Metadata = SOLUTION_METADATA;

export default function SolutionPage() {
  return (
    <>
      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow={SOLUTION_PAGE.hero.eyebrow}
                heading={SOLUTION_PAGE.hero.headline}
                body={SOLUTION_PAGE.hero.body}
                align="left"
              />
              <div className="mt-8 flex items-center gap-4">
                <Link
                  href={SOLUTION_PAGE.hero.ctaButton.href}
                  className="inline-flex items-center gap-2 rounded-lg bg-deep-ink px-8 py-3 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90"
                >
                  {SOLUTION_PAGE.hero.ctaButton.label}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
              <p className="mt-4 text-sm text-muted-slate italic">
                {SOLUTION_PAGE.hero.stageNote}
              </p>
            </div>
            <div className="relative">
              <IllustrativeBadge variant="small" className="mb-3" />
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={IMAGES.solution.context}
                  alt="Dentist reviewing charts on a monitor — illustrative concept of AuraDent's reconciliation interface"
                  width={IMAGES.solution.width}
                  height={IMAGES.solution.height}
                  className="w-full object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading heading="What the solution does" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTION_PAGE.capabilities.map((cap, i) => (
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
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading heading="What it does not do" />
          <div className="mt-12 max-w-3xl mx-auto">
            <ul className="space-y-4">
              {SOLUTION_PAGE.doesNotDo.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border-tint bg-surface-white p-4"
                >
                  <span className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-unresolved-red/10 text-[10px] font-bold text-unresolved-red flex items-center justify-center">
                    -
                  </span>
                  <span className="text-sm leading-relaxed text-deep-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            heading="Proposed outputs"
            body="The pilot is designed to produce these outputs after qualified review."
          />
          <div className="mt-12 grid gap-6 max-w-3xl mx-auto sm:grid-cols-2">
            {SOLUTION_PAGE.outputs.map((output) => (
              <div
                key={output}
                className="rounded-lg border border-clinical-teal/30 bg-clinical-teal/5 p-4"
              >
                <span className="text-sm font-medium text-deep-ink">
                  {output}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading heading="Initial use cases" />
          <div className="mt-12 grid gap-6 max-w-3xl mx-auto sm:grid-cols-2">
            {SOLUTION_PAGE.useCases.map((uc) => (
              <div
                key={uc.title}
                className="rounded-xl border border-border-tint bg-surface-white p-6"
              >
                <h3 className="text-base font-semibold text-deep-ink">
                  {uc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-slate">
                  {uc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-deep-ink sm:text-4xl">
            {SOLUTION_PAGE.finalCta.headline}
          </h2>
          <div className="mt-8">
            <Link
              href={SOLUTION_PAGE.finalCta.cta.href}
              className="inline-flex items-center gap-2 rounded-lg bg-deep-ink px-8 py-3.5 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90"
            >
              {SOLUTION_PAGE.finalCta.cta.label}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <StageDisclaimer className="mt-4 text-center" />
        </div>
      </section>
    </>
  );
}
