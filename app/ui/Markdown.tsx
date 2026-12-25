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

function Picture({ src = '', alt = '' }: { src?: string; alt?: string }) {
  return (
    <Image
      src={imageSrc(src)}
      alt={alt}
      width={1200}
      height={800}
      sizes="(max-width: 768px) 92vw, 720px"
      className="my-8 h-auto w-full rounded-lg"
    />
  );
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
};

/** Texto de los archivos de `content/`: Markdown con tablas, sin HTML ni JavaScript. */
export default function Markdown({ source }: { source: string }) {
  return (
    <div className="prose max-w-[70ch]">
      <MDXRemote
        source={source}
        components={components}
        options={{ blockJS: true, blockDangerousJS: true, mdxOptions: { format: 'md', remarkPlugins: [remarkGfm] } }}
      />
    </div>
  );
}

/** Títulos de segundo nivel, para el índice lateral. */
export function headings(source: string): { id: string; text: string }[] {
  return [...source.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].replace(/[*_`]/g, '').trim();
    return { id: slugify(text), text };
  });
}
