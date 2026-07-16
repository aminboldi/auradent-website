import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO } from "@/content/homepage";
import { IMAGES } from "@/content/images";
import { IllustrativeBadge } from "@/components/ui/illustrative-badge";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-deep-ink py-24 sm:py-32 lg:py-40">
      <Image
        src={IMAGES.hero.background}
        alt=""
        fill
        className="absolute inset-0 object-cover opacity-25"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-deep-ink/90 to-deep-ink/40" />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-[640px]">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-clinical-teal">
              {HERO.eyebrow}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-surface-white sm:text-5xl lg:text-6xl">
              {HERO.headline}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-surface-white/80">
              {HERO.body}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={HERO.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-clinical-teal px-8 py-3.5 text-base font-semibold text-surface-white transition-colors hover:bg-clinical-teal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-white"
              >
                {HERO.primaryCta.label}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href={HERO.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg border border-surface-white/20 bg-transparent px-8 py-3.5 text-base font-semibold text-surface-white transition-colors hover:bg-surface-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-white"
              >
                {HERO.secondaryCta.label}
              </Link>
            </div>

            <p className="mt-4 text-sm text-surface-white/50 italic">
              {HERO.ctaMicrocopy}
            </p>
          </div>

          <div className="relative">
            <IllustrativeBadge className="mb-4" />
            <div className="rounded-xl border border-surface-white/10 bg-surface-white/5 backdrop-blur-sm p-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg border border-evidence-blue/30 bg-evidence-blue/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-evidence-blue mb-3">
                    Sources
                  </p>
                  <div className="space-y-2">
                    <div className="rounded border border-surface-white/10 bg-surface-white/5 px-3 py-2 text-xs text-surface-white/70">
                      Existing chart
                    </div>
                    <div className="rounded border border-surface-white/10 bg-surface-white/5 px-3 py-2 text-xs text-surface-white/70">
                      Transferred record
                    </div>
                    <div className="rounded border border-surface-white/10 bg-surface-white/5 px-3 py-2 text-xs text-surface-white/70">
                      Approved finding
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-clinical-teal/30 bg-clinical-teal/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-clinical-teal mb-3">
                    Review queue
                  </p>
                  <div className="space-y-2">
                    <div className="rounded border border-review-amber/30 bg-review-amber/10 px-3 py-2 text-xs">
                      <span className="font-medium text-review-amber">
                        Change #1
                      </span>
                      <span className="ml-2 text-surface-white/60">Source A</span>
                    </div>
                    <div className="rounded border border-review-amber/30 bg-review-amber/10 px-3 py-2 text-xs">
                      <span className="font-medium text-review-amber">
                        Change #2
                      </span>
                      <span className="ml-2 text-surface-white/60">Source B</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-clinical-teal/30 bg-clinical-teal/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-clinical-teal mb-3">
                    Approved
                  </p>
                  <div className="space-y-2">
                    <div className="rounded border border-clinical-teal/40 bg-clinical-teal/10 px-3 py-2 text-xs text-clinical-teal">
                      Reconciliation packet
                    </div>
                    <div className="rounded border border-clinical-teal/40 bg-clinical-teal/10 px-3 py-2 text-xs text-clinical-teal">
                      Patient summary
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="relative mx-auto mt-12 max-w-[720px] px-4 text-center text-sm text-surface-white/40 italic">
        {HERO.disclaimer}
      </p>
    </section>
  );
}
