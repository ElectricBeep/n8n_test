import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { Nahttyp } = body;

    if (!Nahttyp) {
      return NextResponse.json({ error: 'Nahttyp is required' }, { status: 400 });
    }

    const WEBHOOK_URL = process.env.N8N_WEBHOOK_URL; // set in Vercel env
    if (!WEBHOOK_URL) throw new Error('Webhook URL not set');

    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Nahttyp }),
    });

    let data;
    try {
      data = await response.json();
    } catch (e) {
      data = await response.text(); // fallback if response isn’t JSON
    }

    if (!response.ok) {
      return NextResponse.json({ error: 'Webhook failed', details: data }, { status: response.status });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('Server error', error);
    return NextResponse.json({ error: 'Server error', details: error.message }, { status: 500 });
  }
}