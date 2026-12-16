import type { Certification } from "@/types/content";

/**
 * Home page certifications.
 * These names are the credentials to display. Badge artwork must be an
 * official image supplied by the site owner.
 *
 * Until that file exists, leave `placeholder: true` and omit `image`.
 * The page then shows a labeled placeholder. Do not draw an official
 * Salesforce badge, and do not add a credential verification URL.
 *
 * When a real badge file is added under public/images, set placeholder
 * to false and point `image.src` at that local file.
 */

export const certifications: Certification[] = [
  {
    id: "administrator",
    name: "Salesforce Certified Administrator",
    placeholder: true,
  },
  {
    id: "platform-developer-i",
    name: "Salesforce Certified Platform Developer I",
    placeholder: true,
  },
];
