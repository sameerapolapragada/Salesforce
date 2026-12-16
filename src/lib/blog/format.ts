export function formatArticleDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function readingTimeLabel(minutes: number | null) {
  const count = minutes && minutes > 0 ? minutes : 1;
  return `${count} min read`;
}
