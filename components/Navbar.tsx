'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { AuthUser } from '@/types/product';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [usuario, setUsuario] = useState<AuthUser | null>(null);

  useEffect(() => {
    let activo = true;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (activo) setUsuario(data?.data ?? null);
      })
      .catch(() => {
        if (activo) setUsuario(null);
      });
    return () => {
      activo = false;
    };
    // Se re-ejecuta en cada cambio de ruta (por ejemplo, justo después de
    // iniciar sesión y ser redirigido a "/"), así el navbar siempre
    // refleja la sesión actual sin necesidad de recargar la página.
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUsuario(null);
    router.push('/login');
    router.refresh();
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-semibold text-gray-900">
            ProductStore
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Productos
            </Link>
            {usuario?.rol === 'ADMIN' && (
              <Link href="/admin" className="text-gray-600 hover:text-gray-900 transition-colors">
                Admin
              </Link>
            )}
            {usuario ? (
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-500">
                  {usuario.nombre} <span className="text-gray-400">({usuario.rol})</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors">
                Iniciar sesión
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
