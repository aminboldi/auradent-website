import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import type { Metadata } from "next";
import { BETA_METADATA } from "@/content/metadata";
import { BETA_PAGE } from "@/content/beta";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = BETA_METADATA;

export default function BetaPage() {
  return (
    <>
      <div className="relative w-full">
        <Image
          src={IMAGES.pilotDetail.background}
          alt="Experienced dentist conferring with colleagues"
          width={IMAGES.pilotDetail.width}
          height={IMAGES.pilotDetail.height}
          className="w-full object-cover"
          priority
          sizes="100vw"
        />
      </div>

      <section className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={BETA_PAGE.hero.eyebrow}
            heading={BETA_PAGE.hero.headline}
            body={BETA_PAGE.hero.body}
          />
          <div className="mt-8 flex justify-center">
            <Link
              href={BETA_PAGE.hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg bg-deep-ink px-8 py-3.5 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90"
            >
              {BETA_PAGE.hero.primaryCta.label}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-surface-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-deep-ink mb-6">
                Who should apply
              </h2>
              <ul className="space-y-3">
                {BETA_PAGE.whoShouldApply.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-clinical-teal" />
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-deep-ink mb-6">
                Who should not apply
              </h2>
              <ul className="space-y-3">
                {BETA_PAGE.whoShouldNotApply.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-unresolved-red" />
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading heading="What partners receive" align="left" />
              <ul className="mt-8 space-y-3">
                {BETA_PAGE.whatPartnersReceive.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-clinical-teal" />
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading
                heading="What AuraDent requests"
                align="left"
              />
              <ul className="mt-8 space-y-3">
                {BETA_PAGE.whatAuraDentRequests.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-surface-white p-4"
                  >
                    <span className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-clinical-teal/10 text-[10px] font-bold text-clinical-teal flex items-center justify-center">
                      r
                    </span>
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading heading="Duration" align="left" />
              <p className="mt-6 text-lg text-deep-ink font-medium">
                {BETA_PAGE.duration}
              </p>
            </div>

            <div>
              <SectionHeading heading="Beta scope" align="left" />
              <ul className="mt-8 space-y-3">
                {BETA_PAGE.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
                  >
                    <span className="text-sm leading-relaxed text-deep-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading heading="Measures" align="left" />
              <ul className="mt-8 space-y-3">
                {BETA_PAGE.measures.map((item) => (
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

            <div className="rounded-xl border border-review-amber/30 bg-review-amber/5 p-8">
              <h2 className="text-lg font-semibold text-deep-ink mb-4">
                No-guarantee language
              </h2>
              <p className="text-sm leading-relaxed text-deep-ink">
                {BETA_PAGE.noGuarantee}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="py-24 sm:py-32 bg-warm-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading heading="Join Beta" />
          <div className="mt-12 max-w-2xl mx-auto">
            <div className="rounded-xl border border-border-tint bg-surface-white p-8">
              <p className="text-sm text-muted-slate mb-6">
                The beta application uses a separate secure delivery method and
                must not include patient data. Contact us through the form below
                or via the contact page.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-deep-ink px-6 py-3 text-sm font-semibold text-surface-white transition-colors hover:bg-deep-ink/90"
              >
                Go to contact
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
