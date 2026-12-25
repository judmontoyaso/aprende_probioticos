/**
 * Material para fermentar y sus enlaces de afiliado.
 *
 * Para monetizar, añade el enlace que te da cada programa en `links`, por país:
 *   links: { colombia: 'https://…', espana: 'https://…' }
 * Con eso aparecen solos el botón de compra y el aviso de afiliación en /equipo, en las recetas
 * que usan ese material y en /donde-comprar/<país>. Sin enlaces no se muestra nada.
 */
export const LINK_COUNTRIES = {
  colombia: 'Colombia',
  mexico: 'México',
  argentina: 'Argentina',
  espana: 'España',
  chile: 'Chile',
} as const;

export type LinkCountry = keyof typeof LINK_COUNTRIES;

export interface Product {
  name: string;
  why: string;
  usedIn: Ferment[];
  links?: Partial<Record<LinkCountry, string>>;
}

export type Ferment = 'Yogur' | 'Kéfir' | 'Kombucha' | 'Chucrut' | 'Miso';

export const PRODUCTS: Product[] = [
  { name: 'Frascos de vidrio de boca ancha', why: 'De 1 a 1,5 litros. El vidrio no retiene olores y deja ver qué pasa dentro.', usedIn: ['Yogur', 'Kéfir', 'Kombucha', 'Chucrut'] },
  { name: 'Termómetro de cocina', why: 'El yogur necesita la leche a 43-46 °C: más caliente mata el cultivo.', usedIn: ['Yogur', 'Miso'] },
  { name: 'Peso de fermentación', why: 'Mantiene el repollo bajo la salmuera, que es lo que evita el moho.', usedIn: ['Chucrut', 'Miso'] },
  { name: 'Báscula de cocina', why: 'La sal se mide por peso. A ojo es fácil quedarse corto y perder el lote.', usedIn: ['Chucrut', 'Miso'] },
  { name: 'Botellas de cierre hermético', why: 'De vidrio grueso, para la segunda fermentación con gas.', usedIn: ['Kéfir', 'Kombucha'] },
  { name: 'Colador de malla fina', why: 'Para separar los gránulos de la bebida. De plástico o acero inoxidable.', usedIn: ['Kéfir', 'Kombucha'] },
  { name: 'Filtros de café y bandas elásticas', why: 'Dejan respirar el fermento y mantienen fuera a los insectos.', usedIn: ['Kéfir', 'Kombucha', 'Chucrut'] },
  { name: 'Tiras de pH', why: 'Confirman que la kombucha ha bajado de 4,2, el límite de seguridad.', usedIn: ['Kombucha'] },
  { name: 'Cultivo iniciador o gránulos', why: 'Liofilizado para yogur, gránulos para kéfir y SCOBY para kombucha.', usedIn: ['Yogur', 'Kéfir', 'Kombucha'] },
];

const FERMENT_OF: Record<string, Ferment> = {
  yogur: 'Yogur',
  kefir: 'Kéfir',
  kombucha: 'Kombucha',
  chucrut: 'Chucrut',
  miso: 'Miso',
};

const withLinks = PRODUCTS.filter((p) => p.links && Object.keys(p.links).length > 0);

/** Productos con enlace que usa una receta; el fermento es la primera palabra de su dirección. */
export const productsForRecipe = (slug: string) =>
  withLinks.filter((p) => p.usedIn.includes(FERMENT_OF[slug.split('-')[0]]));

export const productsForCountry = (country: string) =>
  withLinks.filter((p) => p.links![country as LinkCountry]);
