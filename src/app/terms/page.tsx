import type { Metadata } from "next";
import { TERMS_METADATA } from "@/content/metadata";
import { TERMS_PAGE } from "@/content/legal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = TERMS_METADATA;

export default function TermsPage() {
  return (
    <>
      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading heading="Website Terms" />
          <p className="mt-6 text-center text-sm text-muted-slate">
            Have counsel review and adapt these terms to the actual company,
            jurisdiction, and service providers.
          </p>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-12">
            <div className="rounded-xl border border-review-amber/30 bg-review-amber/5 p-6">
              <p className="text-sm leading-relaxed text-deep-ink">
                {TERMS_PAGE.conceptDisclaimer}
              </p>
            </div>

            {TERMS_PAGE.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-semibold text-deep-ink mb-4">
                  {section.heading}
                </h2>
                <p className="text-sm leading-relaxed text-muted-slate">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
