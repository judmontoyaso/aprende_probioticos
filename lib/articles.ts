import { getArticles } from './supabase/articles';
import { docSlugs, getDoc } from './content';
import { imageSrc } from './site';

export interface ArticleCard {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: string;
  date: string;
  featured: boolean;
}

const CATEGORIES: Record<string, string> = {
  'salud-mental': 'Salud mental',
  'belleza-salud': 'Piel y cabello',
  'salud-humana': 'Salud',
  alimentacion: 'Alimentación',
  'nutricion-animal': 'Animales',
  agricultura: 'Agricultura',
  'salud-materno-infantil': 'Embarazo y lactancia',
  'salud-digestiva': 'Digestión',
  nutricion: 'Nutrición',
  'salud-infantil': 'Niños',
  salud: 'Salud',
};

export function categoryLabel(slug: string): string {
  return CATEGORIES[slug] ?? slug;
}

/** Artículos de Supabase más los de `content/blog`. Si la base de datos falla, el blog sigue en pie. */
export async function listArticles(): Promise<ArticleCard[]> {
  const remote = await getArticles().catch(() => []);
  const cards: ArticleCard[] = remote.map((a) => ({
    slug: a.slug,
    title: a.title,
    description: a.description,
    image: imageSrc(a.image_url),
    imageAlt: a.image_alt,
    category: a.category,
    date: a.published_at,
    featured: a.featured,
  }));
  // Si un artículo está en los dos sitios manda el archivo, que es lo que muestra su página.
  for (const slug of docSlugs('blog')) {
    const doc = getDoc('blog', slug)!;
    const i = cards.findIndex((c) => c.slug === slug);
    const card: ArticleCard = {
      slug,
      title: doc.title,
      description: doc.description,
      image: doc.image ?? '/images/probiotic_foods.webp',
      imageAlt: doc.imageAlt ?? doc.title,
      category: doc.category ?? 'salud',
      date: doc.date ?? '2023-01-01',
      featured: i >= 0 && cards[i].featured,
    };
    if (i >= 0) cards[i] = card;
    else cards.push(card);
  }
  return cards.sort((a, b) => b.date.localeCompare(a.date));
}
