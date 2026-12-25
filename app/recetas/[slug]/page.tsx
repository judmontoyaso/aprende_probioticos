import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FERMENTS } from '@/lib/planner';
import { productsForRecipe } from '@/lib/products';
import { RECIPES } from '@/lib/recipes';
import { SITE } from '@/lib/site';
import AdSlot from '../../ui/AdSlot';
import { ProductList } from '../../ui/Affiliate';
import Card from '../../ui/Card';
import Faq from '../../ui/Faq';
import JsonLd from '../../ui/JsonLd';
import PageHead from '../../ui/PageHead';

export const dynamicParams = false;

export function generateStaticParams() {
  return RECIPES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props['params']) => {
  const { slug } = await params;
  return RECIPES.find((r) => r.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await find(params);
  if (!r) return {};
  return {
    title: r.titulo,
    description: r.descripcion,
    alternates: { canonical: `/recetas/${r.slug}` },
    openGraph: { type: 'article', images: [r.imagenPrincipal.src] },
  };
}

export default async function RecipePage({ params }: Props) {
  const r = await find(params);
  if (!r) notFound();
  const planned = FERMENTS.some((f) => f.recipe === `/recetas/${r.slug}`);
  const others = RECIPES.filter((o) => o.slug !== r.slug).slice(0, 3);

  return (
    <>
      <PageHead title={r.titulo} intro={r.descripcion} crumbs={[{ href: '/recetas', label: 'Recetas' }]}>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
          {[['Tiempo', r.tiempoPreparacion], ['Dificultad', r.dificultad], ['Porciones', r.porciones]].map(([k, v]) => (
            <div key={k}>
              <dt className="text-rosa">{k}</dt>
              <dd className="display text-[1.6rem]">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHead>

      <div className="wrap grid gap-x-16 gap-y-12 py-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <aside className="self-start rounded-lg bg-rosa px-6 py-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <h2 className="text-2xl">Ingredientes</h2>
          <ul className="mt-4 space-y-3">
            {r.ingredientes.map((i) => (
              <li key={i.nombre}>
                <strong>{i.cantidad}</strong> de {i.nombre}
                {i.nota && <span className="block text-[0.95rem] text-gris">{i.nota}</span>}
              </li>
            ))}
          </ul>
          {planned && (
            <Link href="/planificador" className="btn mt-6 w-full">Ajustar cantidades y fechas</Link>
          )}
          {r.materialesRequeridos && (
            <>
              <h2 className="mt-8 text-2xl">Material</h2>
              <ul className="mt-4 space-y-1.5">
                {r.materialesRequeridos.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <Link href="/equipo" className="link mt-4 inline-block">Para qué sirve cada cosa</Link>
            </>
          )}
        </aside>

        <div className="min-w-0">
          <Image
            src={r.imagenPrincipal.src}
            alt={r.imagenPrincipal.alt}
            width={1200}
            height={800}
            preload
            sizes="(max-width: 1024px) 92vw, 760px"
            className="aspect-[3/2] h-auto w-full rounded-lg object-cover"
          />
          {/* Texto propio de app/recetas/data.ts, no de visitantes */}
          <div className="prose mt-8 max-w-[70ch]" dangerouslySetInnerHTML={{ __html: r.introduccion }} />

          <h2 className="mt-14 text-[clamp(1.7rem,3.5vw,2.3rem)]">Preparación</h2>
          <ol className="mt-6 space-y-10">
            {r.instrucciones.map((step, i) => (
              <li key={step.paso} id={`paso-${i + 1}`} className="grid gap-x-8 gap-y-4 border-t border-linea pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
                <div>
                  <h3 className="text-[1.4rem]">{i + 1}. {step.paso}</h3>
                  <p className="mt-2">{step.descripcion}</p>
                </div>
                {step.imagen && (
                  <Image
                    src={step.imagen.src}
                    alt={step.imagen.alt}
                    width={640}
                    height={480}
                    sizes="(max-width: 768px) 92vw, 256px"
                    className="aspect-[4/3] h-auto w-full rounded-lg object-cover"
                  />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-14 empty:hidden"><ProductList title="Material para esta receta" products={productsForRecipe(r.slug)} /></div>
          <AdSlot />

          <div className="prose mt-14 max-w-[70ch]">
            {r.consejos && (<><h2>Consejos</h2><ul>{r.consejos.map((c) => <li key={c}>{c}</li>)}</ul></>)}
            {r.variaciones && (
              <>
                <h2>Variaciones</h2>
                {r.variaciones.map((v) => <p key={v.titulo}><strong>{v.titulo}.</strong> {v.descripcion}</p>)}
              </>
            )}
            <h2>Qué aporta</h2>
            {r.beneficios.map((b) => <p key={b.titulo}><strong>{b.titulo}.</strong> {b.descripcion}</p>)}
            <h2>Microorganismos presentes</h2>
            {r.probioticosPresentes.map((p) => <p key={p.nombre}><strong>{p.nombre}.</strong> {p.descripcion}</p>)}
            {r.notas && <blockquote>{r.notas}</blockquote>}
          </div>
          <div className="mt-14"><Faq items={r.faq} /></div>
        </div>
      </div>

      <section className="wrap pb-16">
        <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">Sigue fermentando</h2>
        <div className="mt-7 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <Card key={o.slug} href={`/recetas/${o.slug}`} image={o.imagenPrincipal.src} imageAlt={o.imagenPrincipal.alt} title={o.titulo} meta={o.tiempoPreparacion} />
          ))}
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Recipe',
          name: r.titulo,
          description: r.descripcion,
          image: [`${SITE.url}${r.imagenPrincipal.src}`],
          datePublished: r.fechaPublicacion,
          author: { '@type': 'Organization', name: SITE.name },
          recipeYield: `${r.porciones} porciones`,
          recipeIngredient: r.ingredientes.map((i) => `${i.cantidad} de ${i.nombre}`),
          recipeInstructions: r.instrucciones.map((s, i) => ({
            '@type': 'HowToStep',
            name: s.paso,
            text: s.descripcion,
            url: `${SITE.url}/recetas/${r.slug}#paso-${i + 1}`,
          })),
        }}
      />
    </>
  );
}
