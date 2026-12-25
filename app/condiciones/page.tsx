import type { Metadata } from 'next';
import { getDocs } from '@/lib/content';
import Card from '../ui/Card';
import PageHead from '../ui/PageHead';

export const metadata: Metadata = {
  title: 'Probióticos y problemas de salud',
  description: 'Qué dice la investigación sobre probióticos en distintos problemas digestivos.',
  alternates: { canonical: '/condiciones' },
};

export default function ConditionsPage() {
  return (
    <>
      <PageHead title="Probióticos y problemas de salud" intro="Qué se ha estudiado en cada caso, y con qué cepas." crumbs={[{ href: '/guias', label: 'Guías' }]} />
      <div className="wrap grid gap-x-7 gap-y-10 py-12 sm:grid-cols-2">
        {getDocs('condiciones').map((c) => (
          <Card key={c.slug} href={`/condiciones/${c.slug}`} image={c.image} imageAlt={c.imageAlt} title={c.title} text={c.description} priority />
        ))}
      </div>
    </>
  );
}
