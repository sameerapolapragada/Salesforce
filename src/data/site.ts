/**
 * Site configuration
 * ------------------
 * Personal contact details and consultation availability live in this file.
 *
 * PLACEHOLDERS — replace these before publishing:
 * - url: production domain (currently example.com)
 * - email: inbox for the contact form and footer
 * - linkedInUrl: public LinkedIn profile. This is set.
 * - bookingUrl: calendar or scheduling link used by "Book a Consult"
 * - placeholders.booking: set to false once bookingUrl is a real Calendly link.
 *   CALENDLY_SCHEDULING_URL takes precedence. While neither is a Calendly
 *   URL, Book a Consult and Schedule a Call open the inquiry form.
 * - placeholders.email: while true, email actions stay hidden.
 *   Do not publish the placeholder address.
 * - placeholders.linkedIn: false once linkedInUrl is a real profile.
 * - privacyUrl: path or URL of the privacy notice. Leave it empty until
 *   a notice exists. The contact form then shows the acknowledgment only.
 * - trailblazerUrl: optional Trailblazer certification profile.
 *   Leave it empty to hide the link. Do not guess a profile URL.
 * - profileImage.src: public/images/sameera-profile.webp.
 *
 * The public pages do not explain how to replace these values.
 */

export const siteConfig = {
  name: "Sameera Polapragada",
  role: "Salesforce Consultant",
  url: "https://example.com",
  description:
    "Sameera Polapragada is a Salesforce consultant with more than 10 years of experience delivering implementation, automation, integration, and reporting for financial services, public sector, and enterprise organizations.",
  email: "hello@example.com",
  linkedInUrl: "https://www.linkedin.com/in/sameerap2/",
  linkedInLabel: "LinkedIn",
  bookingUrl: "https://example.com/book-consult",
  bookingLabel: "Book a Consult",
  trailblazerUrl: "",
  privacyUrl: "/privacy",
  availability:
    "Currently accepting a small number of consulting engagements.",
  profileImage: {
    src: "/images/sameera-profile.webp",
    alt: "Sameera Polapragada",
    width: 800,
    height: 800,
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Let's Connect",
    lede: "Have a Salesforce requirement, a project idea or a question about my services? I'd love to hear from you.",
  },
  placeholders: {
    domain: true,
    email: true,
    linkedIn: false,
    booking: true,
    profileImage: false,
  },
} as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services & Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavHref = (typeof navigation)[number]["href"];
