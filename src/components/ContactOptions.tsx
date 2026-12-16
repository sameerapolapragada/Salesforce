import { Calendar, Mail } from "lucide-react";
import type { ReactNode, SVGProps } from "react";
import { contactOptions, reachOutReasons } from "@/data/contact";
import {
  getBookingContactLink,
  getEmailContactLink,
  getLinkedInContactLink,
  type ContactLink,
} from "@/lib/contact-links";

type LineIcon = (props: {
  className?: string;
  size?: number;
  strokeWidth?: number;
  "aria-hidden"?: SVGProps<SVGSVGElement>["aria-hidden"];
}) => ReactNode;

function LinkedInIcon({
  className,
  size = 20,
  strokeWidth = 1.5,
  "aria-hidden": ariaHidden = true,
}: {
  className?: string;
  size?: number;
  strokeWidth?: number;
  "aria-hidden"?: SVGProps<SVGSVGElement>["aria-hidden"];
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const icons = {
  calendar: Calendar,
  mail: Mail,
  linkedin: LinkedInIcon,
} satisfies Record<(typeof contactOptions)[number]["icon"], LineIcon>;

function linkFor(id: (typeof contactOptions)[number]["id"]): ContactLink | null {
  if (id === "booking") return getBookingContactLink();
  if (id === "email") return getEmailContactLink();
  return getLinkedInContactLink();
}

export function ContactOptions() {
  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">
        {contactOptions.map((option) => {
          const Icon = icons[option.icon];
          const link = linkFor(option.id);

          return (
            <li key={option.id} className="flex gap-4 py-6">
              <Icon
                className="mt-1 shrink-0 text-accent"
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <h2 className="font-serif text-2xl text-ink">{option.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{option.description}</p>
                {link ? (
                  <a
                    href={link.href}
                    className="mt-3 inline-flex text-sm text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                  </a>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-muted">{option.unavailable}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-12">
        <h2 className="font-serif text-2xl text-ink">Why Reach Out</h2>
        <ul className="mt-5 space-y-3">
          {reachOutReasons.map((reason) => (
            <li key={reason} className="flex gap-3 text-sm leading-relaxed text-ink">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {reason}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
