import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { docSlugs, getDoc } from '@/lib/content';
import LongRead from '../../ui/LongRead';
import PageHead from '../../ui/PageHead';

export const dynamicParams = false;

export function generateStaticParams() {
  return docSlugs('condiciones').map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getDoc('condiciones', (await params).slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/condiciones/${doc.slug}` },
    openGraph: { images: [doc.image] },
  };
}

export default async function ConditionPage({ params }: Props) {
  const doc = getDoc('condiciones', (await params).slug);
  if (!doc) notFound();
  return (
    <>
      <PageHead
        title={doc.title}
        intro={doc.description}
        crumbs={[{ href: '/guias', label: 'Guías' }, { href: '/condiciones', label: 'Problemas de salud' }]}
      />
      <LongRead source={doc.body} image={doc.image} imageAlt={doc.imageAlt} />
    </>
  );
}
