import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import LongRead from '../ui/LongRead';
import PageHead from '../ui/PageHead';
import StudySearch from './StudySearch';

export const metadata: Metadata = {
  title: 'Buscar estudios sobre probióticos',
  description: 'Busca artículos científicos sobre probióticos y aprende a leerlos con criterio.',
  alternates: { canonical: '/aprende' },
};

const guide = readFileSync(path.join(process.cwd(), 'content/leer-estudios.md'), 'utf8');

export default function StudiesPage() {
  return (
    <>
      <PageHead title="Buscar estudios" intro="Consulta artículos de revistas científicas sobre probióticos en el catálogo abierto CrossRef." crumbs={[{ href: '/guias', label: 'Guías' }]} />
      <div className="wrap py-12"><StudySearch /></div>
      <div className="border-t border-linea"><LongRead source={guide} format="md" /></div>
    </>
  );
}
