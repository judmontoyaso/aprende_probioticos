import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageHead from '../../../ui/PageHead';
import StoreList, { StoreCta, StoreFootnote } from '../../StoreList';
import { COUNTRIES, getCountry } from '../../utils';

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.flatMap((c) => c.cities.map((city) => ({ pais: c.slug, ciudad: city.slug })));
}

type Props = { params: Promise<{ pais: string; ciudad: string }> };

const find = async (params: Props['params']) => {
  const { pais, ciudad } = await params;
  const country = getCountry(pais);
  const city = country?.cities.find((c) => c.slug === ciudad);
  return country && city ? { country, city } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { country, city } = found;
  return {
    title: `Dónde comprar probióticos en ${city.name}`,
    description: `Tiendas con probióticos y fermentados en ${city.name}, ${country.name}: direcciones, horarios y qué vende cada una.`,
    alternates: { canonical: `/donde-comprar/${country.slug}/${city.slug}` },
  };
}

export default async function CityPage({ params }: Props) {
  const found = await find(params);
  if (!found) notFound();
  const { country, city } = found;
  return (
    <>
      <PageHead
        title={`Dónde comprar en ${city.name}`}
        crumbs={[{ href: '/donde-comprar', label: 'Tiendas' }, { href: `/donde-comprar/${country.slug}`, label: country.name }]}
      />
      <div className="wrap py-8">
        <StoreList stores={city.stores} />
        {country.online.length > 0 && (
          <p className="mt-10 text-lg">
            ¿No te queda cerca?{' '}
            <Link href={`/donde-comprar/${country.slug}#en-linea`} className="link">Tiendas en línea que envían en {country.name}</Link>.
          </p>
        )}
        <StoreFootnote />
      </div>
      <StoreCta />
    </>
  );
}
