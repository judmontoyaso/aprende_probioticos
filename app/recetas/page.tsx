import type { Metadata } from 'next';
import Link from 'next/link';
import { RECIPES } from '@/lib/recipes';
import Card from '../ui/Card';
import PageHead from '../ui/PageHead';

export const metadata: Metadata = {
  title: 'Recetas de alimentos fermentados caseros',
  description: 'Yogur, kéfir de leche y de agua, kombucha, chucrut y miso caseros, con cantidades, tiempos y fotos de cada paso.',
  alternates: { canonical: '/recetas' },
  openGraph: { images: ['/images/hero-recetas.webp'] },
};

export default function RecipesPage() {
  return (
    <>
      <PageHead title="Recetas de fermentados" intro="Ordenadas de la más fácil a la que pide más paciencia.">
        <p className="mt-7 flex flex-wrap gap-3">
          <Link href="/planificador" className="btn btn-col">Planificar un lote</Link>
          <Link href="/equipo" className="btn border border-white/50">Qué necesitas</Link>
        </p>
      </PageHead>
      <div className="wrap grid gap-x-7 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {RECIPES.map((r, i) => (
          <Card
            key={r.slug}
            href={`/recetas/${r.slug}`}
            image={r.imagenPrincipal.src}
            imageAlt={r.imagenPrincipal.alt}
            title={r.titulo}
            meta={`${r.tiempoPreparacion}, dificultad ${r.dificultad.toLowerCase()}`}
            text={r.descripcion}
            priority={i === 0}
          />
        ))}
      </div>
    </>
  );
}
