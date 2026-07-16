export const HERO = {
  eyebrow: "Dental chart reconciliation and evidence traceability",
  headline: "Every dental chart change should show its evidence.",
  body: "Dental records can draw from prior charts, current findings, transferred data, and AI-assisted tools. AuraDent is being designed to turn those sources into a focused change set that a qualified clinician can review before anything reaches the official record.",
  primaryCta: { label: "Join Beta", href: "/beta" },
  secondaryCta: { label: "See the proposed workflow", href: "/solution" },
  ctaMicrocopy:
    "Concept-stage. No patient data is collected through this website.",
  disclaimer:
    "AuraDent is not currently a cleared or clinically available diagnostic product. Intended use and regulatory status remain under review.",
};

export const CATEGORY_SHIFT = {
  eyebrow: "Why this workflow matters now",
  headline:
    "Dental AI can generate more findings. The record still needs governed review.",
  body: "FDA-cleared dental radiographic AI products exist, and current vendors increasingly combine detection, charting, voice documentation, and patient education. That progress makes a new question more important: how does a source or suggestion become an approved chart change with visible accountability?",
  cards: [
    {
      title: "More sources",
      description:
        "Prior records, images, notes, migrations, and AI-assisted findings can influence the chart.",
    },
    {
      title: "More workflow automation",
      description:
        "Automation can reduce repetitive work, but it can also make provenance and review less visible.",
    },
    {
      title: "More need for trust",
      description:
        "Clinical teams need to separate source evidence, system proposals, clinician decisions, and final exports.",
    },
  ],
  maturityLine: [
    { label: "Detection" },
    { label: "Documentation" },
    { label: "Integration" },
    { label: "Reconciliation and provenance", highlight: true },
  ],
  disclaimer:
    "Third-party product references are based on public materials and do not imply partnership.",
};

export const PROBLEM = {
  eyebrow: "A fragmented change process",
  headline: "The final chart may not reveal the path that produced it.",
  body: "A reviewer may need to compare an existing odontogram, transferred records, current approved findings, and other documentation before deciding what should change. The work can be difficult to standardize, especially during new-patient baselines, practice migrations, and multi-site quality review.",
  questions: [
    "What changed?",
    "Which source supported it?",
    "Was the item reviewed?",
    "Who approved it?",
    "What remains unresolved?",
  ],
  evidenceNote:
    "ADA guidance emphasizes complete, accurate, consistent documentation and appropriate chart auditing.",
  disclaimer:
    "The frequency and economic cost of this problem in the target segment are still being validated.",
};

export const TRIGGER_WORKFLOWS = {
  eyebrow: "A focused initial wedge",
  headline:
    "Begin with trigger events where reconciliation is visible and owned.",
  body: "AuraDent is not attempting to redesign every dental visit. Initial beta research is focused on bounded workflows with a clear owner and measurable baseline.",
  useCases: [
    {
      title: "New-patient baseline",
      description:
        "Align prior chart data with current clinician-approved findings.",
    },
    {
      title: "Practice migration or acquisition",
      description:
        "Review transformed or transferred chart data before it becomes the new operational baseline.",
    },
    {
      title: "Multi-site quality review",
      description: "Create a consistent review process across locations.",
    },
    {
      title: "Dental-school clinic",
      description:
        "Make supervision, source evidence, and review decisions more visible.",
    },
  ],
  cta: { label: "Tell us about your workflow", href: "/contact" },
  microcopy: "The beta program will select one use case, not all four.",
};

export const SOLUTION = {
  eyebrow: "The proposed approach",
  headline: "Turn fragmented evidence into a clinician-reviewed change set.",
  body: "AuraDent would normalize existing chart data and approved findings, identify meaningful differences, and show the source behind every proposed change. A qualified reviewer would accept, edit, reject, or defer each item before an export is created.",
  capabilities: [
    {
      title: "Import and normalize",
      description:
        "Bring one approved chart export and one structured finding source into a consistent schema while preserving origin.",
    },
    {
      title: "Compare and focus",
      description:
        "Surface additions, conflicts, missing mappings, and unresolved items.",
    },
    {
      title: "Review with evidence",
      description:
        "Keep source references visible beside each proposed change.",
    },
    {
      title: "Preserve accountability",
      description: "Record reviewer, status, rationale, and timestamp.",
    },
    {
      title: "Export approved changes",
      description:
        "Create an audit-ready PDF or CSV before any future production integration.",
    },
    {
      title: "Explain approved information",
      description:
        "Create patient-friendly language from clinician-approved entries only.",
    },
  ],
  cta: { label: "Explore how it works", href: "/how-it-works" },
  disclaimer:
    "These capabilities are proposed. No diagnostic analysis or PMS write-back is available through this website.",
};

