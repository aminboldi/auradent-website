import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { ABOUT_METADATA } from "@/content/metadata";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { StageDisclaimer } from "@/components/ui/stage-disclaimer";

export const metadata: Metadata = ABOUT_METADATA;

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-deep-ink py-24 sm:py-32">
        <Image
          src={IMAGES.about.hero}
          alt=""
          fill
          className="absolute inset-0 object-cover opacity-20"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-ink/80 to-deep-ink/60" />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why AuraDent"
            heading="Build trust into the path between evidence and the record."
            className="[&_h2]:text-surface-white [&_p]:text-surface-white/70"
          />
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 max-w-3xl mx-auto">
            <div className="text-center">
              <h2 className="text-xl font-bold text-deep-ink mb-6">Mission</h2>
              <p className="text-lg leading-relaxed text-muted-slate">
                Help dental organizations make chart changes more traceable,
                reviewable, and understandable without replacing clinical
                judgment.
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-xl font-bold text-deep-ink mb-6">Vision</h2>
              <p className="text-lg leading-relaxed text-muted-slate">
                A future in which human and AI-assisted dental workflows
                preserve the source, reasoning boundary, and accountable
                approval behind material record changes.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-xl">
              <Image
                src={IMAGES.about.collaboration}
                alt="Dentist and patient — building trust through evidence-based dental care"
                width={IMAGES.about.collaborationWidth}
                height={IMAGES.about.collaborationHeight}
                className="w-full object-cover"
                sizes="(max-width: 768px) 100vw, 600px"
              />
            </div>

            <div>
              <h2 className="text-xl font-bold text-deep-ink mb-8 text-center">
                Principles
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Clinical responsibility remains visible.",
                  "Evidence should be inspectable.",
                  "Uncertainty should not be hidden.",
                  "Patient communication should support informed choice.",
                  "Data rights and purpose limits matter.",
                  "Claims follow evidence.",
                  "A narrower safe beta is better than a broad unsafe promise.",
                ].map((principle, i) => (
                  <div
                    key={principle}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
                  >
                    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-clinical-teal/10 text-xs font-bold text-clinical-teal">
                      {i + 1}
                    </div>
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {principle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-deep-ink mb-8 text-center">
                Founder story
              </h2>
              <div className="rounded-xl border border-dashed border-review-amber/50 bg-review-amber/5 p-8">
                <p className="text-sm text-muted-slate text-center leading-relaxed">
                  The founding team brings firsthand experience with dental
                  clinical workflows, health software, and data governance.
                  Detailed founder backgrounds including verified credentials,
                  prior roles, and specific contributions will be published once
                  the founding team is established and credentials are verified.
                </p>
              </div>
              <p className="mt-4 text-center text-xs text-muted-slate">
                Founder credentials will be published after verification. No one
                should publish placeholder cards to production.
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-xl font-bold text-deep-ink mb-6">Team</h2>
              <p className="text-sm text-muted-slate">
                Team member profiles including verified experience, role, and
                contribution will be added as the founding team is established.
              </p>
            </div>
          </div>

          <div className="mt-16 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-deep-ink px-8 py-3.5 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90"
            >
              Meet us through a beta conversation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <StageDisclaimer className="mt-4 text-center" />
        </div>
      </section>
    </>
  );
}
