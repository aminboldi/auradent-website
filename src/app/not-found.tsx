import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-32 px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-deep-ink sm:text-5xl">
        404
      </h1>
      <p className="mt-4 text-lg text-muted-slate">
        Page not found
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-lg bg-deep-ink px-6 py-3 text-sm font-semibold text-surface-white transition-colors hover:bg-deep-ink/90"
      >
        Return home
      </Link>
    </div>
  );
}