export const CONCEPTUAL_MOCKUP = {
  eyebrow: "Illustrative product concept",
  headline: "Review the change-not the entire record from scratch.",
  caseId: "SYN-1042",
  workflow: "New-patient baseline",
  status: "4 of 7 items resolved",
  discrepancies: [
    {
      proposedChange: "Tooth 30 - existing crown",
      currentChart: "No restoration recorded",
      sourceA: "Prior chart export",
      sourceB: "Clinician-approved finding",
      status: "Needs decision",
      actions: ["Accept", "Edit", "Defer", "Reject"],
    },
    {
      proposedChange: "Tooth 19 - surface mapping conflict",
      currentChart: "MOD filling",
      importedValue: "MO filling",
      status: "Deferred - source image unavailable",
    },
  ],
  body: "The interface concept keeps the current value, proposed value, source, and reviewer action in one place. It is not a diagnostic result and does not represent a real patient.",
  tabLabels: ["Discrepancies", "Evidence", "Approved summary"],
  badge: "Illustrative concept - Synthetic data - Not for clinical use",
};

export const TRUST_MODEL = {
  eyebrow: "Human control by design",
  headline: "Source, suggestion, decision, and final output stay separate.",
  body: 'The first design principle is not "one-click automation." It is visible responsibility. AuraDent is intended to preserve the difference between what a source says, what the system proposes, what a clinician decides, and what is ultimately exported.',
  principles: [
    "No silent chart update.",
    "No patient-facing statement from unapproved data.",
    "Source visible behind material changes.",
    "Uncertainty remains visible.",
    "Qualified reviewer remains responsible.",
    "Audit history records decisions.",
    "Data collection is limited to the agreed purpose.",
  ],
  layers: [
    { label: "Source", responsibility: "Original evidence and findings" },
    { label: "Proposed change", responsibility: "System-identified difference" },
    { label: "Clinician decision", responsibility: "Human review and action" },
    { label: "Approved output", responsibility: "Verified export or summary" },
  ],
  cta: { label: "Read the methodology", href: "/how-it-works" },
  disclaimer:
    "Human review does not automatically determine regulatory classification. Intended use must be assessed with qualified counsel.",
};

export const PILOT = {
  eyebrow: "A controlled first test",
  headline:
    "Eight weeks to test the workflow-not to deploy autonomous diagnosis.",
  body: "The proposed beta uses approved historical cases and one defined chart-reconciliation workflow. It is designed to determine whether AuraDent reduces review burden or improves discrepancy resolution enough to justify a larger clinical and regulatory program.",
  includes: [
    "Current-state workflow mapping.",
    "One approved data format.",
    "50-150 retrospective cases, subject to governance.",
    "Source-linked discrepancy review prototype.",
    "PDF and CSV reconciliation export.",
    "Baseline-versus-beta analysis.",
    "Final go / no-go recommendation.",
  ],
  excludes: [
    "Autonomous diagnosis.",
    "Public image uploads.",
    "Automatic production write-back.",
    "Treatment recommendations.",
    "Consumer access.",
  ],
  primaryCta: { label: "Review beta criteria", href: "/beta" },
  secondaryCta: { label: "Request the workshop first", href: "/contact" },
  microcopy:
    "The website does not collect patient data. Beta requires separate agreements, security review, and approved data handling.",
  timeline: ["Define", "Prepare", "Build", "Evaluate", "Decide"],
};

export const DIFFERENTIATION = {
  eyebrow: "A narrower position",
  headline: "Not another detector. Not a PMS replacement.",
  body: "Current dental AI vendors already offer detection, automated charting, voice documentation, patient communication, and workflow features. AuraDent's proposed focus is the governed handoff across sources: a reviewable change set with provenance before the official record is updated.",
  comparisons: [
    {
      category: "Dental AI detector",
      theirFocus: "Generates or highlights specified findings.",
      auraDentFocus:
        "Reconcile approved findings with existing chart data.",
    },
    {
      category: "Practice-management system",
      theirFocus: "Stores the official record and supports practice operations.",
      auraDentFocus:
        "Provide a controlled review process before export.",
    },
    {
      category: "Manual checklist",
      theirFocus: "Flexible and familiar.",
      auraDentFocus:
        "Make discrepancies and sources structured and traceable.",
    },
    {
      category: "Patient education tool",
      theirFocus: "Explains findings.",
      auraDentFocus:
        "Derive explanations only from clinician-approved entries.",
    },
  ],
  disclaimer:
    "Product capabilities and competitor details can change. Third-party names do not imply partnership.",
};

