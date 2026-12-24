import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AdSlot from '../../ui/AdSlot';
import Faq from '../../ui/Faq';
import PageHead from '../../ui/PageHead';
import Studies from '../../ui/Studies';
import { condicionesData, condicionSlugs } from '../data';

export const dynamicParams = false;

export function generateStaticParams() {
  return condicionSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = condicionesData[slug];
  if (!c) return {};
  return {
    title: c.titulo,
    description: c.descripcion,
    alternates: { canonical: `/condiciones/${slug}` },
    openGraph: { images: [c.imagenPrincipal.src] },
  };
}

export default async function ConditionPage({ params }: Props) {
  const c = condicionesData[(await params).slug];
  if (!c) notFound();
  // Textos propios de app/condiciones/data.ts, no de visitantes
  const html = c.introduccion + c.seccionesContenido.map((s) => `<h2>${s.titulo}</h2>${s.contenido}`).join('');
  return (
    <>
      <PageHead
        title={c.titulo}
        intro={c.descripcion}
        crumbs={[{ href: '/guias', label: 'Guías' }, { href: '/condiciones', label: 'Problemas de salud' }]}
      />
      <div className="wrap py-12">
        <Image src={c.imagenPrincipal.src} alt={c.imagenPrincipal.alt} width={1200} height={800} preload sizes="(max-width: 768px) 92vw, 760px" className="mb-10 h-auto w-full max-w-[48rem] rounded-lg" />
        <div className="prose max-w-[70ch]" dangerouslySetInnerHTML={{ __html: html.replace(/ class="[^"]*"/g, '') }} />
        <div className="prose mt-14 max-w-[70ch]">
          <h2>Cepas estudiadas</h2>
          {c.cepasRecomendadas.map((x) => <p key={x.nombre}><strong>{x.nombre}.</strong> {x.descripcion}</p>)}
          {c.consejo && <blockquote>{c.consejo}</blockquote>}
        </div>
        <AdSlot />
        <div className="mt-14 space-y-14">
          <Studies items={c.estudiosRelevantes} />
          <Faq items={c.faq} />
        </div>
      </div>
    </>
  );
}
