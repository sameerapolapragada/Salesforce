import {
  Database,
  Landmark,
  Layers,
  Megaphone,
  ShieldCheck,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Project, ProjectIcon } from "@/types/content";

const icons: Record<ProjectIcon, LucideIcon> = {
  shield: ShieldCheck,
  zap: Zap,
  database: Database,
  megaphone: Megaphone,
  landmark: Landmark,
  users: Users,
  layers: Layers,
};

type ProjectCardProps = {
  project: Project;
  number: string;
};

export function ProjectCard({ project, number }: ProjectCardProps) {
  const Icon = icons[project.icon];

  return (
    <article
      id={project.id}
      className="flex h-full scroll-mt-28 flex-col border border-line bg-card p-7 shadow-[0_1px_2px_rgba(23,26,35,0.04)] md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <Icon className="text-accent" size={22} strokeWidth={1.5} aria-hidden="true" />
        <p className="font-serif text-sm text-muted">{number}</p>
      </div>
      <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
        {project.category}
      </p>
      <h2 className="mt-3 font-serif text-2xl leading-snug text-ink">{project.title}</h2>
      <ul className="mt-5 space-y-2.5">
        {project.points.map((point) => (
          <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        {project.highlights && project.highlights.length > 0 ? (
          <ul className="mb-5 flex flex-wrap gap-x-6 gap-y-4 border-t border-line pt-5">
            {project.highlights.map((highlight) => (
              <li key={highlight.label} className="min-w-[5.5rem]">
                <p className="font-serif text-[1.75rem] leading-none text-ink">{highlight.value}</p>
                <p className="mt-2 max-w-[9rem] text-[11px] leading-snug tracking-wide text-muted">
                  {highlight.label}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-line bg-canvas px-2.5 py-1 text-[11px] leading-none text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
