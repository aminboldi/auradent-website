"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  contactFormSchema,
  prohibitedDataMessage,
} from "@/lib/validation";
import type { ContactFormData } from "@/lib/validation";
import { FORM_SUCCESS_MESSAGE } from "@/content/navigation";

const inquiryTypes = [
  { value: "general", label: "General inquiry" },
  { value: "design-partner", label: "Beta partner" },
  { value: "clinician-advisor", label: "Dental clinician / advisor" },
  { value: "research", label: "Research or university partner" },
  { value: "pms-partner", label: "PMS or dental-technology partner" },
  { value: "accelerator", label: "Accelerator / incubator" },
  { value: "regulatory", label: "Regulatory / privacy / security expert" },
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        if (res.status === 429) {
          setStatus("error");
          return;
        }
        console.error("Form error:", errData);
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-lg border border-clinical-teal/30 bg-clinical-teal/5 p-6">
        <p className="text-sm leading-relaxed text-deep-ink">
          {FORM_SUCCESS_MESSAGE}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="rounded-lg border border-unresolved-red/20 bg-unresolved-red/5 p-4">
        <p className="text-xs font-semibold text-unresolved-red">
          {prohibitedDataMessage}
        </p>
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-deep-ink mb-1.5">
          Name <span className="text-unresolved-red">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          {...register("name")}
          className="w-full rounded-lg border border-border-tint bg-surface-white px-4 py-2.5 text-sm text-deep-ink placeholder:text-muted-slate focus:border-clinical-teal focus:outline-none focus:ring-2 focus:ring-clinical-teal/20"
          placeholder="Your full name"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-unresolved-red">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-deep-ink mb-1.5">
          Work email <span className="text-unresolved-red">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          {...register("email")}
          className="w-full rounded-lg border border-border-tint bg-surface-white px-4 py-2.5 text-sm text-deep-ink placeholder:text-muted-slate focus:border-clinical-teal focus:outline-none focus:ring-2 focus:ring-clinical-teal/20"
          placeholder="you@organization.com"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-unresolved-red">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-inquiry" className="block text-sm font-medium text-deep-ink mb-1.5">
          Inquiry type <span className="text-unresolved-red">*</span>
        </label>
        <select
          id="contact-inquiry"
          {...register("inquiryType")}
          className="w-full rounded-lg border border-border-tint bg-surface-white px-4 py-2.5 text-sm text-deep-ink focus:border-clinical-teal focus:outline-none focus:ring-2 focus:ring-clinical-teal/20"
        >
          <option value="">Select inquiry type</option>
          {inquiryTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {errors.inquiryType && (
          <p className="mt-1 text-xs text-unresolved-red">{errors.inquiryType.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-deep-ink mb-1.5">
          Message <span className="text-unresolved-red">*</span>
        </label>
        <textarea
          id="contact-message"
          {...register("message")}
          rows={5}
          className="w-full rounded-lg border border-border-tint bg-surface-white px-4 py-2.5 text-sm text-deep-ink placeholder:text-muted-slate focus:border-clinical-teal focus:outline-none focus:ring-2 focus:ring-clinical-teal/20 resize-y"
          placeholder="Describe your inquiry. Do not include patient information."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-unresolved-red">{errors.message.message}</p>
        )}
      </div>

      <div className="space-y-4 pt-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-0.5 h-4 w-4 rounded border-border-tint text-clinical-teal focus:ring-clinical-teal"
          />
          <span className="text-xs leading-relaxed text-muted-slate">
            By submitting, you agree that AuraDent may use your business contact
            information to respond and evaluate potential collaboration. See the{" "}
            <a href="/privacy" className="underline text-clinical-teal">Privacy Notice</a>.
          </span>
        </label>
        {errors.consent && (
          <p className="text-xs text-unresolved-red">{errors.consent.message}</p>
        )}

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("noPatientData")}
            className="mt-0.5 h-4 w-4 rounded border-border-tint text-clinical-teal focus:ring-clinical-teal"
          />
          <span className="text-xs leading-relaxed text-muted-slate">
            I confirm that this submission contains no patient information,
            radiographs, clinical records, or protected health information.
          </span>
        </label>
        {errors.noPatientData && (
          <p className="text-xs text-unresolved-red">{errors.noPatientData.message}</p>
        )}
      </div>

      <input type="text" {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" />

      {status === "error" && (
        <div className="rounded-lg border border-unresolved-red/30 bg-unresolved-red/5 p-4">
          <p className="text-xs text-unresolved-red">
            We could not submit the form. Please retry or email us directly. Do not include patient information.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-deep-ink px-6 py-3 text-sm font-semibold text-surface-white transition-colors hover:bg-deep-ink/90 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-teal"
      >
        {status === "submitting" ? "Submitting..." : "Send message"}
      </button>
    </form>
  );
}
