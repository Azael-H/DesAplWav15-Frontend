import { NextRequest, NextResponse } from 'next/server';
import { verificarToken, COOKIE_NAME } from '@/lib/auth';

// Matriz de roles del laboratorio:
// CUSTOMER -> "/", "/products/[id]"
// ADMIN    -> "/", "/products/[id]", "/admin"
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rutas públicas que no requieren autenticación
  const rutasPublicas = ['/login', '/register'];
  if (rutasPublicas.some((ruta) => pathname.startsWith(ruta))) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const usuario = token ? await verificarToken(token) : null;

  if (!usuario) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith('/admin') && usuario.rol !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Aplica el middleware a todas las rutas excepto:
     * - api (rutas de API, se protegen individualmente)
     * - _next/static, _next/image (assets internos de Next)
     * - favicon.ico y archivos públicos
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
