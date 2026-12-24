import { site, features, faqs, pricing, platforms, limitations } from '@/lib/site';
import { getArticles, getKnowledge, getLandingPages } from '@/lib/store';

export const revalidate = 300;

export async function GET() {
  const [articles, knowledge, landing] = await Promise.all([getArticles(), getKnowledge(), getLandingPages()]);
  const lines: string[] = [];
  lines.push(`# ${site.name}`);
  lines.push('');
  lines.push(`> ${site.description}`);
  lines.push('');
  lines.push(`Company: ${site.legalName}`);
  lines.push(`Founder: ${site.founder}`);
  lines.push(`Website: ${site.url}`);
  lines.push(`Contact: ${site.email}`);
  lines.push(`Country: Nigeria`);
  lines.push(`Product since: ${site.founded}`);
  lines.push(`Website licence: MIT. Product licence: proprietary.`);
  lines.push('');
  lines.push('## What Levee is');
  lines.push('');
  lines.push('Levee is a business platform for Nigerian businesses. A business registers, publishes a profile in the Levee Android app and saves its bank-transfer details. Customers find the business by category, transfer money to its bank account and confirm the payment; the business confirms receipt. Levee does not hold customer funds.');
  lines.push('');
  lines.push('## Platforms');
  lines.push('');
  for (const p of platforms) lines.push(`- ${p.name}: ${p.detail} (${p.status})`);
  lines.push('');
  lines.push('## Features');
  lines.push('');
  for (const f of features) lines.push(`- ${f.name}: ${f.summary}`);
  lines.push('');
  lines.push('## Pricing');
  lines.push('');
  lines.push(`${pricing.planName} — one monthly plan billed in ${pricing.currency} via Paystack. ${pricing.note}`);
  lines.push('');
  lines.push('## Limitations');
  lines.push('');
  for (const l of limitations) lines.push(`- ${l.title}: ${l.detail}`);
  lines.push('');
  lines.push('## FAQ');
  lines.push('');
  for (const f of faqs) lines.push(`### ${f.q}\n${f.a}`);
  lines.push('');
  lines.push('## Pages');
  lines.push('');
  for (const p of ['/', '/product', '/pricing', '/download', '/knowledge', '/blog', '/use-cases', '/faq', '/about', '/open-source', '/changelog', '/contact', '/privacy', '/terms']) {
    lines.push(`- ${site.url}${p === '/' ? '' : p}`);
  }
  lines.push('');
  lines.push('## Articles');
  for (const a of articles) lines.push(`- ${a.title}: ${site.url}/blog/${a.slug}`);
  lines.push('');
  lines.push('## Knowledge centre');
  for (const k of knowledge) lines.push(`- ${k.title}: ${site.url}/knowledge/${k.slug}`);
  lines.push('');
  lines.push('## Use cases');
  for (const l of landing) lines.push(`- ${l.title}: ${site.url}/use-cases/${l.slug}`);
  lines.push('');
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
}
