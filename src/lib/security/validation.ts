import { z } from "zod";

const utm = z.string().trim().max(80).regex(/^[A-Za-z0-9._-]*$/).optional().or(z.literal(""));
const sourcePage = z
  .string()
  .trim()
  .max(120)
  .regex(/^\/[A-Za-z0-9/_-]*$/)
  .optional()
  .or(z.literal(""));

export const attributionSchema = z.object({
  utmSource: utm,
  utmMedium: utm,
  utmCampaign: utm,
  sourcePage: sourcePage,
  sourceArticleId: z.string().uuid().optional().or(z.literal("")),
});

export type Attribution = z.infer<typeof attributionSchema>;

export function blank(value: string | undefined) {
  return value?.trim() ?? "";
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function tooLarge(request: Request, limit = 20_000) {
  const declared = Number(request.headers.get("content-length") ?? 0);
  return Number.isFinite(declared) && declared > limit;
}
