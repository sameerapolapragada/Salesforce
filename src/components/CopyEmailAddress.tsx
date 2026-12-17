"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyEmailAddress({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <div className="mt-5 flex items-center gap-2">
      <p className="text-sm font-medium text-ink">{email}</p>
      <button
        type="button"
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-accent"
        aria-label={copied ? "Email address copied" : "Copy email address"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
      </button>
      {copied ? (
        <p role="status" className="text-xs text-muted">
          Copied
        </p>
      ) : null}
    </div>
  );
}
