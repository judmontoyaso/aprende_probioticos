import Image from 'next/image';
import AdSlot from './AdSlot';
import Markdown, { headings } from './Markdown';

/** Cuerpo de una guía o un artículo: imagen, índice que acompaña y texto. */
export default function LongRead({
  source,
  format,
  image,
  imageAlt,
  ads = true,
}: {
  source: string;
  format: 'md' | 'mdx';
  image?: string;
  imageAlt?: string;
  ads?: boolean;
}) {
  const toc = headings(source);
  const list = (
    <ol className="space-y-2 text-[0.975rem]">
      {toc.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} className="block py-0.5 decoration-1 underline-offset-4 hover:underline">{h.text}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="wrap grid gap-x-16 gap-y-8 py-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="min-w-0">
        {image && (
          <Image
            src={image}
            alt={imageAlt ?? ''}
            width={1200}
            height={800}
            preload
            sizes="(max-width: 1024px) 92vw, 800px"
            className="mb-10 h-auto max-h-[36rem] w-auto rounded-lg"
          />
        )}
        {toc.length > 2 && (
          <details className="mb-10 rounded-lg bg-rosa px-5 lg:hidden">
            <summary className="py-4 font-semibold">En esta página</summary>
            <div className="pb-5">{list}</div>
          </details>
        )}
        <Markdown source={source} format={format} />
        {ads && <AdSlot />}
      </div>
      {toc.length > 2 && (
        <nav aria-label="En esta página" className="sticky top-24 hidden max-h-[calc(100vh-7rem)] self-start overflow-y-auto lg:block">
          <p className="mb-3 font-semibold">En esta página</p>
          {list}
        </nav>
      )}
    </div>
  );
}
