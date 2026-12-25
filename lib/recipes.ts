import { recetasData } from '@/app/recetas/data';

/** De lo más fácil a lo más largo. */
const ORDER = ['yogur-casero', 'kefir-leche', 'kefir-agua', 'kombucha-casa', 'chucrut-casero', 'yogur-cultivos-puros', 'miso-casero'];

export const RECIPES = Object.keys(recetasData)
  .sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99))
  .map((slug) => ({ slug, ...recetasData[slug] }));
