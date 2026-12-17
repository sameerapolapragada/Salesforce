"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { PrimaryButton } from "@/components/PrimaryButton";
import { contactConfirmation, privacyAcknowledgment } from "@/data/contact";
import { inquiryOptionLabel, inquiryOptions } from "@/data/services";
import { privacyNoticeHref } from "@/lib/contact-links";
import {
  contactFormSchema,
  type ContactApiResult,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { SUBSCRIBE_RESULT } from "@/lib/newsletter";
import { isExternalUrl } from "@/lib/cn";

const controlClass =
  "w-full border border-line bg-card px-3.5 py-3 text-sm text-ink transition-colors duration-200";

const fieldNames = ["name", "email", "company", "service", "budget", "message"] as const;

let inquiryKey = "";

function isInquiryId(value: string) {
  return inquiryOptions.some((option) => option.id === value);
}

let deliveryInFlight = false;

async function deliverInquiry(values: ContactFormValues) {
  if (deliveryInFlight) return null;
  deliveryInFlight = true;
  inquiryKey ||= crypto.randomUUID();

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, idempotencyKey: inquiryKey }),
    });
    const payload = (await response.json().catch(() => null)) as ContactApiResult | null;
    if (response.ok && payload?.ok === true) inquiryKey = "";
    return { response, payload };
  } finally {
    deliveryInFlight = false;
  }
}

export function ContactFormWithService() {
  const params = useSearchParams();
  const requested = params.get("service") ?? "";
  const initialService = isInquiryId(requested) ? requested : "";

  return <ContactForm key={initialService || "general"} initialService={initialService} />;
}

