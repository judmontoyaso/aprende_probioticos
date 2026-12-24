import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { categoryLabel, listArticles } from '@/lib/articles';
import { docSlugs, getDoc } from '@/lib/content';
import { formatDate, imageSrc, SITE } from '@/lib/site';
import { getAllArticleSlugs, getArticleBySlug } from '@/lib/supabase/articles';
import Card from '../../ui/Card';
import JsonLd from '../../ui/JsonLd';
import LongRead from '../../ui/LongRead';
import PageHead from '../../ui/PageHead';

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

/** Primero los artículos del repositorio (content/blog) y después los de Supabase. */
const load = cache(async (slug: string) => {
  const doc = getDoc('blog', slug);
  if (doc) {
    return {
      title: doc.title,
      description: doc.description,
      image: doc.image!,
      imageAlt: doc.imageAlt ?? doc.title,
      category: doc.category ?? 'salud',
      date: doc.date!,
      body: doc.body,
      format: 'md' as const,
    };
  }
  const a = await getArticleBySlug(slug);
  if (!a?.use_template || !a.content) return null;
  return {
    title: a.title,
    description: a.description,
    image: imageSrc(a.image_url),
    imageAlt: a.image_alt,
    category: a.category,
    date: a.published_at,
    body: a.content,
    format: 'mdx' as const,
  };
});

export async function generateStaticParams() {
  const slugs = new Set([...docSlugs('blog'), ...(await getAllArticleSlugs())]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await load(slug);
  if (!article) return { title: 'Artículo no encontrado' };
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: 'article', images: [article.image], publishedTime: article.date },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await load(slug);
  if (!article) notFound();

  const others = (await listArticles()).filter((a) => a.slug !== slug);
  const related = [
    ...others.filter((a) => a.category === article.category),
    ...others.filter((a) => a.category !== article.category),
  ].slice(0, 3);

  return (
    <>
      <PageHead title={article.title} intro={article.description} crumbs={[{ href: '/blog', label: 'Blog' }]}>
        <p className="mt-5 text-rosa">{categoryLabel(article.category)}, {formatDate(article.date)}</p>
      </PageHead>
      <LongRead source={article.body} format={article.format} image={article.image} imageAlt={article.imageAlt} />
      <section className="wrap pb-16">
        <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">Sigue leyendo</h2>
        <div className="mt-7 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((a) => (
            <Card illustrated key={a.slug} href={`/blog/${a.slug}`} image={a.image} imageAlt={a.imageAlt} title={a.title} meta={categoryLabel(a.category)} />
          ))}
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          image: [new URL(article.image, SITE.url).href],
          datePublished: article.date,
          author: { '@type': 'Organization', name: SITE.name },
          publisher: { '@id': `${SITE.url}/#org` },
          mainEntityOfPage: `${SITE.url}/blog/${slug}`,
        }}
      />
    </>
  );
}
