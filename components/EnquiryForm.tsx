"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";
import { enquiryServices, enquiryObjectives } from "@/content/site";
import { enquirySchema } from "@/lib/enquiry-schema";
import { track } from "@/lib/analytics";

type FormState = {
  fullName: string;
  company: string;
  designation: string;
  email: string;
  phone: string;
  service: string;
  objective: string;
  budget: string;
  location: string;
  message: string;
  consent: boolean;
};

const initialState: FormState = {
  fullName: "",
  company: "",
  designation: "",
  email: "",
  phone: "",
  service: "",
  objective: "",
  budget: "",
  location: "",
  message: "",
  consent: false,
};

type Errors = Partial<Record<keyof FormState | "form", string>>;

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [values, setValues] = useState<FormState>({
    ...initialState,
    service: enquiryServices.includes(defaultService) ? defaultService : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [reference, setReference] = useState("");
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(Date.now());
  const startedTracked = useRef(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
  };

  const onFirstInteraction = () => {
    if (startedTracked.current) return;
    startedTracked.current = true;
    track("enquiry_form_start", { form: "contact" });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage("");

    const form = event.currentTarget;
    const honeypot =
      (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    const parsed = enquirySchema.safeParse({
      ...values,
      website: honeypot,
      startedAt: startedAt.current,
    });

    if (!parsed.success) {
      const nextErrors: Errors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FormState;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      });
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey) {
        document.getElementById(firstKey)?.focus();
      }
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: honeypot,
          startedAt: startedAt.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerMessage(
          data.message ||
            "We could not record your enquiry. Please try again, or email us directly.",
        );
        return;
      }

      setReference(data.id || "");
      setStatus("success");
      track("enquiry_form_submit", {
        form: "contact",
        service: values.service,
        objective: values.objective,
      });
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error stopped the enquiry from sending. Please try again.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        className="border border-ink/10 bg-white p-8 md:p-10"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow text-navy">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-display text-[1.6rem] font-medium leading-tight tracking-[-0.02em] text-navy">
          Thank you — your enquiry is with us.
        </h3>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/60">
          We have recorded your brief and the team will review it. Please quote the
          reference below if you follow up.
        </p>
        {reference ? (
          <p className="mt-5 inline-flex items-center gap-2 border border-ink/15 bg-mist px-4 py-2.5 font-display text-[0.78rem] uppercase tracking-[0.16em] text-navy">
            Reference: {reference}
          </p>
        ) : null}
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/insights" className="btn-outline-dark">
            Read our insights
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setValues(initialState);
              setErrors({});
              setReference("");
              setStatus("idle");
              startedAt.current = Date.now();
              startedTracked.current = false;
            }}
            className="btn-dark"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-ink/10 bg-white p-6 md:p-9"
      onFocus={onFirstInteraction}
    >
      {Object.keys(errors).length > 0 && !errors.form ? (
        <div
          className="mb-6 border-l-2 border-red-500 bg-red-50 px-4 py-3 text-[0.82rem] text-red-700"
          role="alert"
        >
          Please check the highlighted fields below.
        </div>
      ) : null}

      {status === "error" ? (
        <div
          className="mb-6 border-l-2 border-red-500 bg-red-50 px-4 py-3 text-[0.82rem] text-red-700"
          role="alert"
        >
          {serverMessage}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          id="fullName"
          required
          error={errors.fullName}
        >
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            className="field"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
        </Field>

        <Field label="Company name" id="company" required error={errors.company}>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            className="field"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
          />
        </Field>

        <Field label="Designation" id="designation" error={errors.designation}>
          <input
            id="designation"
            name="designation"
            autoComplete="organization-title"
            className="field"
            value={values.designation}
            onChange={(event) => update("designation", event.target.value)}
          />
        </Field>

        <Field label="Business email" id="email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className="field"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>

        <Field label="Mobile number" id="phone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="field"
            placeholder="Include country code"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
        </Field>

        <Field
          label="Service interest"
          id="service"
          required
          error={errors.service}
        >
          <select
            id="service"
            name="service"
            className="select-field"
            value={values.service}
            onChange={(event) => {
              update("service", event.target.value);
              track("service_interest_select", { service: event.target.value });
            }}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
          >
            <option value="">Select a service</option>
            {enquiryServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Campaign objective"
          id="objective"
          required
          error={errors.objective}
        >
          <select
            id="objective"
            name="objective"
            className="select-field"
            value={values.objective}
            onChange={(event) => update("objective", event.target.value)}
            aria-invalid={Boolean(errors.objective)}
            aria-describedby={errors.objective ? "objective-error" : undefined}
          >
            <option value="">Select an objective</option>
            {enquiryObjectives.map((objective) => (
              <option key={objective} value={objective}>
                {objective}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Estimated budget (optional)"
          id="budget"
          error={errors.budget}
        >
          <input
            id="budget"
            name="budget"
            className="field"
            placeholder="A range or 'to be discussed'"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
          />
        </Field>

        <Field
          label="Campaign location (optional)"
          id="location"
          error={errors.location}
        >
          <input
            id="location"
            name="location"
            className="field"
            placeholder="City, region or market"
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Message" id="message" required error={errors.message}>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="field resize-y"
            placeholder="Tell us about the brand, the audience and what the campaign needs to achieve."
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
        </Field>
      </div>

      {/* Honeypot — hidden from users and assistive technology */}
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#F5B900]"
          />
          <span className="text-[0.8rem] leading-relaxed text-ink/60">
            I agree to Crossword Media storing these details in order to respond to
            my enquiry, as described in the{" "}
            <Link href="/privacy" className="underline decoration-brand-yellow decoration-2 underline-offset-2 hover:text-navy">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <span id="consent-error" className="field-error">
            {errors.consent}
          </span>
        ) : null}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              Sending
              <Loader2 className="h-4 w-4 animate-spin" />
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
        <p className="flex items-center gap-2 text-[0.72rem] text-ink/45">
          <ShieldCheck className="h-4 w-4 text-navy/40" />
          Your details are never published or sold.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  id,
  required,
  error,
  children,
}: {
  label: string;
  id: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? <span className="ml-1 text-brand-yellow">*</span> : null}
      </label>
      {children}
      {error ? (
        <span id={`${id}-error`} className="field-error" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
