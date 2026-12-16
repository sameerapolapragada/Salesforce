import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { ConfirmSubscription, ResendConfirmation } from "@/components/subscription/TokenActions";

export const metadata: Metadata = {
  title: "Confirm subscription",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  return (
    <Suspense fallback={<p className="px-6 py-20 text-sm text-muted">Loading confirmation.</p>}>
      <ConfirmBody searchParams={searchParams} />
    </Suspense>
  );
}

async function ConfirmBody({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  const token = params.token?.trim() ?? "";

  return (
    <section className="py-20 md:py-28">
      <Container>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Salesforce Insights</p>
        <h1 className="mt-4 font-serif text-4xl text-ink">Confirm your subscription</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
          Confirmation happens only after you choose it. Opening this page does not change your subscription.
        </p>
        <div className="mt-8">
          {token ? <ConfirmSubscription token={token} /> : <p>This confirmation link is not valid.</p>}
        </div>
        <ResendConfirmation />
      </Container>
    </section>
  );
}
