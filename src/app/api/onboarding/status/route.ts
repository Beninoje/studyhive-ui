import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { getBackendUrl } from '@/utils/getBackendUrl';

export async function POST(req: NextRequest) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = getBackendUrl("/users/get-onboarding-status");
    const backendRes = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId }),
    });

    if (!backendRes.ok) {
      return NextResponse.json({ error: 'Failed to check onboarding status' }, { status: 500 });
    }

    const data = await backendRes.json();
    return NextResponse.json({ onboardingCompleted: data.onboardingCompleted });
  } catch (error) {
    console.error('Error checking onboarding status:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 