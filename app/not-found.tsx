import Link from 'next/link';
import PageHead from './ui/PageHead';

export default function NotFound() {
  return (
    <>
      <PageHead title="Esta página no existe" intro="Puede que el enlace sea antiguo o que se haya movido." />
      <div className="wrap flex flex-wrap gap-4 py-12">
        <Link href="/recetas" className="btn">Ver recetas</Link>
        <Link href="/blog" className="btn">Ir al blog</Link>
      </div>
    </>
  );
}
