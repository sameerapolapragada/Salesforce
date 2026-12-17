import { Suspense } from "react";
import { ContactForm, ContactFormWithService } from "@/components/ContactForm";
import { ContactOptions } from "@/components/ContactOptions";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";
import { getSchedulingUrl } from "@/lib/consultation";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Sameera Polapragada about a Salesforce requirement, a project idea, or a question about services.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow={siteConfig.contact.eyebrow}
          title={siteConfig.contact.title}
          description={siteConfig.contact.lede}
        />
        <div className="mt-14 grid items-start gap-14 lg:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <ContactOptions schedulingUrl={getSchedulingUrl()} />
          <Suspense fallback={<ContactForm />}>
            <ContactFormWithService />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
