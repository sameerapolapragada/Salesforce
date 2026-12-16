import "server-only";

import { createHmac } from "node:crypto";
import { createServiceClient } from "@/lib/supabase/server";

export function rateLimitKey(action: string, identifier: string) {
  const secret = process.env.RATE_LIMIT_SECRET?.trim();
  if (!secret) return null;
  return createHmac("sha256", secret).update(`${action}:${identifier}`).digest("hex");
}

export function requestIdentifier(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function allowRequest(action: string, identifier: string, limit: number, windowSeconds: number) {
  const key = rateLimitKey(action, identifier);
  const supabase = createServiceClient();
  if (!key || !supabase) return { allowed: false, configured: false };

  const { data, error } = await supabase.rpc("consume_rate_limit", {
    p_key_hash: key,
    p_action: action,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });

  if (error || data !== true) return { allowed: false, configured: true };
  return { allowed: true, configured: true };
}
