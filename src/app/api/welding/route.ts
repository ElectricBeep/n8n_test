import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { Nahttyp } = body;

    if (!Nahttyp) {
      return NextResponse.json({ error: 'Nahttyp is required' }, { status: 400 });
    }

    const response = await fetch('https://n8n.inventuredev.de/webhook/welding', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ Nahttyp }),
    });

    // Parse the JSON from the webhook response
    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to send to webhook', details: data }, { status: response.status });
    }

    // Return the actual data as an object
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('Server error', error);
    return NextResponse.json({ error: 'Server error', details: error.message }, { status: 500 });
  }
}
