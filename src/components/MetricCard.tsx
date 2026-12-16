import { Calendar, Clock, ShieldCheck, Workflow, Zap, type LucideIcon } from "lucide-react";
import type { ImpactIcon, ImpactMetric } from "@/types/content";

const icons: Record<ImpactIcon, LucideIcon> = {
  calendar: Calendar,
  shield: ShieldCheck,
  zap: Zap,
  workflow: Workflow,
  clock: Clock,
};

export function MetricCard({ metric }: { metric: ImpactMetric }) {
  const Icon = icons[metric.icon];

  return (
    <div className="flex h-full flex-col">
      <Icon className="text-accent" size={20} strokeWidth={1.5} aria-hidden="true" />
      <p className="mt-5 font-serif text-4xl leading-none text-ink md:text-[2.6rem]">{metric.value}</p>
      <p className="mt-3 max-w-[11rem] text-sm leading-snug text-muted">{metric.label}</p>
    </div>
  );
}
