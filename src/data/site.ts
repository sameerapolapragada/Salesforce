/**
 * Site configuration
 * ------------------
 * Personal contact details and consultation availability live in this file.
 *
 * PLACEHOLDERS — replace these before publishing:
 * - url: production domain (currently example.com)
 * - email: inbox for the contact form and footer
 * - linkedInUrl: public LinkedIn profile
 * - bookingUrl: calendar or scheduling link used by "Book a Consult"
 * - placeholders.booking: set to false once bookingUrl is a real link.
 *   While it is true, Home and About send "Book a Consult" to /contact,
 *   and the contact page shows the option without a live link.
 * - placeholders.email and placeholders.linkedIn: while true, the contact
 *   page shows those options without a live link.
 * - privacyUrl: path or URL of the privacy notice. Leave it empty until
 *   a notice exists. The contact form then shows the acknowledgment only.
 * - trailblazerUrl: optional Trailblazer certification profile.
 *   Leave it empty to hide the link. Do not guess a profile URL.
 * - profileImage.src: replace public/images/profile.webp
 *   with a real photograph and update the alt text.
 *   The current file is a neutral silhouette, not a portrait.
 *
 * The footer identifies the email and LinkedIn links as placeholders
 * while `placeholders` remains true.
 */

export const siteConfig = {
  name: "Sameera Polapragada",
  role: "Salesforce Consultant",
  url: "https://example.com",
  description:
    "Sameera Polapragada is a Salesforce consultant with more than 10 years of experience delivering implementation, automation, integration, and reporting for financial services, public sector, and enterprise organizations.",
  email: "hello@example.com",
  linkedInUrl: "https://www.linkedin.com/in/placeholder",
  linkedInLabel: "LinkedIn",
  bookingUrl: "https://example.com/book-consult",
  bookingLabel: "Book a Consult",
  trailblazerUrl: "",
  privacyUrl: "/privacy",
  availability:
    "Currently accepting a small number of consulting engagements.",
  profileImage: {
    src: "/images/profile.webp",
    alt: "Neutral silhouette placeholder for Sameera Polapragada's profile photograph",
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
    linkedIn: true,
    booking: true,
    profileImage: true,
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
