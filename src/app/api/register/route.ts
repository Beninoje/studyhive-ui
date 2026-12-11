import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }


    const springRes = await fetch('http://localhost:8080/api/v1/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await springRes.json();
    return NextResponse.json(data, { status: springRes.status });
  } catch (error) {
    console.log(error);
    console.error('Registration proxy error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}