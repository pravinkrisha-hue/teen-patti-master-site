import { MetadataRoute } from 'next';
import { myArticles } from '@/content/blogs/allBlogs';
import { TEAM } from './siteTeam';
import { BLOG_DATES, PAGE_DATES } from '@/content/pageDates';

// lastModified comes from content/pageDates.ts (the date each page's source last changed in git).
// Regenerate it with `npm run dates` after editing content.
const day = (d: string | undefined) => new Date(`${d ?? '2026-11-01'}T00:00:00.000Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.techtonis.com';

  const gameSlugs = [
    'teen-patti-master',
    'teen-patti-gold',
    'rummy-circle',
    'junglee-rummy',
    'poker-stars-india',
    'winzo-games',
    'teen-patti-star',
    'yono-games',
  ];

  const gameUrls: MetadataRoute.Sitemap = gameSlugs.flatMap((s) => [s, `${s}-hindi`]).map((slug) => ({
    url: `${baseUrl}/games/${slug}`,
    lastModified: day(PAGE_DATES['/games']),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogUrls: MetadataRoute.Sitemap = Object.keys(myArticles).map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: day(BLOG_DATES[slug]),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const trustUrls: MetadataRoute.Sitemap = ['about', 'contact', 'responsible-gaming', 'privacy-policy', 'disclaimer', 'terms'].map((path) => ({
    url: `${baseUrl}/${path}`,
    lastModified: day(PAGE_DATES[`/${path}`]),
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  const toolUrls: MetadataRoute.Sitemap = ['teen-patti-calculator', 'teen-patti-calculator-hindi', 'hand-rankings-chart', 'hand-rankings-chart-hindi', 'teen-patti-variation-odds'].map((slug) => ({
    url: `${baseUrl}/tools/${slug}`,
    lastModified: day(PAGE_DATES['/tools']),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const authorUrls: MetadataRoute.Sitemap = TEAM.map((m) => ({
    url: `${baseUrl}/authors/${m.slug}`,
    lastModified: day('2026-11-28'),
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [
    {
      url: baseUrl,
      lastModified: day(PAGE_DATES['/']),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/hi`,
      lastModified: day(PAGE_DATES['/hi']),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: day(PAGE_DATES['/blog']),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...gameUrls,
    ...toolUrls,
    ...blogUrls,
    ...authorUrls,
    ...trustUrls,
  ];
}
