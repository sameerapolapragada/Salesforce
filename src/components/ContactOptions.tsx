import { Calendar, ExternalLink, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { ConsultationBookButton } from "@/components/ConsultationBookButton";
import { CopyEmailAddress } from "@/components/CopyEmailAddress";
import { ProfileImage } from "@/components/ProfileImage";
import { siteConfig } from "@/data/site";
import { getEmailContactLink, getLinkedInContactLink } from "@/lib/contact-links";

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
      {children}
    </span>
  );
}

const outlineClass =
  "border border-accent bg-transparent text-accent hover:bg-accent hover:text-white";

export function ContactOptions({ schedulingUrl }: { schedulingUrl: string | null }) {
  const email = getEmailContactLink();
  const linkedIn = getLinkedInContactLink();

  return (
    <div className="border-y border-line">
      <section className="py-10" aria-labelledby="book-consultation">
        <div className="flex gap-4">
          <IconTile>
            <Calendar size={20} strokeWidth={1.5} aria-hidden="true" />
          </IconTile>
          <div>
            <h2 id="book-consultation" className="font-serif text-2xl text-ink">
              Book a Consultation
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Let&apos;s discuss your Salesforce requirements, business challenges and potential solutions in a complimentary discovery call.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink">
              {["15 minutes", "Virtual meeting", "Complimentary"].map((detail) => (
                <li key={detail} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                  {detail}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ConsultationBookButton
                label="Schedule a Call"
                schedulingUrl={schedulingUrl}
                fallbackHref="#inquiry"
              />
            </div>
            <p className="mt-4 text-sm text-muted">No obligation. Just a conversation about your needs.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-10" aria-labelledby="email-me">
        <div className="flex gap-4">
          <IconTile>
            <Mail size={20} strokeWidth={1.5} aria-hidden="true" />
          </IconTile>
          <div>
            <h2 id="email-me" className="font-serif text-2xl text-ink">
              Email Me
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Prefer to share your requirements over email? Reach out for project inquiries, technical collaborations or professional opportunities.
            </p>
            {email ? (
              <>
                <CopyEmailAddress email={siteConfig.email} />
                <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Salesforce Consulting Inquiry")}`} className={`mt-5 inline-flex items-center px-5 py-3 text-sm font-medium transition-colors duration-200 ${outlineClass}`}>
                  Send an Email
                </a>
              </>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-10" aria-labelledby="connect-linkedin">
        <div className="flex gap-4">
          <IconTile>
            <LinkedInIcon />
          </IconTile>
          <div>
            <h2 id="connect-linkedin" className="font-serif text-2xl text-ink">
              Connect on LinkedIn
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Let&apos;s connect, share Salesforce insights and explore professional opportunities.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <ProfileImage
                decorative
                sizes="72px"
                className="h-[72px] w-[72px] shrink-0 rounded-full border border-line"
              />
              <div>
                <p className="text-sm font-medium text-ink">{siteConfig.name}</p>
                <p className="text-sm text-muted">Senior Salesforce Consultant</p>
              </div>
            </div>
            {linkedIn ? (
              <a
                href={linkedIn.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-5 inline-flex items-center gap-2 px-5 py-3 text-sm font-medium transition-colors duration-200 ${outlineClass}`}
              >
                View LinkedIn Profile
                <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
