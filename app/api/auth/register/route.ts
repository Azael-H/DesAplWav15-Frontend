import { NextRequest, NextResponse } from 'next/server';
import { COOKIE_NAME } from '@/lib/auth';
import type { ApiResponse, AuthData } from '@/types/product';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001/api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const backendRes = await fetch(`${BACKEND_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data: ApiResponse<AuthData | null> = await backendRes.json();

    if (!backendRes.ok || !data.success || !data.data) {
      return NextResponse.json(data, { status: backendRes.status });
    }

    const response = NextResponse.json(data);
    response.cookies.set(COOKIE_NAME, data.data.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Error en register proxy:', error);
    return NextResponse.json(
      { success: false, message: 'Error al registrar usuario', data: null },
      { status: 500 }
    );
  }
}
