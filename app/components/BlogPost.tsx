import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { myArticles } from "@/content/blogs/allBlogs";
import { BLOG_DESCRIPTIONS, BLOG_CLUSTERS, HINDI_SLUGS, NEEDS_ARTICLE_SCHEMA, SHORT_ANSWERS, blogTitle, hreflangPair, relatedSlugs } from "@/content/blogs/blogMeta";
import AuthorBox from "@/app/components/AuthorBox";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import DownloadBar from "@/app/components/DownloadBar";
import { EXTRA_LINKS } from "@/content/blogs/extraLinks";
import { AUTHOR, REVIEWER, LAST_REVIEWED, SITE_NAME, SITE_URL, personSchema, publisherRef } from "@/app/siteTeam";
import { BLOG_DATES, BLOG_PUBLISHED } from "@/content/pageDates";
import { updatedDay } from "@/content/blogs/pageInfo";


// Guide page shared by the English route (app/(en)/blog/[slug]) and the Hindi routes (app/(hi)/blog/*).

// 1. SEO metadata
export function blogMetadata(rawSlug: string): Metadata {
  const slug = decodeURIComponent(rawSlug).toLowerCase().trim();
  const ArticleEntry = Object.hasOwn(myArticles, slug) ? myArticles[slug] : undefined;

  if (!ArticleEntry) {
    return {
      title: `Article Not Found | ${SITE_NAME}`,
      description: "The requested guide or article could not be found.",
      robots: { index: false, follow: true },
    };
  }

  const pageTitle = blogTitle(slug);
  const withBrand = `${pageTitle} | ${SITE_NAME}`;
  const fullTitle = withBrand.length > 60 ? pageTitle : withBrand;
  const canonicalPath = `/blog/${slug}`;
  // One generated image per guide, served by app/blog/[slug]/opengraph-image.tsx
  const images = [{ url: `${canonicalPath}/opengraph-image`, width: 1200, height: 630, type: "image/png", alt: "Teen Patti Master guide" }];
  const isHindi = HINDI_SLUGS.has(slug);
  const pair = hreflangPair(slug);

  // 1. Check custom unique description, 2. check property inside article, 3. clean fallback
  const uniqueDescription =
    BLOG_DESCRIPTIONS[slug] ||
    (typeof ArticleEntry === "object" && ArticleEntry !== null && "description" in ArticleEntry
      ? (ArticleEntry as { description?: string }).description
      : undefined) ||
    `Detailed guide and comprehensive strategies for ${pageTitle} on Teen Patti Master.`;

  return {
    title: fullTitle,
    description: uniqueDescription,
    alternates: {
      canonical: canonicalPath,
      ...(pair && {
        languages: {
          "en-IN": `/blog/${pair.en}`,
          "hi-IN": `/blog/${pair.hi}`,
          "x-default": `/blog/${pair.en}`,
        },
      }),
    },
    openGraph: {
      type: "article",
      locale: isHindi ? "hi_IN" : "en_IN",
      url: canonicalPath,
      siteName: SITE_NAME,
      title: fullTitle,
      description: uniqueDescription,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: uniqueDescription,
      images,
    },
  };
}

