import type { Metadata } from "next";
import { PRIVACY_METADATA } from "@/content/metadata";
import { PRIVACY_PAGE } from "@/content/legal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = PRIVACY_METADATA;

export default function PrivacyPage() {
  return (
    <>
      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading heading="Privacy Notice" />
          <p className="mt-6 text-center text-sm text-muted-slate">
            This is a starter content brief, not legal advice. Have counsel
            adapt it to the actual company, jurisdiction, analytics provider,
            form service, and retention practices.
          </p>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-12">
            <div className="rounded-xl border border-unresolved-red/30 bg-unresolved-red/5 p-6">
              <p className="text-sm font-semibold text-unresolved-red mb-2">
                Important
              </p>
              <p className="text-sm leading-relaxed text-deep-ink">
                {PRIVACY_PAGE.prohibitedClause}
              </p>
            </div>

            <p className="text-sm text-muted-slate">
              Operator: {PRIVACY_PAGE.operator}
            </p>

            {PRIVACY_PAGE.sections.map((section) => (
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
