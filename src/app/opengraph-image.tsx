import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const runtime = 'edge';
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#f5f2ea',
          color: '#131713',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 54, height: 54, background: '#131713', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f5f2ea', fontSize: 34, borderRadius: 6 }}>
            L
          </div>
          <div style={{ fontSize: 34, letterSpacing: '-0.02em' }}>Levee</div>
          <div style={{ marginLeft: 'auto', fontSize: 20, fontFamily: 'monospace', letterSpacing: '0.14em', color: '#1d4d3a' }}>
            DUNES PATHWAY INC
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 86, lineHeight: 1.02, letterSpacing: '-0.03em', maxWidth: 980 }}>
            A level footing for every Nigerian business.
          </div>
          <div style={{ fontSize: 30, color: '#2c332d', fontFamily: 'sans-serif', maxWidth: 900 }}>
            Profiles, bank-transfer payments and one clear record — in one Android app.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, borderTop: '2px solid rgba(19,23,19,0.2)', paddingTop: 28, fontSize: 22, fontFamily: 'monospace', color: '#5d655d' }}>
          <span>levee-brown.vercel.app</span>
          <span style={{ color: '#a4712a' }}>·</span>
          <span>Business platform for Nigeria</span>
        </div>
      </div>
    ),
    size
  );
}
