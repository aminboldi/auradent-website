"use client";

import { useState } from "react";
import { CONCEPTUAL_MOCKUP } from "@/content/homepage";
import { SectionHeading } from "@/components/ui/section-heading";
import { IllustrativeBadge } from "@/components/ui/illustrative-badge";
import { cn } from "@/lib/utils";

export function ConceptualReviewMockup() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-24 sm:py-32 bg-surface-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={CONCEPTUAL_MOCKUP.eyebrow}
          heading={CONCEPTUAL_MOCKUP.headline}
        />

        <div className="mt-12 flex justify-center">
          <IllustrativeBadge />
        </div>

        <div className="mt-8 mx-auto max-w-3xl rounded-xl border border-border-tint bg-surface-white shadow-sm overflow-hidden">
          <div className="border-b border-border-tint bg-warm-canvas/50 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-muted-slate">
                Case {CONCEPTUAL_MOCKUP.caseId}
              </span>
              <span className="text-xs text-muted-slate">
                {CONCEPTUAL_MOCKUP.workflow}
              </span>
            </div>
            <span className="text-xs font-medium text-clinical-teal">
              {CONCEPTUAL_MOCKUP.status}
            </span>
          </div>

          <div className="flex border-b border-border-tint">
            {CONCEPTUAL_MOCKUP.tabLabels.map((label, i) => (
              <button
                key={label}
                type="button"
                className={cn(
                  "flex-1 px-4 py-3 text-sm font-medium transition-colors",
                  i === activeTab
                    ? "border-b-2 border-clinical-teal text-clinical-teal bg-clinical-teal/5"
                    : "text-muted-slate hover:text-deep-ink hover:bg-warm-canvas/50"
                )}
                onClick={() => setActiveTab(i)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="p-6 space-y-4">
            {activeTab === 0 && (
              <>
                {CONCEPTUAL_MOCKUP.discrepancies.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border-tint p-5"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm font-semibold text-deep-ink">
                          {item.proposedChange}
                        </p>
                        <p className="text-xs text-muted-slate mt-1">
                          Current chart: {item.currentChart}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                          item.status === "Needs decision"
                            ? "bg-review-amber/10 text-review-amber"
                            : "bg-muted-slate/10 text-muted-slate"
                        )}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-muted-slate mb-4">
                      <span className="rounded bg-evidence-blue/5 px-2 py-1">
                        {item.sourceA}
                      </span>
                      {item.sourceB && (
                        <span className="rounded bg-evidence-blue/5 px-2 py-1">
                          {item.sourceB}
                        </span>
                      )}
                    </div>

                    {item.actions && (
                      <div className="flex flex-wrap gap-2">
                        {item.actions.map((action) => (
                          <button
                            key={action}
                            type="button"
                            className={cn(
                              "rounded-md px-3 py-1.5 text-xs font-medium border transition-colors",
                              action === "Accept"
                                ? "border-clinical-teal/30 bg-clinical-teal/5 text-clinical-teal hover:bg-clinical-teal/10"
                                : action === "Reject"
                                  ? "border-unresolved-red/30 bg-unresolved-red/5 text-unresolved-red hover:bg-unresolved-red/10"
                                  : "border-border-tint bg-surface-white text-muted-slate hover:bg-warm-canvas"
                            )}
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}

            {activeTab === 1 && (
              <div className="space-y-3">
                {[
                  "Prior chart export — 2024-03-15",
                  "Clinician-approved finding — 2024-03-18",
                  "Migration export — 2024-02-28",
                ].map((source) => (
                  <div
                    key={source}
                    className="rounded-lg border border-border-tint bg-warm-canvas/50 p-4 flex items-center gap-3"
                  >
                    <div className="h-2 w-2 rounded-full bg-evidence-blue" />
                    <span className="text-sm text-deep-ink font-mono">
                      {source}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 2 && (
              <div className="rounded-lg border border-clinical-teal/30 bg-clinical-teal/5 p-5">
                <p className="text-sm text-muted-slate italic mb-4">
                  Example patient explanation — educational summary based on
                  clinician-approved entries only.
                </p>
                <p className="text-sm leading-relaxed text-deep-ink">
                  Your dental team reviewed your existing record and current
                  findings. The items below reflect information approved by your
                  clinician. This summary is educational and does not replace a
                  clinical conversation.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 mx-auto max-w-2xl text-center text-sm leading-relaxed text-muted-slate">
          {CONCEPTUAL_MOCKUP.body}
        </p>
      </div>
    </section>
  );
}
