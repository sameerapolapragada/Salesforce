import { z } from "zod";
import { inquiryOptions } from "@/data/services";
import { attributionSchema } from "@/lib/security/validation";

const serviceIds = new Set<string>(inquiryOptions.map((option) => option.id));

export const contactFormSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name.").max(80, "Full name is too long."),
    email: z
      .string()
      .trim()
      .min(1, "Enter a valid email address.")
      .max(120, "Email address is too long.")
      .pipe(z.email("Enter a valid email address.")),
    company: z.string().trim().max(120, "Company name is too long."),
    service: z
      .string()
      .trim()
      .min(1, "Choose a service of interest.")
      .refine((value) => serviceIds.has(value), "Choose a service of interest."),
    budget: z.string().trim().max(80, "Estimated budget is too long.").optional().or(z.literal("")),
    message: z
      .string()
      .trim()
      .min(10, "Enter your project requirements.")
      .max(4000, "Message is too long."),
    newsletter: z.boolean().optional().default(false),
    fax: z.string().optional(),
  })
  .and(attributionSchema);

export const contactRequestSchema = contactFormSchema.and(
  z.object({
    idempotencyKey: z.uuid(),
  }),
);

export type ContactFormValues = z.input<typeof contactFormSchema>;

export type ContactField = "name" | "email" | "company" | "service" | "budget" | "message";

export type ContactApiFailure = {
  ok: false;
  code: "validation" | "rejected" | "rate_limited" | "not_configured";
  error: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};

export type ContactApiResult = { ok: true; newsletterNotice: boolean } | ContactApiFailure;
