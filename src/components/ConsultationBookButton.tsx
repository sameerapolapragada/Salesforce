"use client";

import { Calendar } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PrimaryButton } from "@/components/PrimaryButton";
import { inquiryFormHref } from "@/lib/consultation";
import { cn } from "@/lib/cn";

type ConsultationBookButtonProps = {
  label: string;
  schedulingUrl: string | null;
  fallbackHref?: string;
  variant?: "primary" | "outline";
  size?: "sm" | "md";
  className?: string;
  icon?: boolean;
  onPress?: () => void;
};

let calendlyLoader: Promise<void> | null = null;

function loadCalendly() {
  if (typeof window === "undefined") return Promise.reject(new Error("unavailable"));
  if (window.Calendly) return Promise.resolve();
  calendlyLoader ??= new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-calendly-widget]");
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("unavailable")), { once: true });
      return;
    }

    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.append(style);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.dataset.calendlyWidget = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("unavailable"));
    document.body.append(script);
  });
  return calendlyLoader;
}

function focusInquiryField(id: string) {
  const focusField = () => {
    if (document.querySelector("[role='dialog']")) return false;
    const field = document.getElementById(id)?.querySelector<HTMLElement>("input, select, textarea");
    field?.focus();
    return document.activeElement === field;
  };

  if (focusField()) return;
  const started = Date.now();
  const timer = window.setInterval(() => {
    if (focusField() || Date.now() - started > 1000) window.clearInterval(timer);
  }, 50);
}

function restoreFocusWhenClosed(target: HTMLElement | null) {
  let seen = false;
  const finish = () => {
    observer.disconnect();
    window.clearTimeout(giveUp);
    const fallback = document.querySelector<HTMLElement>("header button[aria-controls]");
    const next = target?.isConnected ? target : fallback;
    next?.focus();
  };
  const observer = new MutationObserver(() => {
    const open = Boolean(document.querySelector(".calendly-overlay"));
    if (open) seen = true;
    if (seen && !open) finish();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  const giveUp = window.setTimeout(() => {
    if (!document.querySelector(".calendly-overlay")) observer.disconnect();
  }, 4000);
}

export function ConsultationBookButton({
  label,
  schedulingUrl,
  fallbackHref = inquiryFormHref,
  variant = "primary",
  size = "md",
  className,
  icon = false,
  onPress,
}: ConsultationBookButtonProps) {
  const [opening, setOpening] = useState(false);
  const mounted = useRef(true);
  const calendar = icon ? <Calendar size={16} strokeWidth={1.5} /> : undefined;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  if (!schedulingUrl) {
    return (
      <PrimaryButton
        href={fallbackHref}
        size={size}
        className={cn(variant === "outline" && "border border-accent bg-transparent text-accent hover:bg-accent hover:text-white", className)}
        icon={calendar}
        onClick={() => {
          onPress?.();
          const [path, id] = fallbackHref.split("#");
          if (!id || (path && path !== window.location.pathname)) return;
          focusInquiryField(id);
        }}
      >
        {label}
      </PrimaryButton>
    );
  }

  async function openBooking(source: HTMLElement) {
    onPress?.();
    if (mounted.current) setOpening(true);
    try {
      await loadCalendly();
      window.Calendly?.initPopupWidget({ url: schedulingUrl as string });
      restoreFocusWhenClosed(source);
    } catch {
      window.location.assign(fallbackHref);
    } finally {
      if (mounted.current) setOpening(false);
    }
  }

  const classes = cn(
    variant === "outline" && "border border-accent bg-transparent text-accent hover:bg-accent hover:text-white",
    className,
  );

  return (
    <PrimaryButton
      type="button"
      size={size}
      className={classes}
      icon={calendar}
      disabled={opening}
      onClick={(event) => {
        void openBooking(event.currentTarget);
      }}
    >
      {label}
    </PrimaryButton>
  );
}

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}
