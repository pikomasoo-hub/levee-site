'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * First-party, privacy-conscious visit attribution.
 * Sends only: path, referrer, a derived AI/search source label, UTM fields.
 * No cookies, no fingerprinting, no personal data.
 */
function detectSource(ref: string, utmSource: string): string {
  const r = ref.toLowerCase();
  if (utmSource) return utmSource.slice(0, 60);
  if (!r) return 'direct';
  if (r.includes('chatgpt.com') || r.includes('chat.openai.com')) return 'chatgpt';
  if (r.includes('perplexity.ai')) return 'perplexity';
  if (r.includes('gemini.google.com') || r.includes('bard.google.com')) return 'gemini';
  if (r.includes('copilot.microsoft.com') || r.includes('bing.com/chat')) return 'copilot';
  if (r.includes('google.')) return 'google';
  if (r.includes('bing.com')) return 'bing';
  if (r.includes('duckduckgo.com')) return 'duckduckgo';
  if (r.includes('yahoo.')) return 'yahoo';
  if (r.includes('claude.ai')) return 'claude';
  if (r.includes('grok.com') || r.includes('x.ai')) return 'grok';
  if (r.includes('yandex.')) return 'yandex';
  if (r.includes('ecosia.org')) return 'ecosia';
  if (r.includes('search.brave.com')) return 'brave';
  try {
    return new URL(ref).hostname.replace(/^www\./, '').slice(0, 60);
  } catch {
    return 'referral';
  }
}

export default function Tracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/api')) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = document.referrer || '';
      const utmSource = params.get('utm_source') || '';
      const source = detectSource(ref, utmSource);
      const isInternal = ref && ref.startsWith(window.location.origin);
      if (isInternal && !utmSource) return;
      const key = `lvt:${pathname}:${source}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
      const payload = {
        event: 'page_view',
        path: pathname,
        source,
        referrer: ref ? ref.slice(0, 300) : '',
        utm_source: utmSource.slice(0, 60),
        utm_medium: (params.get('utm_medium') || '').slice(0, 60),
        utm_campaign: (params.get('utm_campaign') || '').slice(0, 80),
        utm_content: (params.get('utm_content') || '').slice(0, 80),
      };
      const body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
      } else {
        fetch('/api/track', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
      }
    } catch {
      /* tracking must never break the page */
    }
  }, [pathname]);

  return null;
}
