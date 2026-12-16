import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const containerClass = "mx-auto w-full max-w-[1120px] px-6 md:px-8";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(containerClass, className)}>{children}</div>;
}
