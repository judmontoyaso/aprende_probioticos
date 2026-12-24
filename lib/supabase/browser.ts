'use client';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';

let client: SupabaseClient<Database> | null = null;

/**
 * Cliente del panel de administración: guarda la sesión del usuario, de modo que
 * Supabase aplica las políticas RLS según quién ha iniciado sesión.
 * El resto del sitio usa el cliente anónimo de `client.ts`.
 */
export function getAdminClient(): SupabaseClient<Database> {
  if (!client) {
    client = createClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'ppt-admin' } },
    );
  }
  return client;
}
