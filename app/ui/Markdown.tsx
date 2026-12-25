import { isValidElement, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { imageSrc, slugify } from '@/lib/site';

function toText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(toText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return toText(node.props.children);
  return '';
}

function Picture({ src = '', alt = '', caption }: { src?: string; alt?: string; caption?: string }) {
  return (
    <span className="my-8 block">
      <Image
        src={imageSrc(src)}
        alt={alt}
        width={1200}
        height={800}
        sizes="(max-width: 768px) 92vw, 720px"
        className="h-auto w-full rounded-lg"
      />
      {caption && <span className="mt-2 block text-[0.95rem] text-gris">{caption}</span>}
    </span>
  );
}

function Box({ children }: { children: ReactNode }) {
  return <div className="prose rounded-lg bg-rosa px-6 py-5">{children}</div>;
}

const components = {
  a: ({ href = '', children }: { href?: string; children?: ReactNode }) =>
    /^[/#]/.test(href) ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} rel="noopener noreferrer">{children}</a>
    ),
  img: Picture,
  h2: ({ children }: { children?: ReactNode }) => <h2 id={slugify(toText(children))}>{children}</h2>,
  table: ({ children }: { children?: ReactNode }) => (
    <div className="overflow-x-auto"><table>{children}</table></div>
  ),
  // Componentes que usan los artículos guardados en Supabase
  TldrBox: Box,
  Blockquote: Box,
  Table: ({ children }: { children?: ReactNode }) => (
    <div className="overflow-x-auto"><table>{children}</table></div>
  ),
  ArticleImage: Picture,
  FAQ: ({ children }: { children?: ReactNode }) => (
    <section className="prose"><h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>{children}</section>
  ),
  FAQItem: ({ question, children }: { question: string; children?: ReactNode }) => (
    <div className="prose"><h3>{question}</h3>{children}</div>
  ),
  References: ({ children }: { children?: ReactNode }) => (
    <section className="prose text-base">
      <h2 id="referencias-cientificas">Referencias científicas</h2>
      {children}
    </section>
  ),
  Reference: ({ number, authors, year, title, journal, doi, children }: Record<string, string> & { children?: ReactNode }) => (
    <div className="flex gap-3">
      <span className="min-w-6 text-right font-semibold text-lombarda-claro">{number}</span>
      <div className="min-w-0">
        {children ?? (
          <>
            {authors} {year && `(${year}).`} <em>{title}</em>. {journal}.{' '}
            {doi && <a href={`https://doi.org/${encodeURI(doi)}`} rel="noopener noreferrer">DOI: {doi}</a>}
          </>
        )}
      </div>
    </div>
  ),
  H4WithNumber: ({ number, children }: { number?: string; children?: ReactNode }) => (
    <h4>{number && `${number}. `}{children}</h4>
  ),
};

/** Quita la cabecera `---` y convierte `n={3}` en `n="3"`: las expresiones JS se bloquean. */
function prepare(source: string): string {
  return source.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '').replace(/=\{(\d+)\}/g, '="$1"').trim();
}

/** `md` para los archivos de `content/`, `mdx` para los artículos de Supabase. */
export default function Markdown({ source, format }: { source: string; format: 'md' | 'mdx' }) {
  return (
    <div className="prose max-w-[70ch]">
      <MDXRemote
        source={format === 'mdx' ? prepare(source) : source}
        components={components}
        // El contenido puede venir de la base de datos: nunca se ejecuta JavaScript.
        options={{ blockJS: true, blockDangerousJS: true, mdxOptions: { format, remarkPlugins: [remarkGfm] } }}
      />
    </div>
  );
}

/** Títulos de segundo nivel, para el índice lateral. */
export function headings(source: string): { id: string; text: string }[] {
  const found = [...source.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].replace(/[*_`]/g, '').trim();
    return { id: slugify(text), text };
  });
  if (/^<References/m.test(source)) found.push({ id: 'referencias-cientificas', text: 'Referencias científicas' });
  return found;
}
