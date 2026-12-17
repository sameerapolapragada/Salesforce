import { Container } from "@/components/Container";
import { ConsultationBookButton } from "@/components/ConsultationBookButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SecondaryButton } from "@/components/SecondaryButton";
import { siteConfig } from "@/data/site";
import { getSchedulingUrl } from "@/lib/consultation";

type CtaAction = {
  href?: string;
  label: string;
  variant: "primary" | "secondary";
  external?: boolean;
  booking?: boolean;
};

type ConsultationCTAProps = {
  title?: string;
  description?: string;
  actions?: CtaAction[];
};

export function ConsultationCTA({
  title = "If the next change needs a careful owner, begin with a conversation.",
  description = siteConfig.availability,
  actions,
}: ConsultationCTAProps) {
  const buttons: CtaAction[] = actions ?? [
    {
      label: siteConfig.bookingLabel,
      variant: "primary",
      booking: true,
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
              action.booking ? (
                <ConsultationBookButton
                  key={action.label}
                  label={action.label}
                  schedulingUrl={getSchedulingUrl()}
                  icon
                  className="w-full sm:w-auto"
                />
              ) : action.variant === "primary" ? (
                <PrimaryButton
                  key={action.label}
                  href={action.href ?? "/contact"}
                  external={action.external}
                  className="w-full sm:w-auto"
                >
                  {action.label}
                </PrimaryButton>
              ) : (
                <SecondaryButton
                  key={action.label}
                  href={action.href ?? "/contact"}
                  external={action.external}
                  className="w-full sm:w-auto"
                >
                  {action.label}
                </SecondaryButton>
              ),
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
