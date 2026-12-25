import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ARTICLES, categoryLabel } from '@/lib/articles';
import Card from '../ui/Card';
import PageHead from '../ui/PageHead';

export const metadata: Metadata = {
  title: 'Blog sobre probióticos y fermentación',
  description: 'Artículos sobre microbiota, probióticos y alimentos fermentados, con sus referencias.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const lead = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
  const rest = ARTICLES.filter((a) => a !== lead);

  return (
    <>
      <PageHead title="Blog" intro="Lo que se sabe sobre microbiota, probióticos y fermentados, con referencias para comprobarlo." />
      <div className="wrap py-12">
        <article className="group relative grid items-center gap-x-12 gap-y-6 md:grid-cols-2">
          <Image
            src={lead.image}
            alt={lead.imageAlt}
            width={1200}
            height={800}
            preload
            sizes="(max-width: 768px) 92vw, 600px"
            className="aspect-[10/9] h-auto w-full rounded-lg object-cover"
          />
          <div>
            <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)]">
              <Link href={`/blog/${lead.slug}`} className="decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">
                {lead.title}
              </Link>
            </h2>
            <p className="mt-4 text-lg">{lead.description}</p>
            <p className="mt-3 text-gris">{categoryLabel(lead.category)}</p>
          </div>
        </article>
        <div className="mt-14 grid gap-x-7 gap-y-12 border-t border-linea pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <Card
              illustrated
              key={a.slug}
              href={`/blog/${a.slug}`}
              image={a.image}
              imageAlt={a.imageAlt}
              title={a.title}
              meta={categoryLabel(a.category)}
              text={a.description}
            />
          ))}
        </div>
        <p className="mt-14 text-lg">
          ¿Prefieres verlo? <Link href="/blog/videos" className="link">Mira los vídeos</Link>.
        </p>
      </div>
    </>
  );
}
