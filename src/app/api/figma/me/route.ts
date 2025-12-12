import { NextResponse } from 'next/server';
import { getFigmaClient } from '@/lib/figma';

export async function GET() {
  try {
    const client = getFigmaClient();
    const user = await client.getMe();
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching Figma user:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user data' },
      { status: 500 }
    );
  }
}
