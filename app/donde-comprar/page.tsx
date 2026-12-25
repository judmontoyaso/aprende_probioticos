import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '../ui/PageHead';
import { StoreCta, StoreFootnote } from './StoreList';
import { COUNTRIES } from './utils';

export const metadata: Metadata = {
  title: 'Dónde comprar probióticos y fermentados',
  description: 'Tiendas y mercados con kéfir, kombucha y probióticos en España, México, Colombia, Argentina y Chile, y dónde pedir gránulos y SCOBY en línea.',
  alternates: { canonical: '/donde-comprar' },
  openGraph: { images: ['/images/donde-comprar.webp'] },
};

export default function StoresPage() {
  return (
    <>
      <PageHead title="Dónde comprar" intro="Mercados, herbolarios y tiendas en línea con fermentados, probióticos, gránulos de kéfir y SCOBY." />
      <div className="wrap py-12">
        <div className="grid gap-x-12 sm:grid-cols-2">
          {COUNTRIES.map((c) => (
            <section key={c.slug} className="border-t-2 border-lombarda py-7">
              <h2 className="text-[1.9rem]">
                <Link href={`/donde-comprar/${c.slug}`} className="underline-offset-4 hover:underline">{c.name}</Link>
              </h2>
              <ul className="mt-3">
                {c.cities.map((city) => (
                  <li key={city.slug}>
                    <Link href={`/donde-comprar/${c.slug}/${city.slug}`} className="link inline-block py-1.5">{city.name}</Link>
                    <span className="text-gris"> {city.stores.length} {city.stores.length === 1 ? 'tienda' : 'tiendas'}</span>
                  </li>
                ))}
                {c.online.length > 0 && (
                  <li>
                    <Link href={`/donde-comprar/${c.slug}#en-linea`} className="link inline-block py-1.5">En línea</Link>
                    <span className="text-gris"> {c.online.length} {c.online.length === 1 ? 'tienda' : 'tiendas'}</span>
                  </li>
                )}
              </ul>
            </section>
          ))}
        </div>
        <StoreFootnote />
      </div>
      <StoreCta />
    </>
  );
}
