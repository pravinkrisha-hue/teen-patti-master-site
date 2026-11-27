import { MetadataRoute } from 'next';
import { myArticles } from '@/content/blogs/allBlogs';
import { blogUpdated } from '@/content/blogs/blogMeta';
import { SITE_URL, TEAM } from './siteTeam';

// Each entry carries the date its content really changed, so search engines can trust lastmod.
// When you edit a page, update its date here (articles: BLOG_UPDATED in content/blogs/blogMeta.ts).
const PAGE_DATES = {
  home: '2026-11-28',
  hindiHome: '2026-11-28',
  blogHub: '2026-11-28',
  games: '2026-11-28',
  trust: '2026-11-28',
  authors: '2026-11-28',
};

const d = (iso: string) => new Date(`${iso}T00:00:00.000Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const gameSlugs = [
    'teen-patti-master',
    'teen-patti-gold',
    'rummy-circle',
    'junglee-rummy',
    'poker-stars-india',
    'winzo-games',
    'teen-patti-star',
    'yono-games',
    'teen-patti-old-version',
  ];

  const gameUrls: MetadataRoute.Sitemap = gameSlugs.map((slug) => ({
    url: `${SITE_URL}/games/${slug}`,
    lastModified: d(PAGE_DATES.games),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogUrls: MetadataRoute.Sitemap = Object.keys(myArticles).map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: d(blogUpdated(slug)),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const trustUrls: MetadataRoute.Sitemap = ['about', 'contact', 'responsible-gaming', 'privacy-policy'].map((path) => ({
    url: `${SITE_URL}/${path}`,
    lastModified: d(PAGE_DATES.trust),
    changeFrequency: 'yearly',
    priority: 0.4,
  }));

  const authorUrls: MetadataRoute.Sitemap = TEAM.map((m) => ({
    url: `${SITE_URL}/authors/${m.slug}`,
    lastModified: d(PAGE_DATES.authors),
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [
    { url: SITE_URL, lastModified: d(PAGE_DATES.home), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/hi`, lastModified: d(PAGE_DATES.hindiHome), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: d(PAGE_DATES.blogHub), changeFrequency: 'weekly', priority: 0.8 },
    ...gameUrls,
    ...blogUrls,
    ...authorUrls,
    ...trustUrls,
  ];
}
