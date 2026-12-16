import { Calendar } from "lucide-react";
import { Container } from "@/components/Container";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SecondaryButton } from "@/components/SecondaryButton";
import { siteConfig } from "@/data/site";
import { isExternalUrl } from "@/lib/cn";

type CtaAction = {
  href: string;
  label: string;
  variant: "primary" | "secondary";
  external?: boolean;
  icon?: "calendar";
};

type ConsultationCTAProps = {
  title?: string;
  description?: string;
  actions?: CtaAction[];
  showPlaceholderNote?: boolean;
};

export function ConsultationCTA({
  title = "If the next change needs a careful owner, begin with a conversation.",
  description = siteConfig.availability,
  actions,
  showPlaceholderNote = true,
}: ConsultationCTAProps) {
  const buttons: CtaAction[] = actions ?? [
    {
      href: siteConfig.bookingUrl,
      label: siteConfig.bookingLabel,
      variant: "primary",
      external: isExternalUrl(siteConfig.bookingUrl),
      icon: "calendar",
    },
    {
      href: "/contact",
      label: "Write a note",
      variant: "secondary",
    },
  ];

  return (
    <section className="bg-canvas-muted" aria-labelledby="consultation-heading">
      <Container className="py-20 md:py-28">
        <div className="max-w-2xl">
          <h2
            id="consultation-heading"
            className="font-serif text-4xl leading-[1.12] text-ink md:text-5xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>
          ) : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {buttons.map((action) =>
              action.variant === "primary" ? (
                <PrimaryButton
                  key={action.label}
                  href={action.href}
                  external={action.external}
                  className="w-full sm:w-auto"
                  icon={
                    action.icon === "calendar" ? (
                      <Calendar size={16} strokeWidth={1.5} />
                    ) : undefined
                  }
                >
                  {action.label}
                </PrimaryButton>
              ) : (
                <SecondaryButton
                  key={action.label}
                  href={action.href}
                  external={action.external}
                  className="w-full sm:w-auto"
                >
                  {action.label}
                </SecondaryButton>
              ),
            )}
          </div>
          {showPlaceholderNote && siteConfig.placeholders.booking ? (
            <p className="mt-5 max-w-md text-xs leading-relaxed text-muted">
              The booking link is a placeholder. Set bookingUrl in the site configuration
              before publishing.
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
