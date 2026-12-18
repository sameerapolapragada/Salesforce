/**
 * Site configuration
 * ------------------
 * Personal contact details and consultation availability live in this file.
 *
 * PLACEHOLDERS — replace these before publishing:
 * - url: canonical non-www production origin. NEXT_PUBLIC_SITE_URL must match.
 *   npm run site:validate rejects a missing, invalid, www, or placeholder origin.
 *   A configured origin does not prove DNS, hosting, or a certificate.
 * - email: professional address shown in Email Me. This is set.
 * - linkedInUrl: public LinkedIn profile. This is set.
 * - bookingUrl: Google Calendar appointment page used by Book a Consult
 *   and Schedule a Call. NEXT_PUBLIC_GOOGLE_BOOKING_URL takes precedence.
 *   While neither is an https://calendar.app.google link, those buttons
 *   open the inquiry form.
 * - placeholders.email: false once email is a real address.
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
  url: "https://sameerapolapragada.com",
  description:
    "Sameera Polapragada is a Salesforce consultant with more than 10 years of experience delivering implementation, automation, integration, and reporting for financial services, public sector, and enterprise organizations.",
  email: "sameerapolapragada@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/sameerap2/",
  linkedInLabel: "LinkedIn",
  bookingUrl: "https://calendar.app.google/zdFy37eQV2Bnu88j6",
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
    email: false,
    linkedIn: false,
    booking: false,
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
