import type { Metadata } from 'next';
import { getDoc, getDocs } from '@/lib/content';
import Card from '../ui/Card';
import PageHead from '../ui/PageHead';

export const metadata: Metadata = {
  title: 'Guías sobre probióticos',
  description: 'Qué son los probióticos, para qué sirven, qué tipos hay y cómo elegir uno.',
  alternates: { canonical: '/guias' },
};

export default function GuidesPage() {
  const basics = ['que-son', 'beneficios', 'tipos', 'como-elegir'].map((slug) => getDoc('guias', slug)!);
  const deeper = [
    ...getDocs('tipos').map((d) => ({ href: `/tipos/${d.slug}`, ...d })),
    ...getDocs('condiciones').map((d) => ({ href: `/condiciones/${d.slug}`, ...d })),
  ];
  return (
    <>
      <PageHead title="Guías" intro="Lo básico para entender los probióticos, y fichas para ir más al detalle." />
      <section className="wrap py-14">
        <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">Empieza por aquí</h2>
        <div className="mt-7 grid gap-x-7 gap-y-10 sm:grid-cols-2">
          {basics.map((d) => (
            <Card key={d.slug} href={`/${d.slug}`} image={d.slug === 'beneficios' ? '/images/probiotic_foods.webp' : d.image} imageAlt={d.slug === 'beneficios' ? 'Alimentos con probióticos sobre una mesa' : d.imageAlt} title={d.title} text={d.description} />
          ))}
        </div>
        <h2 className="mt-16 text-[clamp(1.7rem,3.5vw,2.3rem)]">Al detalle</h2>
        <div className="mt-7 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {deeper.map((d) => (
            <Card key={d.href} href={d.href} image={d.image} imageAlt={d.imageAlt} title={d.title} />
          ))}
        </div>
      </section>
    </>
  );
}
