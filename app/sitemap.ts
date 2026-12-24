import type { MetadataRoute } from 'next';
import { listArticles } from '@/lib/articles';
import { docSlugs } from '@/lib/content';
import { RECIPES } from '@/lib/recipes';
import { SITE } from '@/lib/site';
import { condicionSlugs } from './condiciones/data';
import { COUNTRIES } from './donde-comprar/utils';
import { tipoSlugs } from './tipos/data';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    '',
    '/recetas',
    '/planificador',
    '/equipo',
    '/guias',
    '/blog',
    '/blog/videos',
    '/aprende',
    '/condiciones',
    '/donde-comprar',
    '/recursos/kefir-diary',
    '/contacto',
    ...docSlugs('guias').map((s) => `/${s}`),
    ...RECIPES.map((r) => `/recetas/${r.slug}`),
    ...tipoSlugs.map((s) => `/tipos/${s}`),
    ...condicionSlugs.map((s) => `/condiciones/${s}`),
    ...COUNTRIES.flatMap((c) => [
      `/donde-comprar/${c.slug}`,
      ...c.cities.map((city) => `/donde-comprar/${c.slug}/${city.slug}`),
    ]),
  ];
  return [
    ...paths.map((path) => ({ url: `${SITE.url}${path}` })),
    ...(await listArticles()).map((a) => ({ url: `${SITE.url}/blog/${a.slug}`, lastModified: a.date })),
  ];
}
