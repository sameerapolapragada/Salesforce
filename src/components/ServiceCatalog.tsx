"use client";

import { ChartNoAxesCombined, ChevronDown, Settings, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Fragment, useEffect, useState, type CSSProperties } from "react";
import { PrimaryButton } from "@/components/PrimaryButton";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";
import type { ServiceIcon } from "@/types/content";

const icons: Record<ServiceIcon, LucideIcon> = {
  chart: ChartNoAxesCombined,
  settings: Settings,
  workflow: Workflow,
  shield: ShieldCheck,
};

const rowOrder = [
  { card: 1, panel: 3 },
  { card: 2, panel: 3 },
  { card: 4, panel: 6 },
  { card: 5, panel: 6 },
];

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceCatalog() {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!openId) return;
    document.getElementById(`service-${openId}-panel`)?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }, [openId, reduce]);

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
      {services.map((service, index) => {
        const open = openId === service.id;
        const Icon = icons[service.icon];
        const titleId = `service-${service.id}-title`;
        const buttonId = `service-${service.id}-toggle`;
        const panelId = `service-${service.id}-panel`;
        const order = rowOrder[index];

        return (
          <Fragment key={service.id}>
            <article
              id={service.id}
              style={{ "--service-order": order.card } as CSSProperties}
              className={cn(
                "flex h-full scroll-mt-28 flex-col border bg-card p-7 shadow-[0_1px_2px_rgba(23,26,35,0.04)] md:order-[var(--service-order)] md:p-8",
                open ? "border-accent" : "border-line",
              )}
            >
              <Icon className="text-accent" size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3 id={titleId} className="mt-6 font-serif text-2xl text-ink">
                {service.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.summary}</p>
              <p className="mt-8 text-ink">
                <span className="font-serif text-3xl">{service.price}</span>
                <span className="ml-2 text-sm text-muted">starting price</span>
              </p>
              <button
                id={buttonId}
                type="button"
                className="mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-accent"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={`${open ? "Hide Details" : "Get Started"}: ${service.name}`}
                onClick={() => setOpenId((current) => (current === service.id ? null : service.id))}
              >
                {open ? "Hide Details" : "Get Started"}
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={cn("transition-transform duration-200", open && "rotate-180")}
                />
              </button>
            </article>

            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={panelId}
                  key={panelId}
                  role="region"
                  aria-labelledby={titleId}
                  style={{ "--panel-order": order.panel } as CSSProperties}
                  className="overflow-hidden md:order-[var(--panel-order)] md:col-span-2"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: reduce ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="border border-line bg-canvas-muted p-7 md:p-8">
                    <div className="grid gap-10 md:grid-cols-2">
                      <DetailList title="What's Included" items={service.included} />
                      <DetailList title="Deliverables" items={service.deliverables} />
                    </div>
                    {service.note ? (
                      <p className="mt-8 max-w-3xl border-t border-line pt-6 text-sm leading-relaxed text-muted">
                        {service.note}
                      </p>
                    ) : null}
                    <div className="mt-8">
                      <PrimaryButton href={`/contact?service=${service.id}`}>
                        Request This Service
                      </PrimaryButton>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </Fragment>
        );
      })}
    </div>
  );
}
