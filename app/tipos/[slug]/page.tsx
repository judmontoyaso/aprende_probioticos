import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { docSlugs, getDoc } from '@/lib/content';
import LongRead from '../../ui/LongRead';
import PageHead from '../../ui/PageHead';

export const dynamicParams = false;

export function generateStaticParams() {
  return docSlugs('tipos').map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getDoc('tipos', (await params).slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/tipos/${doc.slug}` },
    openGraph: { images: [doc.image] },
  };
}

export default async function TypePage({ params }: Props) {
  const doc = getDoc('tipos', (await params).slug);
  if (!doc) notFound();
  return (
    <>
      <PageHead
        title={doc.title}
        intro={doc.description}
        crumbs={[{ href: '/guias', label: 'Guías' }, { href: '/tipos', label: 'Tipos' }]}
      />
      <LongRead source={doc.body} image={doc.image} imageAlt={doc.imageAlt} />
    </>
  );
}
