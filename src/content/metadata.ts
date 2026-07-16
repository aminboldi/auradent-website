import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://auradent.ir";

export const HOME_METADATA: Metadata = {
  title: "AuraDent — Dental Chart Reconciliation and Evidence Traceability",
  description:
    "AuraDent is exploring a clinician-controlled workflow that turns dental chart data and approved findings into a source-linked change set for review.",
  openGraph: {
    title: "Every dental chart change should show its evidence.",
    description:
      "A proposed clinician-controlled reconciliation layer between dental evidence and the official record.",
  },
  alternates: { canonical: siteUrl },
};

export const SOLUTION_METADATA: Metadata = {
  title: "Proposed Solution | AuraDent",
  description:
    "Explore AuraDent's proposed dental chart-reconciliation workflow, including source-linked changes, clinician review, audit history, and controlled export.",
  alternates: { canonical: `${siteUrl}/solution` },
};

export const HOW_IT_WORKS_METADATA: Metadata = {
  title: "Methodology and Trust | AuraDent",
  description:
    "Learn how AuraDent proposes to separate source evidence, system suggestions, clinician decisions, and approved chart outputs.",
  alternates: { canonical: `${siteUrl}/how-it-works` },
};

export const BETA_METADATA: Metadata = {
  title: "Beta Program | AuraDent",
  description:
    "Review criteria for the AuraDent beta program focused on new-patient, migration, or dental chart-quality workflows.",
  alternates: { canonical: `${siteUrl}/beta` },
};

export const ABOUT_METADATA: Metadata = {
  title: "About AuraDent",
  description:
    "Learn the mission and principles behind AuraDent's proposed dental record-integrity workflow.",
  alternates: { canonical: `${siteUrl}/about` },
};

export const CONTACT_METADATA: Metadata = {
  title: "Contact AuraDent",
  description:
    "Contact AuraDent about beta partnership, dental research, acceleration, integration strategy, or advisory support. Do not submit patient data.",
  alternates: { canonical: `${siteUrl}/contact` },
};

export const PRIVACY_METADATA: Metadata = {
  title: "Privacy Notice | AuraDent",
  alternates: { canonical: `${siteUrl}/privacy` },
};

export const TERMS_METADATA: Metadata = {
  title: "Website Terms | AuraDent",
  alternates: { canonical: `${siteUrl}/terms` },
};
