import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getArticles, getKnowledge, getLandingPages } from '@/lib/store';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, knowledge, landing] = await Promise.all([getArticles(), getKnowledge(), getLandingPages()]);
  const statics: { path: string; priority: number; freq: 'daily' | 'weekly' | 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, freq: 'weekly' },
    { path: '/product', priority: 0.9, freq: 'weekly' },
    { path: '/pricing', priority: 0.9, freq: 'monthly' },
    { path: '/download', priority: 0.9, freq: 'weekly' },
    { path: '/faq', priority: 0.8, freq: 'monthly' },
    { path: '/knowledge', priority: 0.8, freq: 'weekly' },
    { path: '/blog', priority: 0.8, freq: 'weekly' },
    { path: '/use-cases', priority: 0.7, freq: 'monthly' },
    { path: '/about', priority: 0.7, freq: 'monthly' },
    { path: '/open-source', priority: 0.7, freq: 'monthly' },
    { path: '/changelog', priority: 0.6, freq: 'weekly' },
    { path: '/contact', priority: 0.5, freq: 'yearly' },
    { path: '/privacy', priority: 0.3, freq: 'yearly' },
    { path: '/terms', priority: 0.3, freq: 'yearly' },
  ];
  return [
    ...statics.map((s) => ({
      url: `${site.url}${s.path}`,
      lastModified: new Date(),
      changeFrequency: s.freq,
      priority: s.priority,
    })),
    ...landing.map((l) => ({
      url: `${site.url}/use-cases/${l.slug}`,
      lastModified: new Date(l.updatedAt || l.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...articles.map((a) => ({
      url: `${site.url}/blog/${a.slug}`,
      lastModified: new Date(a.updatedAt || a.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: a.featured ? 0.8 : 0.6,
    })),
    ...knowledge.map((k) => ({
      url: `${site.url}/knowledge/${k.slug}`,
      lastModified: new Date(k.updatedAt || k.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
