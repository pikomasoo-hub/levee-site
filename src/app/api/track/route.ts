import { NextRequest, NextResponse } from 'next/server';
import { insertRow, newId } from '@/lib/store';

export const runtime = 'nodejs';

const AI_SOURCES = new Set(['chatgpt', 'perplexity', 'gemini', 'copilot', 'claude', 'grok']);
const SEARCH_SOURCES = new Set(['google', 'bing', 'duckduckgo', 'yahoo', 'yandex', 'ecosia', 'brave']);

function classify(source: string) {
  if (AI_SOURCES.has(source)) return 'ai';
  if (SEARCH_SOURCES.has(source)) return 'search';
  if (source === 'direct') return 'direct';
  return 'referral';
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const path = String(body.path || '/').slice(0, 200);
    const source = String(body.source || 'direct').slice(0, 60).toLowerCase();
    const event = String(body.event || 'page_view');

    // Never record private areas.
    if (path.startsWith('/admin') || path.startsWith('/api')) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    if (event === 'conversion') {
      const type = ['registration', 'subscription', 'activation'].includes(String(body.type)) ? String(body.type) : 'registration';
      const value = Number(body.value) > 0 ? Number(body.value) : 0;
      if (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NODE_ENV !== 'production') {
        await insertRow('conversion_events', {
          id: newId('cv'),
          type,
          path,
          source,
          channel: classify(source),
          plan: String(body.plan || ''),
          value,
          created_at: new Date().toISOString(),
        });
      }
      return NextResponse.json({ ok: true });
    }

    const row = {
      id: newId('rf'),
      path,
      source,
      channel: classify(source),
      referrer: String(body.referrer || '').slice(0, 300),
      utm_source: String(body.utm_source || '').slice(0, 60),
      utm_medium: String(body.utm_medium || '').slice(0, 60),
      utm_campaign: String(body.utm_campaign || '').slice(0, 80),
      utm_content: String(body.utm_content || '').slice(0, 80),
      created_at: new Date().toISOString(),
    };
    await insertRow('referral_events', row);
    return NextResponse.json({ ok: true });
  } catch (err) {
    // Analytics must fail silently for the visitor.
    return NextResponse.json({ ok: false, error: err instanceof Error ? err.message : 'error' }, { status: 200 });
  }
}
