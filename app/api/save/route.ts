import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { datetime, diary } = await req.json();
    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!scriptUrl) {
      return NextResponse.json(
        { status: 'error', message: 'Google Script URL is not configured' },
        { status: 500 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ datetime, diary }),
    });

    const result = await response.json();

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error saving to Google Sheets:', error);
    return NextResponse.json(
      { status: 'error', message: 'Failed to save to Google Sheets' },
      { status: 500 }
    );
  }
}
