import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ARTICLES, categoryLabel } from '@/lib/articles';
import { formatDate, SITE } from '@/lib/site';
import Card from '../../ui/Card';
import JsonLd from '../../ui/JsonLd';
import LongRead from '../../ui/LongRead';
import PageHead from '../../ui/PageHead';

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

const find = async (params: Props['params']) => {
  const { slug } = await params;
  return ARTICLES.find((a) => a.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: 'article',
      images: [article.image],
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await find(params);
  if (!article) notFound();
  const { slug } = article;

  const others = ARTICLES.filter((a) => a.slug !== slug);
  const related = [
    ...others.filter((a) => a.category === article.category),
    ...others.filter((a) => a.category !== article.category),
  ].slice(0, 3);

  return (
    <>
      <PageHead title={article.title} intro={article.description} crumbs={[{ href: '/blog', label: 'Blog' }]}>
        <p className="mt-5 text-rosa">
          {categoryLabel(article.category)}, {article.updated ? `revisado el ${formatDate(article.updated)}` : formatDate(article.date)}
        </p>
      </PageHead>
      <LongRead source={article.body} image={article.image} imageAlt={article.imageAlt} />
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
          dateModified: article.updated ?? article.date,
          author: { '@type': 'Organization', name: SITE.name },
          publisher: { '@id': `${SITE.url}/#org` },
          mainEntityOfPage: `${SITE.url}/blog/${slug}`,
        }}
      />
    </>
  );
}
