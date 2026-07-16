export const NAV_ITEMS = [
  { label: "Solution", href: "/solution" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Beta", href: "/beta" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const HEADER_CTA = {
  label: "Join Beta",
  href: "/beta",
};

export const FOOTER_DESCRIPTION =
  "AuraDent is exploring a clinician-controlled workflow for dental chart reconciliation and evidence traceability. It is not currently available for clinical use and does not provide diagnosis or treatment recommendations.";

export const FOOTER_NAV = {
  explore: [
    { label: "Solution", href: "/solution" },
    { label: "How it works", href: "/how-it-works" },
  { label: "Beta", href: "/beta" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;

export const ANNOUNCEMENT_BAR = {
  text: "AuraDent is recruiting dental beta partners for workflow discovery and a controlled retrospective beta.",
  linkText: "Review the beta criteria",
  href: "/beta",
};

export const GLOBAL_DISCLAIMER =
  "AuraDent is a concept-stage initiative. Proposed capabilities are under evaluation. The website does not provide medical or dental advice and must not be used to submit patient information.";

export const TRADEMARK_DISCLAIMER =
  "Third-party names and trademarks belong to their respective owners. References to third-party products do not imply affiliation, endorsement, or integration.";

export const PRODUCT_STAGE_DISCLAIMER =
  "Product screens and workflows shown on this website are illustrative concepts, not a clinically available application.";

export const FORM_PROHIBITED_DATA_WARNING =
  "Do not submit patient names, radiographs, clinical records, or other protected health information.";

export const FORM_SUCCESS_MESSAGE =
  "Thank you. Your inquiry has been received. We will review whether the workflow and organization fit the current research stage. Please do not send patient data or clinical records in follow-up email unless a formal, approved process is established.";

export const FORM_ERROR_MESSAGE =
  "We could not submit the form. Please retry or email us. Do not include patient information.";
