import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { docSlugs, getDoc } from '@/lib/content';
import LongRead from '../ui/LongRead';
import PageHead from '../ui/PageHead';

const LEGAL = ['sobre-nosotros', 'politica-privacidad', 'terminos-servicio', 'cookies', 'descargo-responsabilidad'];

export const dynamicParams = false;

export function generateStaticParams() {
  // `tipos` tiene su propia página, con fichas de cada género.
  return docSlugs('guias').filter((slug) => slug !== 'tipos').map((guia) => ({ guia }));
}

type Props = { params: Promise<{ guia: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getDoc('guias', (await params).guia);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/${doc.slug}` },
    ...(doc.image && { openGraph: { images: [doc.image] } }),
  };
}

export default async function GuidePage({ params }: Props) {
  const doc = getDoc('guias', (await params).guia);
  if (!doc) notFound();
  const legal = LEGAL.includes(doc.slug);
  return (
    <>
      <PageHead title={doc.title} intro={doc.description} crumbs={legal ? [] : [{ href: '/guias', label: 'Guías' }]} />
      <LongRead source={doc.body} format="md" image={doc.image} imageAlt={doc.imageAlt} ads={!legal} />
    </>
  );
}
