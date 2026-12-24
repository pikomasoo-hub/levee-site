import { NextResponse } from 'next/server';
import { adminConfigured, isAdmin, usingSupabase } from '@/lib/store';

export async function GET() {
  return NextResponse.json({
    configured: adminConfigured(),
    authenticated: await isAdmin(),
    storage: usingSupabase() ? 'supabase' : 'local',
  });
}
