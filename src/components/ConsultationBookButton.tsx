"use client";

import { Calendar, ExternalLink } from "lucide-react";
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
  externalIcon?: boolean;
  onPress?: () => void;
};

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

export function ConsultationBookButton({
  label,
  schedulingUrl,
  fallbackHref = inquiryFormHref,
  variant = "primary",
  size = "md",
  className,
  icon = false,
  externalIcon = false,
  onPress,
}: ConsultationBookButtonProps) {
  const classes = cn(
    variant === "outline" && "border border-accent bg-transparent text-accent hover:bg-accent hover:text-white",
    className,
  );
  const calendar = icon ? <Calendar size={16} strokeWidth={1.5} /> : undefined;

  if (!schedulingUrl) {
    return (
      <PrimaryButton
        href={fallbackHref}
        size={size}
        className={classes}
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

  return (
    <PrimaryButton
      href={schedulingUrl}
      external
      size={size}
      className={classes}
      icon={calendar}
      onClick={() => onPress?.()}
    >
      {label}
      {externalIcon ? <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" /> : null}
      <span className="sr-only"> (opens in a new tab)</span>
    </PrimaryButton>
  );
}