// 2. Page
export default function BlogPost({ slug: rawSlug }: { slug: string }) {
  const slug = decodeURIComponent(rawSlug).toLowerCase().trim();

  // URL pramane je-te article ni file select thashe
  const rawComponent = Object.hasOwn(myArticles, slug) ? myArticles[slug] : undefined;

  if (!rawComponent) {
    notFound();
  }

  // Component function chhe ke object wrapper (.default) te check kari ne extract karshe
  const ArticleComponent =
    typeof rawComponent === "function"
      ? rawComponent
      : rawComponent?.default && typeof rawComponent.default === "function"
      ? rawComponent.default
      : null;

  if (!ArticleComponent) {
    notFound();
  }

  const cluster = BLOG_CLUSTERS.find((c) => c.slugs.includes(slug));
  const published = BLOG_PUBLISHED[slug];
  const updated = BLOG_DATES[slug];

  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Breadcrumb: Teen Patti Master (home) › Guides › article */}
        <div className="space-y-2">
          <Breadcrumbs
            items={[
              { name: "Guides", href: "/blog" },
              { name: blogTitle(slug), href: `/blog/${slug}` },
            ]}
          />

          {/* Visible publish + update dates (same dates as the Article schema and sitemap) */}
          {(published || updated) && (
            <p className="text-sm text-slate-400">
              {published && (
                <>
                  Published <time dateTime={published}>{updatedDay(published)}</time>
                </>
              )}
              {published && updated && updated > published && <span aria-hidden="true"> · </span>}
              {updated && (!published || updated > published) && (
                <>
                  Updated <time dateTime={updated}>{updatedDay(updated)}</time>
                </>
              )}
            </p>
          )}
        </div>

        {/* The one download link on this page */}
        <DownloadBar hindi={HINDI_SLUGS.has(slug)} />

        {/* Tame banaveli alag-alag file no content ahi render thashe */}
        {/* Hindi articles: mark the article text itself as Hindi */}
        <div lang={HINDI_SLUGS.has(slug) ? "hi" : undefined}>
          {SHORT_ANSWERS[slug] && (
            <section aria-label="Short answer" className="mb-8 bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6">
              <p className="text-slate-200 leading-relaxed">
                <strong className="text-amber-300">Short answer: </strong>
                {SHORT_ANSWERS[slug]}
              </p>
            </section>
          )}
          <ArticleComponent />
        </div>

        {/* Author + tester review (E-E-A-T) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              url: `${SITE_URL}/blog/${slug}`,
              author: personSchema(AUTHOR),
              reviewedBy: personSchema(REVIEWER),
              lastReviewed: BLOG_DATES[slug] ?? LAST_REVIEWED,
            }),
          }}
        />
        {NEEDS_ARTICLE_SCHEMA.has(slug) && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: blogTitle(slug),
                description: BLOG_DESCRIPTIONS[slug],
                url: `${SITE_URL}/blog/${slug}`,
                mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
                image: `${SITE_URL}/teen-patti-master.webp`,
                ...(published && { datePublished: published }),
                dateModified: BLOG_DATES[slug] ?? LAST_REVIEWED,
                inLanguage: HINDI_SLUGS.has(slug) ? "hi-IN" : "en-IN",
                author: personSchema(AUTHOR),
                publisher: publisherRef,
              }),
            }}
          />
        )}
        <AuthorBox reviewed={BLOG_DATES[slug]} />

        {/* Hub links: back to the main Teen Patti Master page + guides from the same topic cluster */}
        <nav aria-label="Related guides" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">{cluster?.id === "card-games" ? "More game guides" : "More Teen Patti Master Guides"}: {cluster?.name}</h2>
          <p className="text-sm text-slate-400">
            Start with the main{" "}
            <Link href="/" className="text-amber-400 font-semibold hover:underline">Teen Patti Master APK download guide</Link>
            , then read:
          </p>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            {(EXTRA_LINKS[slug] ?? []).map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-amber-300 hover:text-amber-200 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
            {relatedSlugs(slug)
              .filter((s) => !(EXTRA_LINKS[slug] ?? []).some(([href]) => href === `/blog/${s}`))
              .map((s) => (
              <li key={s}>
                <Link href={`/blog/${s}`} className="text-amber-300 hover:text-amber-200 hover:underline">
                  {blogTitle(s)}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`/blog#${cluster?.id ?? ""}`} className="inline-block text-sm text-amber-400 font-semibold hover:underline">
            See all {cluster?.name} guides →
          </Link>
          {HINDI_SLUGS.has(slug) && (
            <p className="text-sm">
              <Link href="/hi" hrefLang="hi-IN" className="text-amber-400 font-semibold hover:underline">
                टीन पट्टी मास्टर की पूरी हिंदी गाइड →
              </Link>
            </p>
          )}
        </nav>

      </div>
    </div>
  );
}