import { ImageResponse } from "next/og";
import { myArticles } from "@/content/blogs/allBlogs";
import { BLOG_CLUSTERS, HINDI_SLUGS, blogTitle } from "@/content/blogs/blogMeta";

// One social preview image per guide (1200x630), generated at build time from the page title.
export const alt = "Teen Patti Master guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return Object.keys(myArticles).map((slug) => ({ slug }));
}

// The bundled image font covers Latin text only, so Hindi titles keep their English words.
function latinOnly(text: string) {
  return text
    .replace(/[^\x20-\x7E₹]/g, "")
    .replace(/\(\s*\)/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/[\s:–-]+$/g, "")
    .trim();
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Only real guides get an image, so visitors cannot create images from text in the URL.
  if (!Object.hasOwn(myArticles, slug)) return new Response("Not found", { status: 404 });
  const isHindi = HINDI_SLUGS.has(slug);
  const title = latinOnly(blogTitle(slug)) || "Teen Patti Master Guide";
  const cluster = BLOG_CLUSTERS.find((c) => c.slugs.includes(slug))?.name ?? "Teen Patti Master Guides";
  const kicker = isHindi ? "Hindi guide" : latinOnly(cluster);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #020617 0%, #0f172a 55%, #1e1b4b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#0f172a",
              background: "#fbbf24",
              padding: "8px 20px",
              borderRadius: 999,
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            {kicker}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: title.length > 48 ? 64 : 76, fontWeight: 800, lineHeight: 1.1, maxWidth: 1050 }}>
          {title}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div style={{ display: "flex", color: "#fbbf24", fontWeight: 700 }}>Techtonis</div>
          <div style={{ display: "flex", color: "#94a3b8" }}>techtonis.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
