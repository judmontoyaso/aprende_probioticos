import Link from 'next/link';
import { SITE } from '@/lib/site';
import CookiePreferences from './CookiePreferences';

const GROUPS = [
  {
    title: 'Fermentar',
    links: [
      ['/recetas', 'Recetas'],
      ['/planificador', 'Planificador de lotes'],
      ['/equipo', 'Qué necesitas para empezar'],
      ['/recursos/kefir-diary', 'El diario del kéfir (PDF)'],
      ['/donde-comprar', 'Tiendas'],
    ],
  },
  {
    title: 'Entender',
    links: [
      ['/que-son', 'Qué son los probióticos'],
      ['/beneficios', 'Beneficios'],
      ['/tipos', 'Tipos'],
      ['/como-elegir', 'Cómo elegir'],
      ['/aprende', 'Buscar estudios'],
      ['/blog/videos', 'Vídeos'],
    ],
  },
  {
    title: 'El sitio',
    links: [
      ['/sobre-nosotros', 'Sobre nosotros'],
      ['/contacto', 'Contacto'],
      ['/politica-privacidad', 'Privacidad'],
      ['/cookies', 'Cookies'],
      ['/terminos-servicio', 'Términos'],
      ['/descargo-responsabilidad', 'Descargo médico'],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="mt-auto bg-lombarda text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-3">
        {GROUPS.map((group) => (
          <div key={group.title}>
            <h2 className="text-xl">{group.title}</h2>
            <ul className="mt-3">
              {group.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap flex flex-col gap-3 pb-10 text-[0.95rem] text-rosa">
        <p className="max-w-3xl">
          La información de este sitio es educativa y no sustituye el consejo de un profesional de la salud.
        </p>
        <p className="flex flex-wrap items-center gap-x-6">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <CookiePreferences />
        </p>
      </div>
    </footer>
  );
}