export const EVIDENCE = {
  eyebrow: "What is known-and what is not",
  headline: "We are building the evidence before building the claims.",
  knownFacts: [
    "FDA-cleared dental radiographic AI exists.",
    "Current vendors already market auto-charting, voice, and patient-education workflows.",
    "Dental records require accuracy, consistency, and appropriate documentation.",
  ],
  notYetProven: [
    "Frequency of the target reconciliation problem.",
    "Time or cost saved.",
    "Clinical accuracy.",
    "Patient comprehension improvement.",
    "Willingness to pay.",
    "Integration feasibility.",
    "Regulatory classification.",
    "Product-market fit.",
  ],
  cta: { label: "Help us test the workflow", href: "/beta" },
};

export const DESIGN_PARTNER_CRITERIA = {
  eyebrow: "Beta fit",
  headline:
    "The right partner has a real workflow, an accountable owner, and a reason to measure it.",
  goodFit: [
    "A defined new-patient, migration, acquisition, or quality-review workflow.",
    "A named clinical or operations sponsor.",
    "Qualified reviewers available.",
    "A lawful pathway to approved historical cases.",
    "Willingness to measure baseline and beta outcomes.",
    "A decision process after the beta.",
  ],
  notAFit: [
    "Looking for instant autonomous diagnosis.",
    "Looking for a free clinical image analyzer.",
    "No ability to support privacy or data governance.",
    "No named owner or decision timeline.",
    "Seeking a replacement for the entire PMS.",
    "Wanting to submit patient data through the public site.",
  ],
  primaryCta: { label: "Join Beta", href: "/beta" },
  secondaryCta: { label: "Ask a question", href: "/contact" },
};

export const FAQ_ITEMS = [
  {
    question: "Is AuraDent a diagnostic AI?",
    answer:
      "Not in the proposed beta. The initial concept focuses on reconciling existing chart data and clinician-approved findings. Any future function that influences clinical decisions requires separate validation and regulatory analysis.",
  },
  {
    question: "Is AuraDent FDA-cleared?",
    answer:
      "No. AuraDent is a concept-stage initiative. No clearance, approval, or exemption should be inferred.",
  },
  {
    question: "Does AuraDent replace Dentrix, Eaglesoft, Open Dental, or another PMS?",
    answer:
      "No. AuraDent is proposed as a review and reconciliation layer. Future integration depends on system-specific technical and commercial feasibility.",
  },
  {
    question: "Does AuraDent automatically write to the chart?",
    answer:
      "Not in the initial beta. The beta produces a controlled export after qualified review.",
  },
  {
    question: "Can we upload radiographs through this website?",
    answer:
      "No. Do not submit patient names, radiographs, charts, or protected health information through any public form.",
  },
  {
    question: "How is AuraDent different from Denti.AI, Pearl, or Overjet?",
    answer:
      "Those companies already provide meaningful dental AI and workflow capabilities. AuraDent is testing a narrower gap: cross-source chart reconciliation, provenance, and governed review before a record change.",
  },
  {
    question: "Will AuraDent improve treatment acceptance?",
    answer:
      "AuraDent makes no such claim. A future study may evaluate whether clinician-approved summaries improve comprehension or decision confidence, but patient choice should not be treated as a sales-conversion problem.",
  },
  {
    question: "What does the beta require?",
    answer:
      "A defined workflow, a named sponsor, qualified reviewers, a lawful historical data path, security and privacy review, and pre-agreed evaluation criteria.",
  },
  {
    question: "What stage is the company at?",
    answer:
      "Concept and beta discovery. Replace this answer when the stage changes, but do not imply maturity prematurely.",
  },
];

export const FINAL_CTA = {
  eyebrow: "Design the first controlled test",
  headline: "Is chart reconciliation a recurring problem in your organization?",
  body: "Share the workflow-not patient data. We are speaking with dental clinical and operations leaders to determine where a source-linked review process could create measurable value.",
  primaryCta: { label: "Join Beta", href: "/beta" },
  secondaryCta: { label: "Request the workshop", href: "/contact" },
  microcopy:
    "No patient information, clinical images, or records should be submitted through this site.",
};
