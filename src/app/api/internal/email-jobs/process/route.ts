import { processEmailJobs } from "@/lib/email/jobs";
import { secretsMatch } from "@/lib/security/tokens";

export async function POST(request: Request) {
  const secret = process.env.EMAIL_JOB_SECRET?.trim() ?? "";
  const header = request.headers.get("authorization") ?? "";
  const presented = header.startsWith("Bearer ") ? header.slice("Bearer ".length) : "";
  if (!secret || !presented || !secretsMatch(presented, secret)) {
    return new Response(null, { status: 401 });
  }

  const result = await processEmailJobs(20);
  return Response.json({ ok: true, processed: result.processed, configured: result.configured });
}
