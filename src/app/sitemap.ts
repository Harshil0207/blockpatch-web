import type { MetadataRoute } from 'next';
import { GUIDES, SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-23');
  return [
    { url: SITE.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.url}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/support`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    ...GUIDES.map(guide => ({
      url: `${SITE.url}/${guide.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
