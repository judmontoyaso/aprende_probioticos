interface Study {
  titulo: string;
  autores: string;
  año: string;
  publicacion: string;
  url?: string;
  resumen: string;
}

export default function Studies({ items }: { items: Study[] }) {
  return (
    <section>
      <h2 className="text-[clamp(1.6rem,3vw,2.1rem)]">Estudios</h2>
      <ul className="mt-5 border-t border-linea">
        {items.map((s) => (
          <li key={s.titulo} className="border-b border-linea py-5">
            <h3 className="text-xl">
              {s.url ? <a href={s.url} rel="noopener noreferrer" className="underline underline-offset-4">{s.titulo}</a> : s.titulo}
            </h3>
            <p className="mt-1 text-gris">{s.autores} ({s.año}). {s.publicacion}</p>
            <p className="mt-2 max-w-[70ch]">{s.resumen}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
