import { getDocs, type Doc } from './content';

export interface Article extends Doc {
  date: string;
  category: string;
}

const CATEGORIES: Record<string, string> = {
  fermentacion: 'Fermentar en casa',
  digestion: 'Digestión',
  salud: 'Salud',
  ninos: 'Embarazo y niños',
  piel: 'Piel y cabello',
  animales: 'Animales',
  agricultura: 'Agricultura',
};

export function categoryLabel(slug: string): string {
  return CATEGORIES[slug] ?? slug;
}

/** Artículos de `content/blog`, del más reciente al más antiguo. */
export const ARTICLES: Article[] = getDocs('blog')
  .map((doc) => {
    if (!doc.date || !doc.category || !CATEGORIES[doc.category] || !doc.image) {
      throw new Error(`content/blog/${doc.slug}.md necesita date, image y una category de lib/articles.ts`);
    }
    return doc as Article;
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
