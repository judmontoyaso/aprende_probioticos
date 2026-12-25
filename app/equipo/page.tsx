import type { Metadata } from 'next';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/products';
import { AffiliateNotice, BuyLinks } from '../ui/Affiliate';
import PageHead from '../ui/PageHead';

export const metadata: Metadata = {
  title: 'Qué necesitas para empezar a fermentar',
  description: 'El material básico para hacer yogur, kéfir, kombucha y chucrut en casa, y para qué sirve cada cosa.',
  alternates: { canonical: '/equipo' },
};

export default function EquipmentPage() {
  return (
    <>
      <PageHead
        title="Qué necesitas para empezar"
        intro="Poco, y casi todo está ya en tu cocina. Esto es lo que de verdad marca la diferencia."
        crumbs={[{ href: '/recetas', label: 'Recetas' }]}
      />
      <div className="wrap py-12">
        {PRODUCTS.some((p) => p.links) && <div className="mb-8"><AffiliateNotice /></div>}
        <ul className="border-t border-linea">
          {PRODUCTS.map((item) => (
            <li key={item.name} className="grid gap-x-10 gap-y-3 border-b border-linea py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,14rem)]">
              <h2 className="text-[1.45rem]">{item.name}</h2>
              <div>
                <p>{item.why}</p>
                <p className="mt-1 text-gris">Para {item.usedIn.join(', ').toLowerCase()}</p>
              </div>
              <BuyLinks product={item} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg">
          ¿Te faltan los gránulos o el SCOBY? <Link href="/blog/donde-conseguir-granulos-kefir-scoby" className="link">Dónde conseguirlos</Link>.
          ¿Ya lo tienes todo? <Link href="/planificador" className="link">Planifica tu primer lote</Link>.
        </p>
      </div>
    </>
  );
}
