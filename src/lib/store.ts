import { promises as fs } from 'node:fs';
import path from 'node:path';
import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Article, KnowledgeDoc, LandingPage } from './content';

/* ------------------------------------------------------------------ */
/* Admin session                                                        */
/* ------------------------------------------------------------------ */

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
}

function sign(value: string) {
  return createHmac('sha256', process.env.ADMIN_SESSION_SECRET || 'unset').update(value).digest('hex');
}

export function makeSessionToken() {
  const issued = Date.now().toString();
  return `${issued}.${sign(issued)}`;
}

export function verifySessionToken(token: string | undefined | null) {
  if (!token || !adminConfigured()) return false;
  const [issued, sig] = token.split('.');
  if (!issued || !sig) return false;
  const expected = sign(issued);
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  } catch {
    return false;
  }
  // 12 hour session
  return Date.now() - Number(issued) < 12 * 60 * 60 * 1000;
}

export async function isAdmin() {
  const jar = await cookies();
  return verifySessionToken(jar.get('levee_admin')?.value);
}

/* ------------------------------------------------------------------ */
/* Data store: Supabase REST when configured, local JSON file fallback  */
/* ------------------------------------------------------------------ */

export type CollectionName =
  | 'articles'
  | 'knowledge'
  | 'landing_pages'
  | 'competitors'
  | 'visibility_queries'
  | 'visibility_results'
  | 'social_content'
  | 'recommendations'
  | 'audits'
  | 'referral_events'
  | 'conversion_events'
  | 'integration_settings'
  | 'brand_profile'
  | 'crawler_settings';

export type Row = Record<string, unknown> & { id: string };

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export function usingSupabase() {
  return Boolean(SUPABASE_URL && SERVICE_KEY);
}

const LOCAL_FILE = path.join(process.cwd(), '.data', 'store.json');
const TMP_FILE = '/tmp/levee-site-store.json';

async function readLocal(): Promise<Record<string, Row[]>> {
  for (const file of [LOCAL_FILE, TMP_FILE]) {
    try {
      const raw = await fs.readFile(file, 'utf8');
      return JSON.parse(raw);
    } catch {
      /* try next */
    }
  }
  return {};
}

async function writeLocal(data: Record<string, Row[]>) {
  const payload = JSON.stringify(data, null, 2);
  try {
    await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await fs.writeFile(LOCAL_FILE, payload, 'utf8');
  } catch {
    // Read-only deployment filesystem (serverless): fall back to /tmp.
    await fs.writeFile(TMP_FILE, payload, 'utf8');
  }
}

function sbHeaders(prefer?: string) {
  return {
    apikey: SERVICE_KEY,
    Authorization: `Bearer ${SERVICE_KEY}`,
    'Content-Type': 'application/json',
    ...(prefer ? { Prefer: prefer } : {}),
  };
}

async function sb<T>(query: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, {
    ...init,
    headers: { ...sbHeaders(init?.headers && 'Prefer' in init.headers ? String((init.headers as Record<string, string>).Prefer) : undefined), ...(init?.headers as Record<string, string>) },
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase ${res.status}: ${text.slice(0, 200)}`);
  }
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export async function listRows<T = Row>(collection: CollectionName): Promise<T[]> {
  if (usingSupabase()) {
    return sb<T[]>(`${collection}?select=*&limit=1000`);
  }
  const data = await readLocal();
  return (data[collection] || []) as unknown as T[];
}

export async function getRow<T = Row>(collection: CollectionName, id: string): Promise<T | null> {
  if (usingSupabase()) {
    const rows = await sb<T[]>(`${collection}?select=*&id=eq.${encodeURIComponent(id)}&limit=1`);
    return rows?.[0] || null;
  }
  const data = await readLocal();
  return ((data[collection] || []).find((r) => r.id === id) as unknown as T) || null;
}

export async function insertRow<T extends Row>(collection: CollectionName, row: T): Promise<T> {
  if (usingSupabase()) {
    const rows = await sb<T[]>(collection, {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify(row),
    });
    return rows?.[0] || row;
  }
  const data = await readLocal();
  data[collection] = [...(data[collection] || []).filter((r) => r.id !== row.id), row];
  await writeLocal(data);
  return row;
}

export async function updateRow<T extends Row>(collection: CollectionName, id: string, patch: Partial<T>): Promise<T | null> {
  if (usingSupabase()) {
    const rows = await sb<T[]>(`${collection}?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify(patch),
    });
    return rows?.[0] || null;
  }
  const data = await readLocal();
  const list = data[collection] || [];
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch } as Row;
  data[collection] = list;
  await writeLocal(data);
  return list[idx] as unknown as T;
}

