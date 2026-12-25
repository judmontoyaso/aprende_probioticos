export const SITE = {
  name: 'Probióticos Para Todos',
  url: 'https://probioticosparatodos.com',
  email: 'contacto@probioticosparatodos.com',
} as const;

export const NAV = [
  { href: '/recetas', label: 'Recetas' },
  { href: '/planificador', label: 'Planificador' },
  { href: '/guias', label: 'Guías' },
  { href: '/blog', label: 'Blog' },
  { href: '/donde-comprar', label: 'Tiendas' },
] as const;

/** Las imágenes propias se sirven en WebP; los artículos antiguos aún guardan la ruta .png. */
export function imageSrc(src: string): string {
  return src.startsWith('/images/') ? src.replace(/\.png$/, '.webp') : src;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
