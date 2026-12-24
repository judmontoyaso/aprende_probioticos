import Link from 'next/link';
import type { Tienda } from './data';

function Store({ store }: { store: Tienda }) {
  const site = store.urlProbioticos ?? store.web;
  return (
    <li className="grid gap-x-10 gap-y-4 border-t border-linea py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_11rem]">
      <div>
        <h3 className="text-[1.4rem]">{store.nombre}</h3>
        <p className="mt-1">{store.direccion}</p>
        {store.horarios && <p className="mt-1 text-gris">{store.horarios}</p>}
        {store.telefono && <p className="mt-1 text-gris">Tel. {store.telefono}</p>}
      </div>
      <div>
        <p>{store.tiposProbioticos.join(', ')}</p>
        {store.marcas && <p className="mt-1 text-gris">Marcas: {store.marcas.join(', ')}</p>}
        <p className="mt-1 text-gris">{store.ventaOnline ? 'Vende también en línea' : 'Solo en tienda'}</p>
      </div>
      {site && <a href={site} rel="noopener noreferrer" className="btn self-start">Ver tienda</a>}
    </li>
  );
}

export default function StoreList({ stores }: { stores: Tienda[] }) {
  return (
    <ul className="mt-5 border-b border-linea">
      {stores.map((s) => <Store key={`${s.nombre}-${s.direccion}`} store={s} />)}
    </ul>
  );
}

export function StoreFootnote() {
  return (
    <p className="mt-10 max-w-2xl text-gris">
      Datos recogidos de fuentes públicas en septiembre de 2024. Los horarios pueden haber cambiado: confírmalos con la
      tienda antes de ir.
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
