import Image from "next/image";
import { CATEGORY_SHIFT } from "@/content/homepage";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";

export function CategoryShiftSection() {
  return (
    <section className="py-24 sm:py-32 bg-surface-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={CATEGORY_SHIFT.eyebrow}
          heading={CATEGORY_SHIFT.headline}
          body={CATEGORY_SHIFT.body}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="grid gap-8 sm:grid-cols-3 lg:block lg:space-y-6">
            {CATEGORY_SHIFT.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-border-tint bg-surface-white p-8 transition-shadow hover:shadow-sm"
              >
                <h3 className="text-lg font-semibold text-deep-ink">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-slate">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-xl">
            <Image
              src={IMAGES.categoryShift.diagram}
              alt="Category evolution — dental AI from detection to reconciliation"
              className="w-full object-cover"
              width={600}
              height={400}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-16">
          <div className="flex items-center justify-center gap-2">
            {CATEGORY_SHIFT.maturityLine.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2">
                <div
                  className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                    step.highlight
                      ? "border-clinical-teal bg-clinical-teal/5 text-clinical-teal"
                      : "border-border-tint bg-surface-white text-muted-slate"
                  }`}
                >
                  {step.label}
                </div>
                {i < CATEGORY_SHIFT.maturityLine.length - 1 && (
                  <div className="h-px w-4 bg-border-tint" />
                )}
              </div>
            ))}
          </div>
          {CATEGORY_SHIFT.maturityLine.find((s) => s.highlight) && (
            <p className="mt-4 text-center text-xs text-clinical-teal font-medium">
              AuraDent&apos;s proposed focus
            </p>
          )}
        </div>

        <p className="mt-12 text-center text-sm text-muted-slate italic">
          {CATEGORY_SHIFT.disclaimer}
        </p>
      </div>
    </section>
  );
}
