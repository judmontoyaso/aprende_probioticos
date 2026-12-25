import type { Metadata } from 'next';
import Card from '../ui/Card';
import PageHead from '../ui/PageHead';
import { condicionesData } from './data';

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
        {Object.entries(condicionesData).map(([slug, c]) => (
          <Card key={slug} href={`/condiciones/${slug}`} image={c.imagenPrincipal.src} imageAlt={c.imagenPrincipal.alt} title={c.titulo} text={c.descripcion} priority />
        ))}
      </div>
    </>
  );
}
