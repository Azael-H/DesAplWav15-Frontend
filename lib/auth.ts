import { jwtVerify, JWTPayload } from 'jose';
import type { AuthUser } from '@/types/product';

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || 'marketplace_lab_secret_2026_cambiar_en_produccion'
);

export const COOKIE_NAME = 'token';

export interface TokenPayload extends JWTPayload {
  id: number;
  nombre: string;
  email: string;
  rol: 'CUSTOMER' | 'ADMIN';
}

export async function verificarToken(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    const p = payload as TokenPayload;
    return { id: p.id, nombre: p.nombre, email: p.email, rol: p.rol };
  } catch {
    return null;
  }
}
