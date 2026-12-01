import { BLOG_DATES } from "@/content/pageDates";

// "Updated" label shown at the top of a guide, e.g. "November 2026".
// Comes from content/pageDates.ts (the date the guide's file last changed in git),
// so it always matches the sitemap <lastmod> and the Article dateModified schema.
export function updatedMonth(slug: string): string {
  const d = BLOG_DATES[slug];
  if (!d) return "2026";
  return new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
}

// Full date for "Last reviewed" lines, e.g. "17 November 2026".
export function updatedDay(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
