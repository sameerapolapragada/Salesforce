export const contactOptions = [
  {
    id: "booking",
    title: "Book a Consultation",
    description: "Schedule a discovery call to discuss your Salesforce requirements.",
    icon: "calendar",
    unavailable: "The scheduling link will appear here once it is added to the site configuration.",
  },
  {
    id: "email",
    title: "Email Me",
    description: "Reach out directly with your business requirements.",
    icon: "mail",
    unavailable: "The email address will appear here once it is added to the site configuration.",
  },
  {
    id: "linkedin",
    title: "Connect on LinkedIn",
    description: "Let's connect and explore professional opportunities.",
    icon: "linkedin",
    unavailable: "The LinkedIn profile will appear here once it is added to the site configuration.",
  },
] as const;

export const reachOutReasons = [
  "Discuss your Salesforce goals",
  "Explore a tailored solution approach",
  "Understand service scope and pricing",
  "Explore project-based support",
] as const;

export const contactConfirmation =
  "Thank you for reaching out. Your message has been received, and I look forward to discussing your Salesforce requirements.";

export const privacyAcknowledgment =
  "The details you submit will be used only to respond to this inquiry.";
