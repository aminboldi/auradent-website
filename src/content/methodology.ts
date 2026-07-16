export const METHODOLOGY_PAGE = {
  hero: {
    eyebrow: "Methodology and boundaries",
    headline: "Keep source, suggestion, decision, and output visibly separate.",
    body: "AuraDent's proposed methodology treats every chart update as a controlled change with provenance and review-not as an invisible AI action.",
  },
  inputs: [
    "Approved chart export.",
    "Approved structured findings.",
    "Optional controlled attachments under a formal beta agreement.",
    "Reviewer decisions.",
  ],
  process: [
    "Validate format.",
    "Normalize without erasing source.",
    "Compare.",
    "Categorize discrepancy.",
    "Present evidence.",
    "Capture qualified decision.",
    "Export approved changes.",
  ],
  outputs: [
    "Reviewed change set.",
    "Audit log.",
    "Unresolved-item report.",
    "Patient-language summary derived from approved entries.",
  ],
  measurement: [
    "Establish a baseline.",
    "Measure both time and completeness.",
    "Track rejected and edited suggestions.",
    "Observe whether reviewers inspect evidence.",
    "Report failed cases.",
    "Avoid treatment-acceptance metrics as the primary outcome.",
  ],
  trust: [
    "No silent chart update.",
    "No patient-facing statement from unapproved data.",
    "Source visible behind material changes.",
    "Uncertainty remains visible.",
    "Qualified reviewer remains responsible.",
    "Audit history records decisions.",
    "Data collection is limited to the agreed purpose.",
  ],
  regulatoryBoundary:
    "AuraDent has not assumed that clinician review makes the software non-device. Intended use and functionality require qualified regulatory analysis. FDA's current clinical decision support guidance should inform that assessment.",
  privacyBoundary:
    "Any controlled beta involving protected health information requires appropriate agreements, risk analysis, access controls, vendor governance, and other safeguards. A public marketing form is not an approved clinical data channel.",
  limitations: [
    "Source data may be incomplete.",
    "Mappings may be ambiguous.",
    "Reviewers can still make errors.",
    "Beta results may not generalize.",
    "Integration varies by PMS.",
    "Patient summaries require testing.",
  ],
  cta: { label: "Request the chart-integrity workshop", href: "/contact" },
};
