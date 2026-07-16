import { z } from "zod";

export const prohibitedDataMessage =
  "Do not submit patient names, radiographs, clinical records, or other protected health information.";

export const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Valid work email is required").max(320),
  inquiryType: z.enum([
    "design-partner",
    "clinician-advisor",
    "research",
    "pms-partner",
    "accelerator",
    "regulatory",
    "general",
  ]),
  message: z
    .string()
    .min(1, "Message is required")
    .max(3000, "Message must be under 3,000 characters"),
  consent: z.boolean().refine((v) => v === true, {
    message: "You must agree to the privacy terms",
  }),
  noPatientData: z.boolean().refine((v) => v === true, {
    message: `You must confirm no patient data is included: ${prohibitedDataMessage}`,
  }),
  // honeypot
  website: z.string().max(0).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const designPartnerFormSchema = z.object({
  name: z.string().min(1, "Full name is required").max(200),
  email: z.string().email("Valid work email is required").max(320),
  title: z.string().min(1, "Job title is required").max(200),
  organization: z.string().min(1, "Organization is required").max(300),
  organizationType: z.enum([
    "independent",
    "multi-site",
    "dental-school",
    "migration",
    "pms",
    "other",
  ]),
  locations: z.string().max(50).optional(),
  primaryWorkflow: z.enum([
    "new-patient",
    "migration",
    "acquisition",
    "quality-review",
    "supervision",
    "other",
  ]),
  workflowDescription: z
    .string()
    .min(1, "Please describe your current workflow")
    .max(1000, "Description must be under 1,000 characters"),
  casesPerMonth: z.string().max(50).optional(),
  currentPMS: z.string().max(200).optional(),
  executiveSponsor: z.enum(["yes", "no", "not-yet"]),
  clinicalReviewers: z.enum(["yes", "no", "not-sure"]),
  dataPathway: z.enum(["yes", "potentially", "no", "unsure"]),
  budget: z.enum(["budget-identified", "sponsor", "needs-discussion", "no-budget"]).optional(),
  timeline: z.string().max(200).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "You must agree to the privacy terms",
  }),
  noPatientData: z.boolean().refine((v) => v === true, {
    message: `You must confirm no patient data is included: ${prohibitedDataMessage}`,
  }),
  website: z.string().max(0).optional(),
});

export type DesignPartnerFormData = z.infer<typeof designPartnerFormSchema>;

export const workshopFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Valid work email is required").max(320),
  organization: z.string().min(1, "Organization is required").max(300),
  role: z.string().max(200).optional(),
  workflowInterest: z.string().max(500).optional(),
  timezone: z.string().max(100).optional(),
  usefulOutcome: z.string().max(1000).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "You must agree to the privacy terms",
  }),
  noPatientData: z.boolean().refine((v) => v === true, {
    message: `You must confirm no patient data is included: ${prohibitedDataMessage}`,
  }),
  website: z.string().max(0).optional(),
});

export type WorkshopFormData = z.infer<typeof workshopFormSchema>;

export const advisorFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Valid work email is required").max(320),
  organization: z.string().max(300).optional(),
  expertise: z.string().max(300).optional(),
  bio: z.string().max(2000).optional(),
  contribution: z.string().max(1000).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "You must agree to the privacy terms",
  }),
  website: z.string().max(0).optional(),
});

export type AdvisorFormData = z.infer<typeof advisorFormSchema>;
