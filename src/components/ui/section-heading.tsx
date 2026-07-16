import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  body?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  heading,
  body,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-[720px]",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-sm font-medium uppercase tracking-wider text-clinical-teal mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-deep-ink sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
      {body && (
        <p className="mt-6 text-lg leading-relaxed text-muted-slate">
          {body}
        </p>
      )}
    </div>
  );
}
