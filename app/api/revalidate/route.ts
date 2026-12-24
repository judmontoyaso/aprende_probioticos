import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';

/**
 * Regenera una página del blog bajo demanda.
 * Requiere la sesión de un administrador: `Authorization: Bearer <access_token>`.
 */
export async function POST(request: NextRequest) {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) {
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
  }

  const { data, error } = await supabase.auth.getUser(token);
  if (error || data.user?.app_metadata?.role !== 'admin') {
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const path = body?.path;
  if (typeof path !== 'string' || !/^\/blog(\/[a-z0-9-]+)?$/.test(path)) {
    return NextResponse.json({ message: 'Ruta no válida' }, { status: 400 });
  }

  revalidatePath(path);
  revalidatePath('/blog');
  revalidatePath('/');
  revalidatePath('/sitemap.xml');

  return NextResponse.json({ revalidated: true, path });
}
