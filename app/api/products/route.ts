import { NextRequest, NextResponse } from 'next/server';
import { COOKIE_NAME } from '@/lib/auth';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001/api';

// Proxy de creación de productos: reenvía el token (guardado en cookie
// httpOnly) como header Authorization hacia el backend, ya que el
// JavaScript del cliente no puede leer una cookie httpOnly directamente.
export async function POST(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json(
      { success: false, message: 'No autenticado', data: null },
      { status: 401 }
    );
  }

  const body = await request.json();

  const backendRes = await fetch(`${BACKEND_URL}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const data = await backendRes.json();
  return NextResponse.json(data, { status: backendRes.status });
}
