// RSS feed of every guide, newest first, for feed readers and blog directories (Feedspot, Feedly).
// The old WordPress /feed path stays 410 (see proxy.ts); this feed lives at /rss.xml.
import { myArticles } from "@/content/blogs/allBlogs";
import { BLOG_DESCRIPTIONS, BLOG_TITLES, HINDI_SLUGS } from "@/content/blogs/blogMeta";
import { BLOG_DATES, BLOG_PUBLISHED } from "@/content/pageDates";

export const dynamic = "force-static";

const SITE = "https://www.techtonis.com";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const rfc822 = (d: string | undefined) => new Date(`${d ?? "2026-11-01"}T06:00:00.000Z`).toUTCString();

export function GET() {
  const posts = Object.keys(myArticles)
    .filter((slug) => BLOG_TITLES[slug])
    .map((slug) => ({ slug, date: BLOG_PUBLISHED[slug] ?? BLOG_DATES[slug] ?? "2026-11-01" }))
    .sort((a, b) => b.date.localeCompare(a.date));

  const latest = posts.reduce((max, p) => (p.date > max ? p.date : max), "2026-11-01");

  const items = posts
    .map(({ slug, date }) => {
      const url = `${SITE}/blog/${slug}`;
      const desc = BLOG_DESCRIPTIONS[slug];
      return [
        "    <item>",
        `      <title>${esc(BLOG_TITLES[slug])}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(date)}</pubDate>`,
        HINDI_SLUGS.has(slug) ? "      <category>Hindi</category>" : "      <category>English</category>",
        desc ? `      <description>${esc(desc)}</description>` : "",
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Techtonis: Teen Patti and Rummy Guides</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Teen Patti and Rummy rules, hand rankings, odds and app guides in English and Hindi.</description>
    <language>en-IN</language>
    <lastBuildDate>${rfc822(latest)}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
