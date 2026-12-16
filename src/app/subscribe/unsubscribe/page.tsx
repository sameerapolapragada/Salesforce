import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { UnsubscribeAction } from "@/components/subscription/TokenActions";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  return (
    <Suspense fallback={<p className="px-6 py-20 text-sm text-muted">Loading unsubscribe.</p>}>
      <UnsubscribeBody searchParams={searchParams} />
    </Suspense>
  );
}

async function UnsubscribeBody({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  const token = params.token?.trim() ?? "";

  return (
    <section className="py-20 md:py-28">
      <Container>
        <h1 className="font-serif text-4xl text-ink">Unsubscribe</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
          You can leave Salesforce Insights without an account. Opening this page does not change your subscription.
        </p>
        <div className="mt-8">
          {token ? <UnsubscribeAction token={token} /> : <p>This unsubscribe link is not valid.</p>}
        </div>
      </Container>
    </section>
  );
}
