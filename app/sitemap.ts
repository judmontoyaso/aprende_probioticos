import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/articles';
import { docSlugs } from '@/lib/content';
import { RECIPES } from '@/lib/recipes';
import { SITE } from '@/lib/site';
import { COUNTRIES } from './donde-comprar/utils';

export default function sitemap(): MetadataRoute.Sitemap {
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
    ...docSlugs('tipos').map((s) => `/tipos/${s}`),
    ...docSlugs('condiciones').map((s) => `/condiciones/${s}`),
    ...COUNTRIES.flatMap((c) => [
      `/donde-comprar/${c.slug}`,
      ...c.cities.map((city) => `/donde-comprar/${c.slug}/${city.slug}`),
    ]),
  ];
  return [
    ...paths.map((path) => ({ url: `${SITE.url}${path}` })),
    ...ARTICLES.map((a) => ({ url: `${SITE.url}/blog/${a.slug}`, lastModified: a.updated ?? a.date })),
  ];
}
