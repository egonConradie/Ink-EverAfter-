"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  enquiryDefaultValues,
  enquirySchema,
  type EnquiryFormValues,
} from "@/lib/validation";
import { PACKAGE_OPTIONS } from "@/constants/content";
import { CONTACT } from "@/constants/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Booking & Enquiry form (Spec §5.6, §6).
 *
 * - Client validation via the shared zod schema; the same schema re-validates
 *   on the server.
 * - Field-level errors are associated with inputs (aria-describedby /
 *   aria-invalid) for screen readers.
 * - A hidden honeypot ("company") deters bots without a visible CAPTCHA.
 * - The submit button shows a loading state and is disabled while submitting to
 *   prevent duplicate submissions.
 * - On failure the message is friendly and the user's input is preserved.
 */
export function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: enquiryDefaultValues,
    mode: "onBlur",
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as { ok: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(
          data.message ??
            "Something went wrong sending your enquiry. Please try again.",
        );
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "We couldn't reach the server. Please check your connection and try again.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-card border border-champagne-deep bg-cream p-10 text-center shadow-soft"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-gold-deep">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <path
              d="M6 15l5 5 11-12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-display-sm">Your enquiry is on its way</h3>
        <p className="mx-auto mt-3 max-w-md text-charcoal-soft">
          Thank you — we&apos;ve received your details and will be in touch shortly to
          check availability for your date.
        </p>
        <div className="mt-7">
          <Button variant="secondary" onClick={() => setStatus("idle")}>
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-card border border-champagne-deep bg-cream p-6 shadow-soft sm:p-10"
    >
      {/* Honeypot: visually hidden, off the tab order, must stay empty. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company (leave this field empty)</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Bride & Groom Names"
          name="names"
          autoComplete="name"
          register={register}
          error={errors.names?.message}
          className="sm:col-span-2"
        />
        <Field
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          register={register}
          error={errors.email?.message}
        />
        <Field
          label="Mobile Number"
          name="mobile"
          type="tel"
          autoComplete="tel"
          register={register}
          error={errors.mobile?.message}
        />
        <Field
          label="Wedding / Event Date"
          name="eventDate"
          type="date"
          register={register}
          error={errors.eventDate?.message}
        />
        <Field
          label="Venue"
          name="venue"
          register={register}
          error={errors.venue?.message}
        />

        <SelectField
          label="Package Required"
          name="packageRequired"
          options={PACKAGE_OPTIONS}
          register={register}
          error={errors.packageRequired?.message}
          className="sm:col-span-2"
        />

        <Field
          label="Additional Information / Message"
          name="message"
          as="textarea"
          required={false}
          register={register}
          error={errors.message?.message}
          className="sm:col-span-2"
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-6 rounded-card border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errorMessage}{" "}
          You can also email us directly at{" "}
          <a className="underline" href={`mailto:${CONTACT.primaryEmail}`}>
            {CONTACT.primaryEmail}
          </a>
          .
        </p>
      )}

      <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send enquiry"}
        </Button>
        <p className="text-xs text-charcoal-soft">
          We&apos;ll only use your details to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}

/* ── Field primitives ─────────────────────────────────────────────────── */

type RegisterFn = ReturnType<typeof useForm<EnquiryFormValues>>["register"];

interface FieldProps {
  label: string;
  name: keyof EnquiryFormValues;
  register: RegisterFn;
  error?: string;
  type?: string;
  autoComplete?: string;
  as?: "input" | "textarea";
  required?: boolean;
  className?: string;
}

const controlClasses =
  "w-full rounded-card border bg-ivory px-4 py-3 text-charcoal placeholder:text-charcoal-soft/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold-ink";

function Field({
  label,
  name,
  register,
  error,
  type = "text",
  autoComplete,
  as = "input",
  required = true,
  className,
}: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-charcoal">
        {label}
        {required && <span className="text-gold-ink"> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea
          id={name}
          rows={4}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(controlClasses, error ? "border-red-400" : "border-champagne-deep")}
          {...register(name)}
        />
      ) : (
        <input
          id={name}
          type={type}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(controlClasses, error ? "border-red-400" : "border-champagne-deep")}
          {...register(name)}
        />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  register,
  error,
  className,
}: {
  label: string;
  name: keyof EnquiryFormValues;
  options: readonly string[];
  register: RegisterFn;
  error?: string;
  className?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-charcoal">
        {label}
        <span className="text-gold-ink"> *</span>
      </label>
      <select
        id={name}
        defaultValue=""
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={cn(controlClasses, error ? "border-red-400" : "border-champagne-deep")}
        {...register(name)}
      >
        <option value="" disabled>
          Please choose…
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
