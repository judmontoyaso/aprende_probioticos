import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { productsForCountry } from '@/lib/products';
import { ProductList } from '../../ui/Affiliate';
import PageHead from '../../ui/PageHead';
import StoreList, { StoreCta, StoreFootnote } from '../StoreList';
import { COUNTRIES, getCountry } from '../utils';

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ pais: c.slug }));
}

type Props = { params: Promise<{ pais: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = getCountry((await params).pais);
  if (!country) return {};
  return {
    title: `Dónde comprar probióticos en ${country.name}`,
    description: `Dónde encontrar kéfir, kombucha y probióticos en ${country.name}: ${[...country.cities.map((c) => c.name), ...(country.online.length ? ['tiendas en línea'] : [])].join(', ')}.`,
    alternates: { canonical: `/donde-comprar/${country.slug}` },
  };
}

export default async function CountryPage({ params }: Props) {
  const country = getCountry((await params).pais);
  if (!country) notFound();
  return (
    <>
      <PageHead title={`Dónde comprar en ${country.name}`} crumbs={[{ href: '/donde-comprar', label: 'Tiendas' }]} />
      <div className="wrap space-y-14 py-12">
        {country.cities.map((city) => (
          <section key={city.slug}>
            <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">{city.name}</h2>
            <StoreList stores={city.stores} />
          </section>
        ))}
        {country.online.length > 0 && (
          <section id="en-linea" className="scroll-mt-24">
            <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">En línea, con envío</h2>
            <StoreList stores={country.online} />
          </section>
        )}
        <ProductList title="Material para fermentar en casa" products={productsForCountry(country.slug)} only={country.slug} />
        <StoreFootnote />
      </div>
      <StoreCta />
    </>
  );
}
