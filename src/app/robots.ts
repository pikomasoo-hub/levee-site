import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { listRows } from '@/lib/store';

export const revalidate = 300;

const SEARCH_AGENTS = ['OAI-SearchBot', 'ChatGPT-User', 'Googlebot', 'Bingbot', 'PerplexityBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User', 'Applebot', 'DuckAssistBot'];
const TRAINING_AGENTS = ['GPTBot', 'Google-Extended', 'CCBot', 'ClaudeBot', 'Applebot-Extended', 'Meta-ExternalAgent', 'Bytespider', 'anthropic-ai'];

export default async function robots(): Promise<MetadataRoute.Robots> {
  let allowSearch = true;
  let allowTraining = false;
  try {
    const rows = await listRows<Record<string, unknown>>('crawler_settings');
    const cfg = rows.find((r) => r.id === 'default');
    if (cfg && typeof cfg.allow_search_crawlers === 'boolean') allowSearch = cfg.allow_search_crawlers as boolean;
    if (cfg && typeof cfg.allow_training_crawlers === 'boolean') allowTraining = cfg.allow_training_crawlers as boolean;
  } catch {
    /* defaults */
  }
  const rules: MetadataRoute.Robots['rules'] = [
    {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/', '/downloads/'],
    },
    ...(allowSearch ? SEARCH_AGENTS.map((ua) => ({ userAgent: ua, allow: ['/'], disallow: ['/admin', '/api/'] })) : []),
    ...TRAINING_AGENTS.map((ua) => ({
      userAgent: ua,
      ...(allowTraining ? { allow: ['/'], disallow: ['/admin', '/api/'] } : { disallow: ['/'] }),
    })),
  ];
  return {
    rules,
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