export async function deleteRow(collection: CollectionName, id: string) {
  if (usingSupabase()) {
    await sb<void>(`${collection}?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
    return;
  }
  const data = await readLocal();
  data[collection] = (data[collection] || []).filter((r) => r.id !== id);
  await writeLocal(data);
}

/* ------------------------------------------------------------------ */
/* Public content: seed + database (published only)                    */
/* ------------------------------------------------------------------ */

import { seedArticles, seedKnowledge, seedLandingPages } from './content';

const nowIso = () => new Date().toISOString();
const isLive = (r: { status?: string; publishedAt?: string }) =>
  r.status === 'published' && (!r.publishedAt || new Date(r.publishedAt).getTime() <= Date.now());

export async function getArticles(): Promise<Article[]> {
  let db: Article[] = [];
  try {
    db = (await listRows<Article>('articles')).filter(isLive);
  } catch {
    db = [];
  }
  const bySlug = new Map<string, Article>();
  for (const a of seedArticles) bySlug.set(a.slug, a);
  for (const a of db) bySlug.set(a.slug, { ...a, body: a.body || '', tags: a.tags || [] });
  return [...bySlug.values()].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getKnowledge(): Promise<KnowledgeDoc[]> {
  let db: KnowledgeDoc[] = [];
  try {
    db = (await listRows<KnowledgeDoc>('knowledge')).filter(isLive);
  } catch {
    db = [];
  }
  const bySlug = new Map<string, KnowledgeDoc>();
  for (const a of seedKnowledge) bySlug.set(a.slug, a);
  for (const a of db) bySlug.set(a.slug, { ...a, body: a.body || '', tags: a.tags || [] });
  return [...bySlug.values()].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getLandingPages(): Promise<LandingPage[]> {
  let db: LandingPage[] = [];
  try {
    db = (await listRows<LandingPage>('landing_pages')).filter((r) => r.status === 'published');
  } catch {
    db = [];
  }
  const bySlug = new Map<string, LandingPage>();
  for (const a of seedLandingPages) bySlug.set(a.slug, a);
  for (const a of db) bySlug.set(a.slug, { ...a, keywords: a.keywords || [] });
  return [...bySlug.values()];
}

/* ------------------------------------------------------------------ */
/* Admin content: database + seed (admin sees everything)              */
/* ------------------------------------------------------------------ */

async function merged(collection: 'articles' | 'knowledge' | 'landing_pages', seeds: Row[]): Promise<Row[]> {
  let db: Row[] = [];
  try {
    db = await listRows(collection);
  } catch {
    db = [];
  }
  const seen = new Map<string, Row>();
  for (const s of seeds) seen.set(s.id, { ...s, _source: 'seed' });
  for (const r of db) seen.set(r.id, { ...r, _source: 'db' });
  return [...seen.values()];
}

export async function adminArticles() {
  return merged('articles', seedArticles as unknown as Row[]);
}
export async function adminKnowledge() {
  return merged('knowledge', seedKnowledge as unknown as Row[]);
}
export async function adminLandingPages() {
  return merged('landing_pages', seedLandingPages as unknown as Row[]);
}

/* ------------------------------------------------------------------ */
/* Simple seeding helper for Supabase-free file flows                   */
/* ------------------------------------------------------------------ */

export async function readEvents(collection: 'referral_events' | 'conversion_events') {
  try {
    const rows = await listRows<Row>(collection);
    return rows.sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
  } catch {
    return [];
  }
}

export function newId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export { nowIso };

/* ------------------------------------------------------------------ */
/* HTML sanitizer for admin-authored rich text                         */
/* ------------------------------------------------------------------ */

const ALLOWED_TAGS = new Set([
  'p', 'br', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'em', 'b', 'i', 'a', 'code', 'pre',
  'blockquote', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img', 'hr', 'figure', 'figcaption',
]);

export function sanitizeHtml(html: string) {
  if (!html) return '';
  let out = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  out = out.replace(/<\/?([a-zA-Z0-9]+)([^>]*)>/g, (match, tag: string, attrs: string) => {
    const lower = tag.toLowerCase();
    if (!ALLOWED_TAGS.has(lower)) return '';
    const closing = match.startsWith('</');
    if (closing) return `</${lower}>`;
    let safeAttrs = '';
    const href = /href\s*=\s*"([^"]*)"/i.exec(attrs)?.[1];
    const src = /src\s*=\s*"([^"]*)"/i.exec(attrs)?.[1];
    const alt = /alt\s*=\s*"([^"]*)"/i.exec(attrs)?.[1];
    const title = /title\s*=\s*"([^"]*)"/i.exec(attrs)?.[1];
    if (lower === 'a' && href && /^(https?:|mailto:|\/|#)/i.test(href)) {
      safeAttrs += ` href="${href.replace(/"/g, '&quot;')}"`;
      if (/^https?:/i.test(href)) safeAttrs += ' rel="noopener noreferrer"';
    }
    if (lower === 'img' && src && /^(https?:|\/)/i.test(src)) {
      safeAttrs += ` src="${src.replace(/"/g, '&quot;')}" alt="${(alt || '').replace(/"/g, '&quot;')}" loading="lazy" decoding="async"`;
    }
    if (title && (lower === 'a' || lower === 'img')) safeAttrs += ` title="${title.replace(/"/g, '&quot;')}"`;
    if (lower === 'br' || lower === 'hr' || lower === 'img') return `<${lower}${safeAttrs} />`;
    return `<${lower}${safeAttrs}>`;
  });
  return out;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}
