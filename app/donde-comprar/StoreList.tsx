import Link from 'next/link';
import type { Tienda } from './data';

function checked(month: string): string {
  return new Date(`${month}-15T12:00:00Z`).toLocaleDateString('es', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function Store({ store }: { store: Tienda }) {
  return (
    <li className="grid gap-x-10 gap-y-4 border-t border-linea py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_11rem]">
      <div>
        <h3 className="text-[1.4rem]">{store.nombre}</h3>
        {store.direccion && <p className="mt-1">{store.direccion}</p>}
        {store.horarios && <p className="mt-1 text-gris">{store.horarios}</p>}
        {store.telefono && <p className="mt-1 text-gris">Tel. {store.telefono}</p>}
      </div>
      <div>
        <p>{store.productos}</p>
        {store.nota && <p className="mt-1 text-gris">{store.nota}</p>}
        <p className="mt-1 text-[0.95rem] text-gris">
          <a href={store.fuente} rel="noopener noreferrer" className="underline underline-offset-4">Comprobado</a> en {checked(store.verificado)}
        </p>
      </div>
      <div>
        <a
          href={store.urlAfiliado ?? store.web}
          rel={store.urlAfiliado ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
          aria-label={`Ver la web de ${store.nombre}`}
          className="btn w-full"
        >
          Ver tienda
        </a>
        {store.urlAfiliado && (
          <p className="mt-2 text-[0.95rem] text-gris">Enlace de afiliado: si compras, recibimos una comisión, sin coste para ti.</p>
        )}
      </div>
    </li>
  );
}

export default function StoreList({ stores }: { stores: Tienda[] }) {
  return (
    <ul className="mt-5 border-b border-linea">
      {stores.map((s) => <Store key={s.nombre} store={s} />)}
    </ul>
  );
}

export function StoreFootnote() {
  return (
    <p className="mt-10 max-w-2xl text-gris">
      Cada ficha enlaza la página de la que salen sus datos y dice cuándo la comprobamos. Los horarios cambian,
      sobre todo en festivos: confírmalos antes de ir.
    </p>
  );
}

/** Captación de tiendas: la vía de ingresos del directorio. */
export function StoreCta() {
  return (
    <section className="bg-col">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-12">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">¿Tienes una tienda o haces fermentados?</h2>
          <p className="mt-2 text-lg">Cuéntanos qué vendes y dónde, y lo añadimos al directorio.</p>
        </div>
        <Link href="/contacto?tipo=Tienda" className="btn">Añadir mi tienda</Link>
      </div>
    </section>
  );
}
