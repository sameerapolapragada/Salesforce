import { createOgImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Sameera Polapragada, Salesforce Consultant";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return createOgImage();
}
