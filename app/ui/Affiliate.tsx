import { LINK_COUNTRIES, type LinkCountry, type Product } from '@/lib/products';

export function AffiliateNotice() {
  return (
    <p className="max-w-2xl rounded-lg bg-rosa px-5 py-4">
      Los enlaces de compra son de afiliación: si compras a través de ellos recibimos una comisión, sin coste para ti.
    </p>
  );
}

/** Botones de compra de un producto, uno por país. Con `only`, solo el de ese país. */
export function BuyLinks({ product, only }: { product: Product; only?: string }) {
  const links = Object.entries(product.links ?? {}).filter(([country]) => !only || country === only);
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2 self-start">
      {links.map(([country, url]) => (
        <li key={country}>
          <a href={url} rel="sponsored noopener noreferrer" className="btn" aria-label={`Comprar ${product.name.toLowerCase()} en ${LINK_COUNTRIES[country as LinkCountry]}`}>
            {only ? 'Comprar' : LINK_COUNTRIES[country as LinkCountry]}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Lista de productos con enlace. No muestra nada si no hay ninguno. */
export function ProductList({ title, products, only }: { title: string; products: Product[]; only?: string }) {
  if (products.length === 0) return null;
  return (
    <section>
      <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">{title}</h2>
      <div className="mt-5"><AffiliateNotice /></div>
      <ul className="mt-6 border-t border-linea">
        {products.map((p) => (
          <li key={p.name} className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-b border-linea py-5">
            <div className="max-w-xl">
              <h3 className="text-xl">{p.name}</h3>
              <p className="mt-1">{p.why}</p>
            </div>
            <BuyLinks product={p} only={only} />
          </li>
        ))}
      </ul>
    </section>
  );
}
