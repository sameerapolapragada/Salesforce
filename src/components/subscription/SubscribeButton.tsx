"use client";

import { Bell } from "lucide-react";
import { useSubscribe } from "@/components/subscription/SubscriptionProvider";
import { cn } from "@/lib/cn";

type SubscribeButtonProps = {
  sourcePage?: string;
  sourceArticleId?: string;
  label?: string;
  variant?: "nav" | "text" | "solid";
  className?: string;
  onPress?: () => void;
};

export function SubscribeButton({
  sourcePage,
  sourceArticleId,
  label = "Subscribe",
  variant = "text",
  className,
  onPress,
}: SubscribeButtonProps) {
  const { openSubscribe } = useSubscribe();

  return (
    <button
      type="button"
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 text-sm text-ink transition-colors duration-200 hover:text-accent",
        variant === "nav" && "text-[13px]",
        variant === "solid" && "bg-accent px-5 py-3 font-medium text-white hover:bg-accent-hover hover:text-white",
        className,
      )}
      onClick={() => {
        onPress?.();
        openSubscribe({ sourcePage, sourceArticleId });
      }}
    >
      {variant === "nav" ? <Bell size={16} strokeWidth={1.5} aria-hidden="true" /> : null}
      {label}
    </button>
  );
}
