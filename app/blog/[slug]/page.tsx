import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { myArticles } from "@/content/blogs/allBlogs";
import {
  BLOG_DESCRIPTIONS,
  BLOG_CLUSTERS,
  BLOG_IMAGES,
  BLOG_TRANSLATIONS,
  HINDI_SLUGS,
  NEEDS_ARTICLE_SCHEMA,
  blogTitle,
  blogUpdated,
  relatedSlugs,
} from "@/content/blogs/blogMeta";
import AuthorBox from "../../components/AuthorBox";
import Breadcrumbs from "../../components/Breadcrumbs";
import DownloadBar from "../../components/DownloadBar";
import { AUTHOR, REVIEWER, SITE_NAME, SITE_URL, personSchema, publisherRef } from "../../siteTeam";

const DEFAULT_IMAGE = "/teen-patti-master.webp";

function resolveSlug(raw: string) {
  return decodeURIComponent(raw).toLowerCase().trim();
}

// 1. SEO metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = resolveSlug((await params).slug);
  if (!myArticles[slug]) {
    return {
      title: `Article Not Found | ${SITE_NAME}`,
      description: "The requested guide or article could not be found.",
      robots: { index: false, follow: true },
    };
  }

  const pageTitle = blogTitle(slug);
  const fullTitle = `${pageTitle} | ${SITE_NAME}`.length <= 65 ? `${pageTitle} | ${SITE_NAME}` : pageTitle;
  const canonicalPath = `/blog/${slug}`;
  const description = BLOG_DESCRIPTIONS[slug] || `${pageTitle}: an independent guide by ${SITE_NAME}.`;
  const image = BLOG_IMAGES[slug] || DEFAULT_IMAGE;
  const hindi = HINDI_SLUGS.has(slug);
  const pair = BLOG_TRANSLATIONS[slug];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: canonicalPath,
      ...(pair
        ? { languages: { "en-IN": `/blog/${pair.en}`, "hi-IN": `/blog/${pair.hi}`, "x-default": `/blog/${pair.en}` } }
        : {}),
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: hindi ? "hi_IN" : "en_IN",
      title: fullTitle,
      description,
      images: [image],
      modifiedTime: blogUpdated(slug),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

// 2. Static params
export async function generateStaticParams() {
  return Object.keys(myArticles).map((slug) => ({ slug }));
}

// 3. Page
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = resolveSlug((await params).slug);
  const rawComponent = myArticles[slug];
  if (!rawComponent) notFound();

  const ArticleComponent =
    typeof rawComponent === "function"
      ? rawComponent
      : rawComponent?.default && typeof rawComponent.default === "function"
      ? rawComponent.default
      : null;
  if (!ArticleComponent) notFound();

  const cluster = BLOG_CLUSTERS.find((c) => c.slugs.includes(slug));
  const hindi = HINDI_SLUGS.has(slug);
  const updated = blogUpdated(slug);
  const url = `${SITE_URL}/blog/${slug}`;

  return (
    <div lang={hindi ? "hi-IN" : "en-IN"} className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <Breadcrumbs
          items={[
            { name: "Guides", href: "/blog" },
            { name: blogTitle(slug), href: `/blog/${slug}` },
          ]}
        />

        {/* The article: H1, then the answer, then the full guide */}
        <ArticleComponent />

        {/* The one affiliate link on this page, after the answer */}
        <DownloadBar />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              url,
              inLanguage: hindi ? "hi-IN" : "en-IN",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              primaryImageOfPage: `${SITE_URL}${BLOG_IMAGES[slug] || DEFAULT_IMAGE}`,
              author: personSchema(AUTHOR),
              reviewedBy: personSchema(REVIEWER),
              lastReviewed: updated,
              dateModified: updated,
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
                url,
                mainEntityOfPage: url,
                image: `${SITE_URL}${BLOG_IMAGES[slug] || DEFAULT_IMAGE}`,
                dateModified: updated,
                inLanguage: hindi ? "hi-IN" : "en-IN",
                author: personSchema(AUTHOR),
                publisher: publisherRef,
              }),
            }}
          />
        )}
        <AuthorBox reviewed={updated} />

        {/* Hub links: guides from the same topic cluster */}
        <nav aria-label="Related guides" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">More guides: {cluster?.name}</h2>
          <p className="text-sm text-slate-400">
            Start with the main{" "}
            <Link href="/" className="text-amber-400 font-semibold hover:underline">Teen Patti Master guide</Link>
            , then read:
          </p>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            {relatedSlugs(slug).map((s) => (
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
          {hindi && (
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
