import { z } from "zod";
import { attributionSchema } from "@/lib/security/validation";

export const subscribeSchema = z
  .object({
    firstName: z.string().trim().max(80, "First name is too long.").optional().or(z.literal("")),
    email: z
      .string()
      .trim()
      .min(1, "Enter a valid email address.")
      .max(120, "Email address is too long.")
      .pipe(z.email("Enter a valid email address.")),
    consent: z.literal(true, { error: "Consent is required to subscribe." }),
    website: z.string().optional(),
  })
  .and(attributionSchema);

export const tokenSchema = z.object({
  token: z.string().trim().min(20).max(200),
});

export const resendConfirmationSchema = z.object({
  email: z.string().trim().min(1).max(120).pipe(z.email("Enter a valid email address.")),
  website: z.string().optional(),
});
