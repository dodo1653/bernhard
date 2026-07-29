import { NextResponse } from 'next/server';
import { generateSiteConfig } from '@/lib/site-generator';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const mint = typeof body?.mint === 'string' ? body.mint.trim() : '';
    if (!mint) {
      return NextResponse.json({ error: 'Missing mint address' }, { status: 400 });
    }
    const { token, config, aesthetic } = await generateSiteConfig(mint);
    return NextResponse.json({
      token,
      config,
      aesthetic,
      previewUrl: `/templates/${config.templateId}?mint=${encodeURIComponent(mint)}`,
    });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unexpected error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
