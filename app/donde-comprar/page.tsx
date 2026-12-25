import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '../ui/PageHead';
import { StoreCta, StoreFootnote } from './StoreList';
import { COUNTRIES } from './utils';

export const metadata: Metadata = {
  title: 'Dónde comprar probióticos y fermentados',
  description: 'Herbolarios, mercados y tiendas naturales con probióticos en España, México, Colombia y Argentina.',
  alternates: { canonical: '/donde-comprar' },
  openGraph: { images: ['/images/donde-comprar.webp'] },
};

export default function StoresPage() {
  return (
    <>
      <PageHead title="Dónde comprar" intro="Herbolarios, mercados y tiendas naturales con probióticos y fermentados." />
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
