import type { Metadata, Viewport } from 'next';
import { Figtree, Young_Serif } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';
import Consent from './ui/Consent';
import Footer from './ui/Footer';
import Header from './ui/Header';
import JsonLd from './ui/JsonLd';

const figtree = Figtree({ variable: '--font-figtree', subsets: ['latin', 'latin-ext'] });
const young = Young_Serif({ variable: '--font-young', weight: '400', subsets: ['latin', 'latin-ext'] });

const description =
  'Recetas de yogur, kéfir, kombucha y chucrut con un planificador de lotes, y guías claras sobre probióticos.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: fermenta en casa`, template: `%s | ${SITE.name}` },
  description,
  openGraph: {
    siteName: SITE.name,
    locale: 'es_ES',
    type: 'website',
    images: ['/images/probiotic_foods.webp'],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/las-bacterias-intestinales.ico' },
};

export const viewport: Viewport = { themeColor: '#4b1238' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${figtree.variable} ${young.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:bg-col focus:p-4 focus:text-tinta">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <Consent />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/images/logo_transparente.webp`, email: SITE.email },
              { '@type': 'WebSite', '@id': `${SITE.url}/#web`, name: SITE.name, url: SITE.url, inLanguage: 'es', publisher: { '@id': `${SITE.url}/#org` } },
            ],
          }}
        />
      </body>
    </html>
  );
}
