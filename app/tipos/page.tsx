import type { Metadata } from 'next';
import { getDoc } from '@/lib/content';
import Card from '../ui/Card';
import LongRead from '../ui/LongRead';
import PageHead from '../ui/PageHead';
import { tiposData } from './data';

const doc = getDoc('guias', 'tipos')!;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: '/tipos' },
};

export default function TypesPage() {
  return (
    <>
      <PageHead title={doc.title} intro={doc.description} crumbs={[{ href: '/guias', label: 'Guías' }]} />
      <section className="wrap pt-12">
        <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">Los tres más estudiados</h2>
        <div className="mt-7 grid gap-x-7 gap-y-10 sm:grid-cols-3">
          {Object.entries(tiposData).map(([slug, t]) => (
            <Card key={slug} href={`/tipos/${slug}`} image={t.imagenPrincipal.src} imageAlt={t.imagenPrincipal.alt} title={t.titulo} />
          ))}
        </div>
      </section>
      <LongRead source={doc.body} format="md" />
    </>
  );
}
