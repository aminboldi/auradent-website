"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { NAV_ITEMS, HEADER_CTA } from "@/content/navigation";
import { MobileNavigation } from "./mobile-navigation";
import { Logo } from "@/components/ui/logo";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-tint bg-surface-white/95 backdrop-blur supports-[backdrop-filter]:bg-surface-white/80">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-xl font-bold tracking-tight text-deep-ink"
        >
          <Logo size="sm" />
          AuraDent
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-slate transition-colors hover:text-deep-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex md:items-center md:gap-4">
          <Link
            href={HEADER_CTA.href}
            className="inline-flex items-center justify-center rounded-lg bg-deep-ink px-5 py-2.5 text-sm font-semibold text-surface-white transition-colors hover:bg-deep-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          >
            {HEADER_CTA.label}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-slate hover:bg-warm-canvas hover:text-deep-ink md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
