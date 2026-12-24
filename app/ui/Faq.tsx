import JsonLd from './JsonLd';

export default function Faq({ items }: { items: { pregunta: string; respuesta: string }[] }) {
  return (
    <section>
      <h2 id="preguntas" className="text-[clamp(1.6rem,3vw,2.1rem)]">Preguntas frecuentes</h2>
      <div className="mt-5 border-t border-linea">
        {items.map((item) => (
          <details key={item.pregunta} className="group border-b border-linea">
            <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.pregunta}
              <span aria-hidden className="text-2xl leading-none text-lombarda-claro group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-3xl pb-6">{item.respuesta}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((i) => ({
            '@type': 'Question',
            name: i.pregunta,
            acceptedAnswer: { '@type': 'Answer', text: i.respuesta },
          })),
        }}
      />
    </section>
  );
}
