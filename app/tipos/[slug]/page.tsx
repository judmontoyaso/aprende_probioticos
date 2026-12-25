import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AdSlot from '../../ui/AdSlot';
import Faq from '../../ui/Faq';
import PageHead from '../../ui/PageHead';
import Studies from '../../ui/Studies';
import { tiposData, tipoSlugs } from '../data';

export const dynamicParams = false;

export function generateStaticParams() {
  return tipoSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = tiposData[slug];
  if (!t) return {};
  return {
    title: t.titulo,
    description: t.descripcion,
    alternates: { canonical: `/tipos/${slug}` },
    openGraph: { images: [t.imagenPrincipal.src] },
  };
}

export default async function TypePage({ params }: Props) {
  const t = tiposData[(await params).slug];
  if (!t) notFound();
  return (
    <>
      <PageHead
        title={t.titulo}
        intro={t.descripcion}
        crumbs={[{ href: '/guias', label: 'Guías' }, { href: '/tipos', label: 'Tipos' }]}
      />
      <div className="wrap py-12">
        <div className="grid items-start gap-x-14 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          {/* Texto propio de app/tipos/data.ts, no de visitantes */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: t.introduccion }} />
          <Image src={t.imagenPrincipal.src} alt={t.imagenPrincipal.alt} width={900} height={700} preload sizes="(max-width: 768px) 92vw, 416px" className="h-auto w-full rounded-lg" />
        </div>
        <div className="prose mt-14 max-w-[70ch]">
          <h2>Características</h2>
          {t.caracteristicas.map((c) => <p key={c.titulo}><strong>{c.titulo}.</strong> {c.descripcion}</p>)}
          <h2>Para qué se ha estudiado</h2>
          {t.beneficios.map((b) => <p key={b.titulo}><strong>{b.titulo}.</strong> {b.descripcion}</p>)}
        </div>
        <section className="mt-14">
          <h2 className="text-[clamp(1.6rem,3vw,2.1rem)]">Cepas y especies</h2>
          <div className="mt-6 grid gap-x-12 md:grid-cols-2">
            {t.cepasPopulares.map((c) => (
              <div key={c.nombre} className="border-t border-linea py-6">
                <h3 className="text-xl">{c.nombre}</h3>
                <p className="mt-2">{c.descripcion}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-lombarda-claro">
                  {c.beneficios.map((b) => <li key={b}>{b}</li>)}
                </ul>
                {c.condiciones && <p className="mt-3 text-gris">Estudiada en: {c.condiciones.join(', ')}</p>}
              </div>
            ))}
          </div>
        </section>
        {t.alimentosNaturales && (
          <section className="mt-14">
            <h2 className="text-[clamp(1.6rem,3vw,2.1rem)]">Dónde se encuentra</h2>
            <div className="mt-6 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {t.alimentosNaturales.map((a) => (
                <div key={a.nombre} className="min-w-0">
                  {a.imagen && <Image src={a.imagen.src} alt={a.imagen.alt} width={640} height={480} sizes="(max-width: 640px) 92vw, 400px" className="mb-4 aspect-[4/3] h-auto w-full rounded-lg object-cover" />}
                  <h3 className="text-xl">{a.nombre}</h3>
                  <p className="mt-1">{a.descripcion}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <AdSlot />
        <div className="mt-14 space-y-14">
          <Studies items={t.estudiosRelevantes} />
          <Faq items={t.faq} />
        </div>
      </div>
    </>
  );
}
