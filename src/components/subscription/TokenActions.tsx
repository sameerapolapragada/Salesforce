"use client";

import { useState } from "react";
import { PrimaryButton } from "@/components/PrimaryButton";
import { CONFIRM_RESULT, SUBSCRIBE_RESULT } from "@/lib/newsletter";

export function ConfirmSubscription({ token }: { token: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "confirmed" | "invalid" | "expired" | "used" | "suppressed" | "error" | "rate_limited" | "unavailable">("idle");

  async function confirm() {
    setStatus("loading");
    const response = await fetch("/api/subscribe/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const payload = (await response.json().catch(() => null)) as { status?: string } | null;
    window.history.replaceState(null, "", "/subscribe/confirm");
    const next = payload?.status;
    if (next === "confirmed" || next === "invalid" || next === "expired" || next === "used" || next === "suppressed" || next === "rate_limited" || next === "unavailable") {
      setStatus(next);
      return;
    }
    setStatus("error");
  }

  if (status === "confirmed") return <p role="status">{CONFIRM_RESULT}</p>;
  if (status === "expired") return <p role="status">This confirmation link has expired. Request another message below.</p>;
  if (status === "used") return <p role="status">This confirmation link was already used.</p>;
  if (status === "suppressed") return <p role="status">This email address cannot receive the newsletter.</p>;
  if (status === "rate_limited") return <p role="alert">Please wait before trying again.</p>;
  if (status === "unavailable") return <p role="alert">Confirmation is not available right now.</p>;
  if (status === "invalid" || status === "error") return <p role="alert">This confirmation link is not valid.</p>;

  return (
    <PrimaryButton type="button" onClick={() => void confirm()} disabled={status === "loading"}>
      {status === "loading" ? "Confirming..." : "Confirm Subscription"}
    </PrimaryButton>
  );
}

export function ResendConfirmation() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <form
      className="mt-8 max-w-md space-y-3"
      onSubmit={async (event) => {
        event.preventDefault();
        const response = await fetch("/api/subscribe/resend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const payload = (await response.json().catch(() => null)) as { message?: string; error?: string } | null;
        setMessage(response.ok ? payload?.message ?? SUBSCRIBE_RESULT : payload?.error ?? "A new confirmation could not be sent.");
      }}
    >
      <label htmlFor="resend-email" className="block text-sm font-medium text-ink">
        Email address
      </label>
      <input
        id="resend-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="w-full border border-line bg-card px-3.5 py-3 text-sm"
      />
      <button type="submit" className="cursor-pointer text-sm font-medium text-ink underline decoration-line underline-offset-4">
        Send another confirmation
      </button>
      {message ? <p role="status" className="text-sm leading-relaxed text-ink">{message}</p> : null}
    </form>
  );
}

export function UnsubscribeAction({ token }: { token: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "invalid">("idle");

  async function unsubscribe() {
    setStatus("loading");
    const response = await fetch("/api/subscribe/unsubscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    window.history.replaceState(null, "", "/subscribe/unsubscribe");
    setStatus(response.ok ? "done" : "invalid");
  }

  if (status === "done") return <p role="status">You are unsubscribed and will not receive future newsletters.</p>;
  if (status === "invalid") return <p role="alert">This unsubscribe link is not valid.</p>;

  return (
    <PrimaryButton type="button" onClick={() => void unsubscribe()} disabled={status === "loading"}>
      {status === "loading" ? "Updating..." : "Confirm unsubscribe"}
    </PrimaryButton>
  );
}
