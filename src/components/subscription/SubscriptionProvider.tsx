"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useForm } from "react-hook-form";
import { PrimaryButton } from "@/components/PrimaryButton";
import { CONSENT_TEXT, SUBSCRIBE_RESULT } from "@/lib/newsletter";
import { subscribeSchema } from "@/lib/subscription-schema";
import type { z } from "zod";

type SubscribeSource = {
  sourcePage?: string;
  sourceArticleId?: string;
};

type SubscribeContextValue = {
  openSubscribe: (source?: SubscribeSource) => void;
};

const SubscribeContext = createContext<SubscribeContextValue | null>(null);

export function useSubscribe() {
  const context = useContext(SubscribeContext);
  if (!context) throw new Error("Subscribe controls must be used inside the site layout.");
  return context;
}

type FormValues = z.input<typeof subscribeSchema>;

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState<SubscribeSource>({});
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  const form = useForm<FormValues>({
    resolver: zodResolver(subscribeSchema),
    defaultValues: {
      firstName: "",
      email: "",
      consent: false as unknown as true,
      website: "",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      sourcePage: "",
      sourceArticleId: "",
    },
  });

  function openSubscribe(next?: SubscribeSource) {
    const params = new URLSearchParams(window.location.search);
    const clean = (value: string | null) => (value ?? "").replace(/[^A-Za-z0-9._-]/g, "").slice(0, 80);
    setSource(next ?? {});
    form.reset({
      firstName: "",
      email: "",
      consent: false as unknown as true,
      website: "",
      utmSource: clean(params.get("utm_source")),
      utmMedium: clean(params.get("utm_medium")),
      utmCampaign: clean(params.get("utm_campaign")),
      sourcePage: next?.sourcePage || window.location.pathname,
      sourceArticleId: next?.sourceArticleId ?? "",
    });
    setMessage(null);
    setDone(false);
    previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(true);
  }

  function close() {
    setOpen(false);
    previouslyFocused.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const node = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = node
      ? Array.from(node.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([type='hidden'])"))
      : [];
    (focusable.find((item) => item.tagName === "INPUT") ?? focusable[0])?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  async function onSubmit(values: FormValues) {
    setMessage(null);
    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, consent: true, ...source, sourcePage: values.sourcePage || source.sourcePage }),
    });
    const payload = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; error?: string } | null;
    if (response.ok && payload?.ok) {
      setDone(true);
      setMessage(payload.message ?? SUBSCRIBE_RESULT);
      return;
    }
    setMessage(payload?.error ?? "This subscription could not be saved.");
  }

  return (
    <SubscribeContext.Provider value={{ openSubscribe }}>
      {children}
      {open ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/30 p-4 sm:items-center">
          <button type="button" className="absolute inset-0 cursor-pointer" aria-label="Close subscribe dialog" onClick={close} />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="relative z-10 w-full max-w-lg border border-line bg-card p-7 shadow-sm"
          >
            <button
              type="button"
              className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center text-ink"
              onClick={close}
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>
            <h2 id={titleId} className="font-serif text-3xl text-ink">
              Never miss an insight.
            </h2>
            <p id={descriptionId} className="mt-3 text-sm leading-relaxed text-muted">
              Get Salesforce tutorials, technical insights and practical resources delivered directly to your inbox.
            </p>
            {done ? (
              <p role="status" className="mt-6 text-sm leading-relaxed text-ink">
                {message}
              </p>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                {message ? (
                  <p role="alert" className="border border-line bg-canvas px-3 py-2 text-sm text-danger">
                    {message}
                  </p>
                ) : null}
                <div>
                  <label htmlFor="subscribe-first-name" className="text-sm font-medium text-ink">
                    First name <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input id="subscribe-first-name" className="mt-2 w-full border border-line bg-card px-3.5 py-3 text-sm" {...form.register("firstName")} />
                </div>
                <div>
                  <label htmlFor="subscribe-email" className="text-sm font-medium text-ink">
                    Email address <span className="font-normal text-muted">(required)</span>
                  </label>
                  <input
                    id="subscribe-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(form.formState.errors.email)}
                    className="mt-2 w-full border border-line bg-card px-3.5 py-3 text-sm"
                    {...form.register("email")}
                  />
                  {form.formState.errors.email?.message ? (
                    <p className="mt-2 text-sm text-danger">{form.formState.errors.email.message}</p>
                  ) : null}
                </div>
                <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                  <input type="checkbox" className="mt-1" {...form.register("consent")} />
                  <span>
                    {CONSENT_TEXT}{" "}
                    <Link href="/privacy" className="underline decoration-line underline-offset-4 hover:text-accent">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {form.formState.errors.consent ? (
                  <p className="text-sm text-danger">Consent is required to subscribe.</p>
                ) : null}
                <div className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="subscribe-website">Website</label>
                  <input id="subscribe-website" tabIndex={-1} autoComplete="off" {...form.register("website")} />
                </div>
                <PrimaryButton type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? "Subscribing..." : "Subscribe Now"}
                </PrimaryButton>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </SubscribeContext.Provider>
  );
}