export function ContactForm({ initialService = "" }: { initialService?: string }) {
  const [formError, setFormError] = useState<string | null>(null);
  const [canRetry, setCanRetry] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [newsletterNotice, setNewsletterNotice] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorSummaryId = useId();
  const privacyHref = privacyNoticeHref();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: initialService,
      budget: "",
      message: "",
      newsletter: false,
      fax: "",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      sourcePage: "/contact",
      sourceArticleId: "",
    },
  });

  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    setValue,
    formState: { errors, isSubmitting, isSubmitted },
  } = form;

  useEffect(() => {
    if (succeeded) successRef.current?.focus();
  }, [succeeded]);

  useEffect(() => {
    if (window.location.hash === "#inquiry") setFocus("name");
  }, [setFocus]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const assign = (field: "utmSource" | "utmMedium" | "utmCampaign", key: string) => {
      const value = (params.get(key) ?? "").replace(/[^A-Za-z0-9._-]/g, "").slice(0, 80);
      if (value) setValue(field, value);
    };
    assign("utmSource", "utm_source");
    assign("utmMedium", "utm_medium");
    assign("utmCampaign", "utm_campaign");
    setValue("sourcePage", window.location.pathname);
  }, [setValue]);

  async function onSubmit(values: ContactFormValues) {
    setFormError(null);
    setCanRetry(false);

    try {
      const delivery = await deliverInquiry(values);
      if (!delivery) return;

      const { response, payload } = delivery;

      if (response.ok && payload?.ok === true) {
        setNewsletterNotice(payload.newsletterNotice);
        setSucceeded(true);
        return;
      }

      const failure = payload && payload.ok === false ? payload : null;
      if (failure?.fieldErrors) {
        let firstField: FieldPath<ContactFormValues> | null = null;
        for (const field of fieldNames) {
          const message = failure.fieldErrors[field];
          if (!message) continue;
          setError(field, { message });
          firstField ??= field;
        }
        if (firstField) setFocus(firstField);
      }

      setFormError(
        failure?.error ?? "The message could not be sent. Check your connection and try again.",
      );
      setCanRetry(failure?.code !== "validation");
    } catch {
      setFormError("The message could not be sent. Check your connection and try again.");
      setCanRetry(true);
    }
  }

  if (succeeded) {
    return (
      <div className="border border-line bg-card p-7 md:p-8">
        <h2
          ref={successRef}
          tabIndex={-1}
          className="font-serif text-3xl text-ink outline-none"
        >
          Message received
        </h2>
        <p role="status" className="mt-4 text-sm leading-relaxed text-ink">
          {contactConfirmation}
        </p>
        {newsletterNotice ? (
          <p className="mt-3 text-sm leading-relaxed text-ink">{SUBSCRIBE_RESULT}</p>
        ) : null}
      </div>
    );
  }

  const fieldErrorMessages = fieldNames
    .map((field) => errors[field]?.message)
    .filter((message): message is string => Boolean(message));

  return (
    <form
      id="inquiry"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-busy={isSubmitting}
      className="relative border border-line bg-card p-7 md:p-8"
    >
      <h2 className="font-serif text-3xl text-ink">Send Me a Message</h2>

      {isSubmitted && fieldErrorMessages.length > 0 ? (
        <div
          id={errorSummaryId}
          role="alert"
          className="mt-6 border border-line bg-canvas px-4 py-3 text-sm text-danger"
        >
          Check the highlighted fields and try again.
        </div>
      ) : null}

      {formError ? (
        <div role="alert" className="mt-6 border border-line bg-canvas px-4 py-3 text-sm text-danger">
          <p>{formError}</p>
          {canRetry ? (
            <button
              type="button"
              className="mt-3 cursor-pointer text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
              onClick={() => {
                void handleSubmit(onSubmit)();
              }}
            >
              Try again
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink">
            Full Name <span className="font-normal text-muted">(required)</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`mt-2 ${controlClass}`}
            {...register("name")}
          />
          {errors.name?.message ? (
            <p id="name-error" className="mt-2 text-sm text-danger">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink">
            Email Address <span className="font-normal text-muted">(required)</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`mt-2 ${controlClass}`}
            {...register("email")}
          />
          {errors.email?.message ? (
            <p id="email-error" className="mt-2 text-sm text-danger">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-ink">
            Company Name <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={`mt-2 ${controlClass}`}
            {...register("company")}
          />
          {errors.company?.message ? (
            <p id="company-error" className="mt-2 text-sm text-danger">
              {errors.company.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-ink">
            Service of Interest <span className="font-normal text-muted">(required)</span>
          </label>
          <div className="relative mt-2">
            <select
              id="service"
              aria-required="true"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
              className={`${controlClass} appearance-none pr-10`}
              {...register("service")}
            >
              <option value="">Select a service</option>
              {inquiryOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {inquiryOptionLabel(option)}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted"
            />
          </div>
          {errors.service?.message ? (
            <p id="service-error" className="mt-2 text-sm text-danger">
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-ink">
            Estimated Budget <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="budget"
            type="text"
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? "budget-error" : undefined}
            className={`mt-2 ${controlClass}`}
            {...register("budget")}
          />
          {errors.budget?.message ? (
            <p id="budget-error" className="mt-2 text-sm text-danger">
              {errors.budget.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-ink">
            Project Requirements / Message{" "}
            <span className="font-normal text-muted">(required)</span>
          </label>
          <textarea
            id="message"
            rows={6}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`mt-2 ${controlClass}`}
            {...register("message")}
          />
          {errors.message?.message ? (
            <p id="message-error" className="mt-2 text-sm text-danger">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
          <input type="checkbox" className="mt-1" {...register("newsletter")} />
          <span>I would also like to receive Salesforce articles and newsletter updates.</span>
        </label>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted">
        Do not submit passwords, credentials, or confidential Salesforce customer data.
      </p>

      <div className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="fax">Fax</label>
        <input id="fax" type="text" tabIndex={-1} autoComplete="off" {...register("fax")} />
      </div>
      <input type="hidden" {...register("utmSource")} />
      <input type="hidden" {...register("utmMedium")} />
      <input type="hidden" {...register("utmCampaign")} />
      <input type="hidden" {...register("sourcePage")} />
      <input type="hidden" {...register("sourceArticleId")} />

      <p className="mt-6 text-xs leading-relaxed text-muted">
        {privacyAcknowledgment}
        {privacyHref ? (
          <>
            {" "}
            <a
              href={privacyHref}
              className="text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
              {...(isExternalUrl(privacyHref)
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              Privacy notice
            </a>
          </>
        ) : null}
      </p>

      <div className="mt-8">
        <PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </PrimaryButton>
      </div>
    </form>
  );
}
