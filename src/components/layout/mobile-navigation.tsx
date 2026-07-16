"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, HEADER_CTA, GLOBAL_DISCLAIMER } from "@/content/navigation";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-deep-ink/20 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-surface-white shadow-lg transform transition-transform duration-300 ease-in-out md:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-border-tint">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-deep-ink"
            onClick={onClose}
          >
            AuraDent
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-muted-slate hover:bg-warm-canvas hover:text-deep-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-4 py-3 text-base font-medium text-deep-ink transition-colors hover:bg-warm-canvas"
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={HEADER_CTA.href}
            className="mt-2 flex items-center justify-center rounded-lg bg-deep-ink px-6 py-3 text-base font-semibold text-surface-white transition-colors hover:bg-deep-ink/90"
            onClick={onClose}
          >
            {HEADER_CTA.label}
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-border-tint p-4">
          <p className="text-xs text-muted-slate">{GLOBAL_DISCLAIMER}</p>
        </div>
      </div>
    </>
  );
}
