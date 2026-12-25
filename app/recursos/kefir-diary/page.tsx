import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHead from '../../ui/PageHead';

export const metadata: Metadata = {
  title: 'El diario del kéfir: cuaderno gratis en PDF',
  description: 'Cuaderno imprimible para registrar tus lotes de kéfir, con instrucciones y cinco recetas. Descarga gratuita.',
  alternates: { canonical: '/recursos/kefir-diary' },
  openGraph: { images: ['/images/kefir-diary-portada.webp'] },
};

const CONTENTS = [
  ['Fichas de lote', 'Tipo de leche, cantidad de granos, temperatura, horas de fermentación y resultado.'],
  ['Instrucciones', 'Cómo fermentar granos de kéfir, desde la preparación hasta la cata.'],
  ['Cinco recetas', 'Bizcocho de limón, ceviche de mango, pollo marinado, aderezo estilo César y arepas de maíz.'],
  ['Puntuación', 'Acidez, cremosidad y efervescencia, para saber qué lote repetir.'],
  ['Notas', 'Burbujas, separación del suero, olor y todo lo que observes.'],
  ['Tus recetas', 'Tres páginas en blanco para las tuyas.'],
];

export default function KefirDiaryPage() {
  return (
    <>
      <PageHead
        title="El diario del kéfir"
        intro="Un cuaderno de 15 páginas para imprimir y anotar cada lote. Gratis y sin dejar tu correo."
        crumbs={[{ href: '/recetas', label: 'Recetas' }]}
      >
        <a href="/kefir_diary.pdf" download="Diario-del-Kefir.pdf" className="btn btn-col mt-7">Descargar PDF (10 MB)</a>
      </PageHead>
      <div className="wrap grid items-start gap-x-16 gap-y-12 py-14 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <Image
          src="/images/kefir-diary-portada.webp"
          alt="Portada de El diario del kéfir, con un tarro de kéfir, un plátano y un mango"
          width={910}
          height={1287}
          preload
          sizes="(max-width: 768px) 92vw, 352px"
          className="h-auto w-full rounded border border-linea shadow-lg"
        />
        <div>
          <h2 className="text-[clamp(1.7rem,3.5vw,2.3rem)]">Qué incluye</h2>
          <dl className="mt-5 border-t border-linea">
            {CONTENTS.map(([name, text]) => (
              <div key={name} className="border-b border-linea py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-semibold">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8">
            Empieza por la receta de <Link href="/recetas/kefir-leche" className="link">kéfir de leche</Link>. ¿Sin
            lácteos? Prueba el <Link href="/recetas/kefir-agua" className="link">kéfir de agua con panela</Link>. Y
            calcula tu lote con el <Link href="/planificador" className="link">planificador</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
