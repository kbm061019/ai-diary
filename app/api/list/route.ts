import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!scriptUrl) {
      return NextResponse.json(
        { status: 'error', message: 'Google Script URL is not configured' },
        { status: 500 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: 'GET',
    });

    const result = await response.json();

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching diary list from Google Sheets:', error);
    return NextResponse.json(
      { status: 'error', message: 'Failed to fetch diary list from Google Sheets' },
      { status: 500 }
    );
  }
}
