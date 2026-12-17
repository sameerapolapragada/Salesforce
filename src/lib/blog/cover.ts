const LOCAL_COVER = /^\/images\/blog\/[a-z0-9-]+\.(?:svg|jpe?g|png|webp)$/;

export function publicCoverSrc(value: string | null | undefined) {
  if (!value) return null;
  if (value.startsWith("https://")) return value;
  if (LOCAL_COVER.test(value)) return value;
  return null;
}
