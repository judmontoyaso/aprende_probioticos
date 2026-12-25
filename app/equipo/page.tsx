import type { Metadata } from 'next';
import Link from 'next/link';
import { EQUIPMENT } from '@/lib/equipment';
import PageHead from '../ui/PageHead';

export const metadata: Metadata = {
  title: 'Qué necesitas para empezar a fermentar',
  description: 'El material básico para hacer yogur, kéfir, kombucha y chucrut en casa, y para qué sirve cada cosa.',
  alternates: { canonical: '/equipo' },
};

export default function EquipmentPage() {
  const hasLinks = EQUIPMENT.some((e) => e.url);
  return (
    <>
      <PageHead
        title="Qué necesitas para empezar"
        intro="Poco, y casi todo está ya en tu cocina. Esto es lo que de verdad marca la diferencia."
        crumbs={[{ href: '/recetas', label: 'Recetas' }]}
      />
      <div className="wrap py-12">
        {hasLinks && (
          <p className="mb-8 max-w-2xl rounded-lg bg-rosa px-5 py-4">
            Algunos enlaces son de afiliación: si compras a través de ellos recibimos una comisión, sin coste para ti.
          </p>
        )}
        <ul className="border-t border-linea">
          {EQUIPMENT.map((item) => (
            <li key={item.name} className="grid gap-x-10 gap-y-2 border-b border-linea py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_12rem]">
              <h2 className="text-[1.45rem]">{item.name}</h2>
              <div>
                <p>{item.why}</p>
                <p className="mt-1 text-gris">Para {item.usedIn.join(', ').toLowerCase()}</p>
              </div>
              {item.url && (
                <a href={item.url} rel="sponsored noopener noreferrer" className="btn self-start">Ver opciones</a>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg">
          ¿Ya lo tienes todo? <Link href="/planificador" className="link">Planifica tu primer lote</Link>.
        </p>
      </div>
    </>
  );
}
