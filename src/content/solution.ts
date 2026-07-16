export const SOLUTION_PAGE = {
  hero: {
    eyebrow: "A proposed record-integrity workflow",
    headline:
      "A reviewable change set between dental evidence and the official chart.",
    body: "AuraDent is being designed to compare existing chart data with approved findings, show meaningful differences, preserve source evidence, and require qualified review before an export is created.",
    ctaButton: { label: "Explore the beta", href: "/beta" },
    stageNote: "Concept-stage. Not for clinical use.",
  },
  capabilities: [
    {
      title: "Import and normalize",
      description:
        "Bring one approved chart export and one structured finding source into a consistent schema while preserving origin. Validate format and flag unreadable fields before comparison begins.",
    },
    {
      title: "Compare and focus",
      description:
        "Surface additions, conflicts, missing mappings, and unresolved items. The system highlights meaningful differences rather than overwhelming the reviewer with every possible field change.",
    },
    {
      title: "Review with evidence",
      description:
        "Keep source references visible beside each proposed change. Reviewers can inspect origin context without leaving the review interface.",
    },
    {
      title: "Preserve accountability",
      description:
        "Record reviewer identity, status (accepted, edited, rejected, deferred), rationale, and timestamp for every material decision.",
    },
    {
      title: "Export approved changes",
      description:
        "Create an audit-ready PDF or CSV containing only approved, edited, and unresolved items before any future production integration.",
    },
    {
      title: "Explain approved information",
      description:
        "Create patient-friendly language from clinician-approved entries only. No patient-facing text is generated from unapproved, conflicted, or deferred data.",
    },
  ],
  doesNotDo: [
    "Does not replace clinical judgment.",
    "Does not provide public diagnosis.",
    "Does not automatically update production records in the first pilot.",
    "Does not replace the PMS.",
    "Does not guarantee accuracy, time savings, or patient outcomes.",
  ],
  outputs: [
    "Reconciliation queue.",
    "Source-linked change object.",
    "Reviewer decision log.",
    "Audit-ready PDF / CSV.",
    "Educational summary based on approved entries.",
  ],
  useCases: [
    { title: "New-patient baseline", description: "Align prior chart data with current clinician-approved findings." },
    { title: "Chart migration", description: "Review transformed or transferred chart data before it becomes the operational baseline." },
    { title: "Multi-site quality review", description: "Create a consistent review process with visible provenance across locations." },
    { title: "Dental-school clinic", description: "Make supervision, source evidence, and review decisions more visible for training settings." },
  ],
  finalCta: {
    headline: "Does this match a real workflow in your organization?",
    cta: { label: "Join Beta", href: "/beta" },
  },
};
