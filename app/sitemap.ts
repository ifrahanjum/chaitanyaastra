import type { MetadataRoute } from 'next';

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://chaitanyaastra.vercel.app';
const siteUrl = rawSiteUrl.replace(/\/+$/, '');

const routes = [
  { path: '', priority: 1.0 },
  { path: '/work', priority: 0.9 },
  { path: '/wings', priority: 0.85 },
  { path: '/rpl', priority: 0.8 },
  { path: '/dart', priority: 0.8 },
  { path: '/sat', priority: 0.8 },
  { path: '/gallery', priority: 0.7 },
  { path: '/team', priority: 0.7 },
  { path: '/sponsors', priority: 0.8 },
  { path: '/contact', priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'monthly',
    priority,
  }));
}
