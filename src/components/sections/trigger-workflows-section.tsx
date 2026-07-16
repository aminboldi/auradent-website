import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TRIGGER_WORKFLOWS } from "@/content/homepage";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";

export function TriggerWorkflowsSection() {
  return (
    <section className="py-24 sm:py-32 bg-surface-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative overflow-hidden rounded-xl">
            <Image
              src={IMAGES.triggerWorkflows.background}
              alt="Dentist planning and reviewing workflows"
              className="w-full object-cover"
              width={600}
              height={400}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow={TRIGGER_WORKFLOWS.eyebrow}
              heading={TRIGGER_WORKFLOWS.headline}
              body={TRIGGER_WORKFLOWS.body}
              align="left"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRIGGER_WORKFLOWS.useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="flex flex-col rounded-xl border border-border-tint bg-surface-white p-6 transition-shadow hover:shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-clinical-teal/10">
                <span className="text-lg font-bold text-clinical-teal">
                  {useCase.title.charAt(0)}
                </span>
              </div>
              <h3 className="text-base font-semibold text-deep-ink">
                {useCase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-slate flex-1">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Link
            href={TRIGGER_WORKFLOWS.cta.href}
            className="inline-flex items-center gap-2 rounded-lg border border-border-tint bg-surface-white px-6 py-3 text-sm font-semibold text-deep-ink transition-colors hover:bg-warm-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {TRIGGER_WORKFLOWS.cta.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-sm text-muted-slate italic">
            {TRIGGER_WORKFLOWS.microcopy}
          </p>
        </div>
      </div>
    </section>
  );
}
