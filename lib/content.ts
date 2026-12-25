import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

export type DocKind = 'guias' | 'blog' | 'tipos' | 'condiciones';

export interface Doc {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Publicación y última revisión, AAAA-MM-DD. */
  date?: string;
  updated?: string;
  category?: string;
  /** `si` en el artículo que abre el blog. */
  featured?: string;
  body: string;
}

const ROOT = path.join(process.cwd(), 'content');

export function docSlugs(kind: DocKind): string[] {
  return readdirSync(path.join(ROOT, kind))
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.slice(0, -3));
}

/** Lee un archivo de `content/`: líneas `clave: valor` entre `---` y después el texto. */
export function getDoc(kind: DocKind, slug: string): Doc | null {
  if (!docSlugs(kind).includes(slug)) return null;
  const raw = readFileSync(path.join(ROOT, kind, `${slug}.md`), 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Falta la cabecera en content/${kind}/${slug}.md`);
  const meta = Object.fromEntries(
    match[1].split('\n').map((line) => {
      const i = line.indexOf(':');
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    }),
  );
  return {
    ...meta,
    slug,
    title: meta.title,
    description: meta.description,
    image: meta.image ?? '',
    imageAlt: meta.imageAlt ?? '',
    body: match[2].trim(),
  };
}

export const getDocs = (kind: DocKind): Doc[] => docSlugs(kind).map((slug) => getDoc(kind, slug)!);
