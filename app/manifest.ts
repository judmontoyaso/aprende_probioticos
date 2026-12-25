import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: 'Probióticos',
    description: 'Recetas de fermentados, planificador de lotes y guías sobre probióticos.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#4b1238',
    lang: 'es',
    icons: [{ src: '/las-bacterias-intestinales.ico', sizes: 'any', type: 'image/x-icon' }],
  };
}
