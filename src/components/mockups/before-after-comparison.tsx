import Image from "next/image";
import { IMAGES } from "@/content/images";

export function BeforeAfterComparison() {
  const { before, after, width, height } = IMAGES.beforeAfter;

  return (
    <div className="space-y-4">
      <p className="text-center text-xs font-medium uppercase tracking-wider text-muted-slate">
        Before and after AuraDent&apos;s proposed reconciliation
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-unresolved-red">
            Before — scattered evidence
          </p>
          <div className="relative overflow-hidden rounded-xl border-2 border-unresolved-red/20">
            <Image
              src={before}
              alt="Before AuraDent — scattered dental charts and disconnected evidence"
              width={width}
              height={height}
              className="w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-unresolved-red/10 to-transparent p-3">
              <p className="text-xs text-unresolved-red font-medium">
                Disconnected sources
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold text-clinical-teal">
            After — evidence-linked changes
          </p>
          <div className="relative overflow-hidden rounded-xl border-2 border-clinical-teal/20">
            <Image
              src={after}
              alt="After AuraDent — organized, traceable chart reconciliation"
              width={width}
              height={height}
              className="w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-clinical-teal/10 to-transparent p-3">
              <p className="text-xs text-clinical-teal font-medium">
                Source-linked, reviewed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
