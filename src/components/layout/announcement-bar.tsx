"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useState } from "react";

interface AnnouncementBarProps {
  text: string;
  linkText: string;
  href: string;
}

export function AnnouncementBar({ text, linkText, href }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem("announcement-dismissed");
    }
    return true;
  });

  const dismiss = () => {
    setDismissed(true);
    localStorage.setItem("announcement-dismissed", "true");
  };

  if (dismissed) return null;

  return (
    <div className="relative bg-clinical-teal text-surface-white">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <p className="text-sm leading-relaxed pr-8">
          {text}{" "}
          <Link
            href={href}
            className="font-semibold underline underline-offset-2 hover:text-surface-white/90"
          >
            {linkText}
          </Link>
        </p>
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-surface-white/80 hover:text-surface-white hover:bg-clinical-teal/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-white sm:static sm:translate-y-0"
          onClick={dismiss}
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
