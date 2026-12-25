import Link from 'next/link';
import { SITE } from '@/lib/site';
import JsonLd from './JsonLd';

export interface Crumb {
  href: string;
  label: string;
}

/** Cabecera de color común a todas las páginas interiores, con su ruta de navegación. */
export default function PageHead({
  title,
  intro,
  crumbs = [],
  children,
}: {
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  const trail = [{ href: '/', label: 'Inicio' }, ...crumbs];
  return (
    <div className="bg-lombarda pt-6 pb-12 text-white md:pb-16">
      <div className="wrap">
        <nav aria-label="Ruta" className="mb-6 flex flex-wrap gap-x-2 text-[0.95rem] text-rosa">
          {trail.map((crumb) => (
            <span key={crumb.href}>
              <Link href={crumb.href} className="underline-offset-4 hover:underline">{crumb.label}</Link>
              <span aria-hidden> /</span>
            </span>
          ))}
        </nav>
        <h1 className="max-w-4xl text-[clamp(2.1rem,5vw,3.4rem)]">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-rosa">{intro}</p>}
        {children}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [...trail, { href: '', label: title }].map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.label,
            ...(c.href && { item: `${SITE.url}${c.href}` }),
          })),
        }}
      />
    </div>
  );
}
