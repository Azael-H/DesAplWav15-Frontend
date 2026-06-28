import { NextResponse } from 'next/server';
import { COOKIE_NAME } from '@/lib/auth';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Sesión cerrada', data: null });
  response.cookies.delete(COOKIE_NAME);
  return response;
}
