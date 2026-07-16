import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif4 = Source_Serif_4({
  variable: "--font-source-serif-4",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "AuraDent — Dental Chart Reconciliation and Evidence Traceability",
  description:
    "AuraDent is exploring a clinician-controlled workflow that turns dental chart data and approved findings into a source-linked change set for review.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://auradent.ir"
  ),
  openGraph: {
    title: "Every dental chart change should show its evidence.",
    description:
      "A proposed clinician-controlled reconciliation layer between dental evidence and the official record.",
    siteName: "AuraDent",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif4.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-deep-ink focus:text-surface-white focus:px-4 focus:py-2 focus:rounded focus:outline-none"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
