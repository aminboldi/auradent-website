import type { Metadata } from "next";
import { CONTACT_METADATA } from "@/content/metadata";
import { SectionHeading } from "@/components/ui/section-heading";
import { StageDisclaimer } from "@/components/ui/stage-disclaimer";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = CONTACT_METADATA;

export default function ContactPage() {
  return (
    <>
      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            heading="Start with the workflow, not patient data."
            body="Contact AuraDent about beta partnership, research, acceleration, dental technology integration, or advisory support. Do not submit patient information, radiographs, charts, or clinical records."
          />
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-xl border border-border-tint bg-warm-canvas/50 p-8 mb-12">
              <h2 className="text-lg font-semibold text-deep-ink mb-4">
                Inquiry types
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  "Design partner",
                  "Dental clinician / advisor",
                  "Research or university partner",
                  "PMS or dental-technology partner",
                  "Accelerator / incubator",
                  "Regulatory / privacy / security expert",
                  "General inquiry",
                ].map((type) => (
                  <div
                    key={type}
                    className="flex items-center gap-2 rounded-md bg-surface-white border border-border-tint px-3 py-2 text-sm text-deep-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-clinical-teal" />
                    {type}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border-tint bg-surface-white p-8">
              <h2 className="text-lg font-semibold text-deep-ink mb-6">
                Send a message
              </h2>
              <ContactForm />
            </div>

            <div className="mt-8 rounded-lg border border-border-tint bg-warm-canvas/50 p-6">
              <p className="text-sm leading-relaxed text-muted-slate">
                Contact details are used only to respond to the inquiry and
                evaluate potential collaboration. Do not include patient or
                sensitive clinical information.
              </p>
            </div>
          </div>
        </div>
        <StageDisclaimer className="mt-8 text-center" />
      </section>
    </>
  );
}
