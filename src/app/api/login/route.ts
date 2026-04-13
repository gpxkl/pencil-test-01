import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { username, password } = body;

  // Mock authentication logic
  if (username === 'admin@dispatch.com' && password === 'admin123') {
    return NextResponse.json({ 
      success: true, 
      user: { name: 'Admin User', role: 'administrator' },
      token: 'mock-jwt-token'
    });
  }

  return NextResponse.json(
    { success: false, message: 'Invalid credentials' },
    { status: 401 }
  );
}
