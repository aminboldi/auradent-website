import Link from "next/link";
import { FOOTER_DESCRIPTION, FOOTER_NAV, GLOBAL_DISCLAIMER } from "@/content/navigation";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-tint bg-deep-ink text-surface-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-3 text-xl font-bold tracking-tight text-surface-white"
            >
              <Logo size="sm" inverted />
              AuraDent
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-surface-white/70">
              {FOOTER_DESCRIPTION}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface-white/50">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAV.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-surface-white/80 transition-colors hover:text-surface-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface-white/50">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAV.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-surface-white/80 transition-colors hover:text-surface-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface-white/50">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAV.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-surface-white/80 transition-colors hover:text-surface-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-surface-white/10 pt-8">
          <p className="text-xs leading-relaxed text-surface-white/50">
            {GLOBAL_DISCLAIMER}
          </p>
        </div>
      </div>
    </footer>
  );
}
