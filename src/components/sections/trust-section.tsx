import Link from "next/link";
import { ArrowRight, Shield, Eye, FileText, Lock, History, Users, Database } from "lucide-react";
import { TRUST_MODEL } from "@/content/homepage";
import { SectionHeading } from "@/components/ui/section-heading";

const principleIcons = [
  Shield,
  Eye,
  FileText,
  Lock,
  History,
  Users,
  Database,
];

export function TrustSection() {
  return (
    <section className="py-24 sm:py-32 bg-surface-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={TRUST_MODEL.eyebrow}
          heading={TRUST_MODEL.headline}
          body={TRUST_MODEL.body}
        />

        <div className="mt-16 flex justify-center">
          <div className="w-full max-w-lg">
            <div className="space-y-2">
              {TRUST_MODEL.layers.map((layer, i) => (
                <div
                  key={layer.label}
                  className="group relative rounded-lg border border-border-tint bg-surface-white p-4 transition-shadow hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-clinical-teal/10 text-sm font-bold text-clinical-teal">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-deep-ink">
                        {layer.label}
                      </p>
                      <p className="text-xs text-muted-slate">
                        {layer.responsibility}
                      </p>
                    </div>
                  </div>
                  {i < TRUST_MODEL.layers.length - 1 && (
                    <div className="ml-4 mt-1 mb-1 border-l-2 border-dashed border-clinical-teal/30 h-4" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_MODEL.principles.slice(0, 4).map((principle, i) => {
            const Icon = principleIcons[i];
            return (
              <div
                key={principle}
                className="rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
              >
                <Icon className="mb-3 h-5 w-5 text-clinical-teal" />
                <p className="text-sm leading-relaxed text-deep-ink">
                  {principle}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {TRUST_MODEL.principles.slice(4).map((principle, i) => {
            const Icon = principleIcons[i + 4];
            return (
              <div
                key={principle}
                className="rounded-lg border border-border-tint bg-warm-canvas/50 p-4"
              >
                <Icon className="mb-3 h-5 w-5 text-clinical-teal" />
                <p className="text-sm leading-relaxed text-deep-ink">
                  {principle}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Link
            href={TRUST_MODEL.cta.href}
            className="inline-flex items-center gap-2 rounded-lg border border-border-tint bg-surface-white px-6 py-3 text-sm font-semibold text-deep-ink transition-colors hover:bg-warm-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {TRUST_MODEL.cta.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-sm text-muted-slate italic max-w-xl text-center">
            {TRUST_MODEL.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
