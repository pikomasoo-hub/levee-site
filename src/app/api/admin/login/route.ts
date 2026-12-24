import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { adminConfigured, makeSessionToken } from '@/lib/store';

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export async function POST(req: NextRequest) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: 'Admin is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in the environment.' },
      { status: 503 }
    );
  }
  const { password } = await req.json().catch(() => ({ password: '' }));
  if (!password || !safeEqual(String(password), process.env.ADMIN_PASSWORD || '')) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set('levee_admin', makeSessionToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 12 * 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set('levee_admin', '', { httpOnly: true, path: '/', maxAge: 0 });
  return res;
}
