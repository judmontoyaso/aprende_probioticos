import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { categoryLabel, listArticles } from '@/lib/articles';
import { RECIPES } from '@/lib/recipes';
import Card from './ui/Card';
import Planner from './ui/Planner';
import { COUNTRIES } from './donde-comprar/utils';

export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: '/' } };

const GUIDES = [
  { href: '/que-son', title: 'Qué son los probióticos', text: 'Y en qué se diferencian de cualquier otra bacteria.' },
  { href: '/beneficios', title: 'Para qué sirven', text: 'Qué está bien estudiado y qué todavía no.' },
  { href: '/tipos', title: 'Tipos y cepas', text: 'Por qué el apellido de la bacteria importa.' },
  { href: '/como-elegir', title: 'Cómo elegir uno', text: 'Qué mirar en la etiqueta antes de pagar.' },
];

export default async function Home() {
  const articles = (await listArticles()).slice(0, 3);

  return (
    <>
      <Planner
        heading="Fermenta en casa y acierta a la primera"
        intro="Elige qué quieres preparar y cuánto. Te damos las cantidades y te decimos cuándo probarlo."
      />

      <section className="wrap py-16 md:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-[clamp(1.9rem,4vw,2.7rem)]">Recetas paso a paso</h2>
          <Link href="/recetas" className="link">Ver todas</Link>
        </div>
        <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {RECIPES.map((r) => (
            <Card
              key={r.slug}
              href={`/recetas/${r.slug}`}
              image={r.imagenPrincipal.src}
              imageAlt={r.imagenPrincipal.alt}
              title={r.titulo}
              meta={`${r.tiempoPreparacion}, dificultad ${r.dificultad.toLowerCase()}`}
            />
          ))}
        </div>
      </section>

      <section className="bg-rosa">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:py-16">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,2.7rem)]">El diario del kéfir</h2>
            <p className="mt-4 max-w-xl text-lg">
              Un cuaderno de 15 páginas para imprimir: anota cada lote, compara resultados y prueba cinco recetas con
              kéfir. Gratis y sin dejar tu correo.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="/kefir_diary.pdf" download="Diario-del-Kefir.pdf" className="btn">Descargar PDF</a>
              <Link href="/recursos/kefir-diary" className="link">Ver qué incluye</Link>
            </div>
          </div>
          <Image
            src="/images/kefir-diary-portada.webp"
            alt="Portada de El diario del kéfir"
            width={910}
            height={1287}
            sizes="320px"
            className="mx-auto h-auto w-56 -rotate-3 rounded shadow-xl md:w-full"
          />
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <h2 className="text-[clamp(1.9rem,4vw,2.7rem)]">Entiende lo que comes</h2>
        <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
          {GUIDES.map((g) => (
            <li key={g.href} className="border-t border-linea">
              <Link href={g.href} className="group block py-6">
                <span className="display text-[1.6rem] decoration-2 underline-offset-4 group-hover:underline">{g.title}</span>
                <span className="mt-1 block text-gris">{g.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-[clamp(1.9rem,4vw,2.7rem)]">Del blog</h2>
          <Link href="/blog" className="link">Ver todos</Link>
        </div>
        <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Card illustrated key={a.slug} href={`/blog/${a.slug}`} image={a.image} imageAlt={a.imageAlt} title={a.title} meta={categoryLabel(a.category)} />
          ))}
        </div>
      </section>

      <section className="bg-col">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-12">
          <h2 className="max-w-md text-[clamp(1.7rem,3.5vw,2.3rem)]">¿Prefieres comprarlo hecho?</h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {COUNTRIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/donde-comprar/${c.slug}`} className="font-semibold underline underline-offset-4">
                  Tiendas en {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
