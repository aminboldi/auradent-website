import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA } from "@/content/homepage";
import { IMAGES } from "@/content/images";
import { SectionHeading } from "@/components/ui/section-heading";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 bg-deep-ink text-surface-white">
      <Image
        src={IMAGES.finalCta.background}
        alt=""
        fill
        className="absolute inset-0 object-cover opacity-20"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-ink/95 to-deep-ink/60" />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeading
          eyebrow={FINAL_CTA.eyebrow}
          heading={FINAL_CTA.headline}
          body={FINAL_CTA.body}
          className="[&_h2]:text-surface-white [&_p]:text-surface-white/70"
        />

        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={FINAL_CTA.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg bg-clinical-teal px-8 py-3.5 text-base font-semibold text-surface-white transition-colors hover:bg-clinical-teal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-white"
            >
              {FINAL_CTA.primaryCta.label}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href={FINAL_CTA.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg border border-surface-white/20 bg-transparent px-8 py-3.5 text-base font-semibold text-surface-white transition-colors hover:bg-surface-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-white"
            >
              {FINAL_CTA.secondaryCta.label}
            </Link>
          </div>
          <p className="mt-2 text-sm text-surface-white/60 italic">
            {FINAL_CTA.microcopy}
          </p>
        </div>

        <div className="mt-16 flex items-center justify-center gap-4 text-surface-white/40">
          <span className="text-sm font-mono">Evidence</span>
          <ArrowRight className="h-4 w-4" />
          <span className="text-sm font-mono">Judgment</span>
          <ArrowRight className="h-4 w-4" />
          <span className="text-sm font-mono">Trusted record</span>
        </div>
      </div>
    </section>
  );
}
