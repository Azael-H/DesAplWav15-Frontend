import { NextRequest, NextResponse } from 'next/server';
import { verificarToken, COOKIE_NAME } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ success: false, message: 'No autenticado', data: null }, { status: 401 });
  }

  const usuario = await verificarToken(token);

  if (!usuario) {
    return NextResponse.json({ success: false, message: 'Token inválido', data: null }, { status: 401 });
  }

  return NextResponse.json({ success: true, message: 'OK', data: usuario });
}
