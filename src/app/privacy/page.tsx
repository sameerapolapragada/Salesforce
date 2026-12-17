import { Container } from "@/components/Container";
import { siteConfig } from "@/data/site";
import { getEmailContactLink } from "@/lib/contact-links";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Draft privacy notice for the Salesforce consulting site and newsletter.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-danger">Draft — owner review required</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">Privacy Policy</h1>
        <div className="mt-8 max-w-2xl space-y-6 text-sm leading-relaxed text-ink md:text-base">
          <p>
            This draft explains how {siteConfig.name} expects to handle information submitted through this website. It is not a claim of GDPR, CCPA, or other regulatory compliance. Replace it with reviewed language before publishing.
          </p>
          <h2 className="font-serif text-2xl">Subscriptions</h2>
          <p>
            The newsletter form collects an optional first name, an email address, and a record that you agreed to receive Salesforce articles. Confirmation is required before a subscription becomes active. Unsubscribe links stop future newsletter eligibility.
          </p>
          <h2 className="font-serif text-2xl">Consulting inquiries</h2>
          <p>
            The contact form collects your name, email address, optional company, service interest, optional budget, and project description. An inquiry does not subscribe you to the newsletter unless you check the separate consent box.
          </p>
          <h2 className="font-serif text-2xl">Purpose</h2>
          <p>
            Inquiry details are used to respond to the request. Newsletter details are used to send confirmed article updates. Optional campaign parameters may be stored with the request so the site owner can see which page or article started the conversation.
          </p>
          <h2 className="font-serif text-2xl">Email preferences</h2>
          <p>
            You can unsubscribe from a link in a newsletter email or from the unsubscribe page. Transactional messages about a consulting inquiry are separate from the newsletter.
          </p>
          <h2 className="font-serif text-2xl">Storage and providers</h2>
          <p>
            Records are stored in Supabase PostgreSQL. Email delivery uses Resend. The privileged database key and email credentials stay on the server. Do not send passwords, Salesforce credentials, or confidential customer data through these forms.
          </p>
          <h2 className="font-serif text-2xl">Retention, access, and deletion</h2>
          <p>
            The site owner controls retention and deletion from the Supabase dashboard. Consent history is kept so an unsubscribed address is not silently added again. To ask for access or deletion, use the contact form{getEmailContactLink() ? " or the published email address" : ""}.
          </p>
          {getEmailContactLink() ? <p>Contact: {siteConfig.email}</p> : null}
        </div>
      </Container>
    </section>
  );
}
