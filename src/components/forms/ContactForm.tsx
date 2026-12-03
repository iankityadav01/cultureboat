"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import {
  contactFormSchema,
  type ContactApiResponse,
  type ContactFormInput,
} from "@/lib/validators";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  variant?: "home" | "work";
  successMessage: string;
}

const initialValues: ContactFormInput = {
  name: "",
  email: "",
  phone: "",
  brand: "",
  service: "",
  description: "",
  website: "",
};

export function ContactForm({ variant = "home", successMessage }: ContactFormProps) {
  const formId = useId();
  const [values, setValues] = useState<ContactFormInput>(initialValues);
  const [showDetailsStep, setShowDetailsStep] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>(
    {}
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleChange = (field: keyof ContactFormInput, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    setFeedbackMessage("");

    // Step 1: validate the Mad-Libs fields first, then reveal email/phone/brief if not yet shown
    if (!showDetailsStep) {
      const stepOneCheck = contactFormSchema
        .pick({ name: true, brand: true, service: true })
        .safeParse({
          name: values.name,
          brand: values.brand,
          service: values.service,
        });

      if (!stepOneCheck.success) {
        const nextErrors: Partial<Record<keyof ContactFormInput, string>> = {};
        for (const issue of stepOneCheck.error.issues) {
          const key = issue.path[0] as keyof ContactFormInput | undefined;
          if (key && !nextErrors[key]) {
            nextErrors[key] = issue.message;
          }
        }
        setFieldErrors(nextErrors);
        setStatus("error");
        setFeedbackMessage("Please fill in your name, brand, and service to continue.");
        return;
      }

      setFieldErrors({});
      setShowDetailsStep(true);
      return;
    }

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof ContactFormInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormInput | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setFeedbackMessage("Please check the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as ContactApiResponse;
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedbackMessage(data.message || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedbackMessage(successMessage);
      setValues(initialValues);
      setShowDetailsStep(false);
    } catch {
      setStatus("error");
      setFeedbackMessage("Network error while sending your story. Please try again.");
    }
  };

  const pillInputClass =
    "rounded-full bg-primary-deep border border-outline-navy px-4 sm:px-6 py-1 sm:py-2 text-headline-sm font-cover text-on-primary placeholder:text-on-navy-muted focus:border-coral-on-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-on-navy min-h-[44px]";

  const secondaryInputClass =
    "w-full rounded-full bg-primary-deep border border-outline-navy px-6 py-2 text-body-md font-body text-on-primary placeholder:text-on-navy-muted focus:border-coral-on-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-on-navy min-h-[44px]";

  return (
    <form
      id={`${formId}-form`}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 md:gap-6"
    >
      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field empty</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website ?? ""}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      {/* Exact Stitch Mad-Libs Inline Sentence (Desktop) & Stacked Rows (Mobile) */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <label
            htmlFor={`${formId}-name`}
            className="font-cover text-headline-sm sm:text-headline-md text-surface"
          >
            Hi, I&apos;m
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="name"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${formId}-name-error` : undefined}
            className={cn(pillInputClass, "w-40 sm:w-48")}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <label
            htmlFor={`${formId}-brand`}
            className="font-cover text-headline-sm sm:text-headline-md text-surface"
          >
            <span className="hidden sm:inline">, I&apos;m building</span>
            <span className="sm:hidden">I&apos;m building</span>
          </label>
          <input
            id={`${formId}-brand`}
            name="brand"
            type="text"
            required
            placeholder="your brand"
            value={values.brand}
            onChange={(e) => handleChange("brand", e.target.value)}
            aria-invalid={Boolean(fieldErrors.brand)}
            aria-describedby={fieldErrors.brand ? `${formId}-brand-error` : undefined}
            className={cn(pillInputClass, "w-44 sm:w-56")}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <label
            htmlFor={`${formId}-service`}
            className="font-cover text-headline-sm sm:text-headline-md text-surface"
          >
            <span className="hidden sm:inline">and I need help with</span>
            <span className="sm:hidden">and need</span>
          </label>
          <input
            id={`${formId}-service`}
            name="service"
            type="text"
            required
            placeholder="service"
            value={values.service}
            onChange={(e) => handleChange("service", e.target.value)}
            aria-invalid={Boolean(fieldErrors.service)}
            aria-describedby={fieldErrors.service ? `${formId}-service-error` : undefined}
            className={cn(pillInputClass, "w-40 sm:w-52")}
          />

          {/* Desktop Circular Arrow Button right next to [service] */}
          {!showDetailsStep ? (
            <button
              type="submit"
              disabled={status === "submitting"}
              aria-label="Send story enquiry"
              className={cn(
                "hidden sm:inline-flex items-center justify-center w-14 h-14 rounded-full transition-colors duration-180 ease-state-change shrink-0 cursor-pointer disabled:opacity-60",
                variant === "home"
                  ? "bg-coral-accessible hover:bg-coral-hover text-on-primary"
                  : "bg-primary hover:bg-primary-deep border border-surface/40 text-surface"
              )}
            >
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Mobile Full-Width CTA matching Stitch Mobile */}
      {!showDetailsStep ? (
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cn(
            "sm:hidden mt-2 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 transition-colors duration-180 ease-state-change cursor-pointer disabled:opacity-60",
            variant === "home"
              ? "bg-coral-accessible hover:bg-coral-hover text-on-primary"
              : "bg-primary hover:bg-primary-deep border border-surface/40 text-surface"
          )}
        >
          <span className="font-label text-label-lg">Send story enquiry</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      ) : null}

      {/* Step 2: Expanded Contact Details + Project Brief */}
      {showDetailsStep ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl pt-2 border-t border-outline-navy/60">
          <div className="flex flex-col gap-1">
            <label
              htmlFor={`${formId}-email`}
              className="font-mono text-mono-sm uppercase text-on-navy-muted"
            >
              Email *
            </label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@brand.com"
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? `${formId}-email-error` : undefined}
              className={secondaryInputClass}
            />
            {fieldErrors.email ? (
              <p id={`${formId}-email-error`} className="font-mono text-mono-sm text-coral-on-navy">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor={`${formId}-phone`}
              className="font-mono text-mono-sm uppercase text-on-navy-muted"
            >
              Phone (optional)
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98..."
              value={values.phone ?? ""}
              onChange={(e) => handleChange("phone", e.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? `${formId}-phone-error` : undefined}
              className={secondaryInputClass}
            />
            {fieldErrors.phone ? (
              <p id={`${formId}-phone-error`} className="font-mono text-mono-sm text-coral-on-navy">
                {fieldErrors.phone}
              </p>
            ) : null}
          </div>

          <div className="md:col-span-2 flex flex-col gap-1">
            <label
              htmlFor={`${formId}-description`}
              className="font-mono text-mono-sm uppercase text-on-navy-muted"
            >
              Project description *
            </label>
            <textarea
              id={`${formId}-description`}
              name="description"
              required
              rows={2}
              placeholder="Tell us about your launch timeline, story, or goals…"
              value={values.description}
              onChange={(e) => handleChange("description", e.target.value)}
              aria-invalid={Boolean(fieldErrors.description)}
              aria-describedby={fieldErrors.description ? `${formId}-description-error` : undefined}
              className="w-full rounded-2xl bg-primary-deep border border-outline-navy px-6 py-4 text-body-md font-body text-on-primary placeholder:text-on-navy-muted focus:border-coral-on-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-on-navy resize-y"
            />
            {fieldErrors.description ? (
              <p
                id={`${formId}-description-error`}
                className="font-mono text-mono-sm text-coral-on-navy"
              >
                {fieldErrors.description}
              </p>
            ) : null}
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "submitting"}
              className={cn(
                "w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 transition-colors duration-180 ease-state-change cursor-pointer disabled:opacity-60",
                variant === "home"
                  ? "bg-coral-accessible hover:bg-coral-hover text-on-primary"
                  : "bg-primary hover:bg-primary-deep border border-surface/40 text-surface"
              )}
            >
              <span className="font-label text-label-lg">
                {status === "submitting" ? "Sending…" : "Send story enquiry"}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Inline Validation Errors for Mad-Libs Inputs */}
      {fieldErrors.name || fieldErrors.brand || fieldErrors.service ? (
        <div className="flex flex-col gap-1">
          {fieldErrors.name ? (
            <p id={`${formId}-name-error`} className="font-mono text-mono-sm text-coral-on-navy">
              {fieldErrors.name}
            </p>
          ) : null}
          {fieldErrors.brand ? (
            <p id={`${formId}-brand-error`} className="font-mono text-mono-sm text-coral-on-navy">
              {fieldErrors.brand}
            </p>
          ) : null}
          {fieldErrors.service ? (
            <p id={`${formId}-service-error`} className="font-mono text-mono-sm text-coral-on-navy">
              {fieldErrors.service}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Status Announcement */}
      <p
        role="status"
        aria-live="polite"
        className={cn(
          "font-mono text-mono-sm",
          status === "idle" ? "sr-only" : "",
          status === "error" ? "text-coral-on-navy" : "text-surface"
        )}
      >
        {feedbackMessage}
      </p>
    </form>
  );
}
