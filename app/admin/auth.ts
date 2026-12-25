'use client';

import type { User } from '@supabase/supabase-js';
import { getAdminClient } from '@/lib/supabase/browser';

/**
 * El rol vive en `app_metadata`, que solo se puede cambiar desde el servidor de
 * Supabase. Esta comprobación es solo para la interfaz: quien protege los datos
 * son las políticas RLS (ver supabase/security.sql).
 */
export function isAdmin(user: User | null | undefined): boolean {
  return user?.app_metadata?.role === 'admin';
}

export async function getAdminUser(): Promise<User | null> {
  const { data } = await getAdminClient().auth.getUser();
  return isAdmin(data.user) ? data.user : null;
}

export async function login(email: string, password: string): Promise<string | null> {
  const auth = getAdminClient().auth;
  const { data, error } = await auth.signInWithPassword({ email, password });
  if (error) {
    return error.status === 429
      ? 'Demasiados intentos. Espera unos minutos.'
      : 'Correo o contraseña incorrectos.';
  }
  if (!isAdmin(data.user)) {
    await auth.signOut();
    return 'Esta cuenta no tiene permisos de administración.';
  }
  return null;
}

export async function logout(): Promise<void> {
  await getAdminClient().auth.signOut();
}

/** Pide al servidor que regenere una página ya publicada. */
export async function revalidate(path: string): Promise<void> {
  const { data } = await getAdminClient().auth.getSession();
  const res = await fetch('/api/revalidate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${data.session?.access_token ?? ''}`,
    },
    body: JSON.stringify({ path }),
  });
  if (!res.ok) throw new Error(`Revalidación rechazada (${res.status})`);
}
