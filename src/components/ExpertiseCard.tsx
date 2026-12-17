import {
  BookOpen,
  Calculator,
  Headset,
  Layers,
  LifeBuoy,
  LineChart,
  Mail,
  Megaphone,
  type LucideIcon,
} from "lucide-react";
import type { ExpertiseArea, ExpertiseIcon } from "@/types/content";

const icons: Record<ExpertiseIcon, LucideIcon> = {
  layers: Layers,
  lifebuoy: LifeBuoy,
  headset: Headset,
  chart: LineChart,
  book: BookOpen,
  megaphone: Megaphone,
  mail: Mail,
  calculator: Calculator,
};

export function ExpertiseCard({ area }: { area: ExpertiseArea }) {
  const Icon = icons[area.icon];

  if (!area.description) {
    return (
      <article className="flex h-full items-center gap-4 border border-line bg-card px-5 py-4">
        <Icon className="shrink-0 text-accent" size={22} strokeWidth={1.5} aria-hidden="true" />
        <span aria-hidden="true" className="h-8 w-px shrink-0 bg-line" />
        <h3 className="min-w-0 font-serif text-lg leading-snug text-ink">{area.title}</h3>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col border border-line bg-card p-7 shadow-[0_1px_2px_rgba(23,26,35,0.04)] md:p-8">
      <Icon className="text-accent" size={22} strokeWidth={1.5} aria-hidden="true" />
      <h3 className="mt-6 font-serif text-2xl text-ink">{area.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{area.description}</p>
    </article>
  );
}
