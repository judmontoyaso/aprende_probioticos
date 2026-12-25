'use client';

import { useEffect, useState } from 'react';
import { getAdminUser, logout } from './auth';
import LoginForm from './LoginForm';

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<'loading' | 'out' | 'in'>('loading');

  useEffect(() => {
    getAdminUser()
      .then((user) => setState(user ? 'in' : 'out'))
      .catch(() => setState('out'));
  }, []);

  if (state === 'loading') {
    return <p className="py-24 text-center text-gray-600">Verificando acceso…</p>;
  }

  if (state === 'out') {
    return <LoginForm onSuccess={() => setState('in')} />;
  }

  return (
    <>
      <div className="bg-gray-900 px-4 py-2 text-right">
        <button
          onClick={async () => {
            await logout();
            setState('out');
          }}
          className="text-sm font-medium text-white underline underline-offset-4"
        >
          Cerrar sesión
        </button>
      </div>
      {children}
    </>
  );
}
