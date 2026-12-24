import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SITE } from '@/lib/site';
import Faq from '../ui/Faq';
import PageHead from '../ui/PageHead';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Escríbenos para preguntar, corregir un dato, colaborar o añadir una tienda al directorio.',
  alternates: { canonical: '/contacto' },
};

const FAQ = [
  { pregunta: '¿Respondéis consultas médicas?', respuesta: 'No. El contenido es educativo. Para cualquier duda sobre tu salud, consulta con un profesional que pueda valorar tu caso.' },
  { pregunta: '¿Recomendáis marcas concretas?', respuesta: 'No. Explicamos qué cepas se han estudiado y en qué fijarte al elegir.' },
  { pregunta: '¿Aceptáis colaboraciones?', respuesta: 'Sí, con profesionales, tiendas y productores de fermentados. Elige "Colaborar o anunciarme" en el formulario y cuéntanos tu idea.' },
];

export default function ContactPage() {
  return (
    <>
      <PageHead title="Escríbenos" intro="Preguntas, correcciones, tiendas o propuestas." />
      <div className="wrap grid gap-x-20 gap-y-14 py-12 lg:grid-cols-2">
        <div>
          <Suspense><ContactForm /></Suspense>
          <p className="mt-8">También puedes escribir a <a href={`mailto:${SITE.email}`} className="link">{SITE.email}</a>.</p>
        </div>
        <Faq items={FAQ} />
      </div>
    </>
  );
}
