'use client';

import Link from 'next/link';
import Script from 'next/script';
import { setConsent, useConsent } from '@/lib/consent';

const GA_ID = 'G-TGGM0S4G83';
export const ADSENSE_CLIENT = 'ca-pub-4689214255850199';

/** Aviso de cookies. Analytics y AdSense solo se cargan si la persona acepta. */
export default function Consent() {
  const consent = useConsent();

  if (consent === 'accepted') {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        <Script
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
      </>
    );
  }

  if (consent !== null) return null;

  return (
    <section
      aria-label="Aviso de cookies"
      className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-linea bg-white py-4 shadow-[0_-4px_24px_rgb(38_16_29/0.12)]"
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-base">
          Usamos cookies para medir las visitas y mostrar anuncios, solo si nos dejas.{' '}
          <Link href="/cookies" className="link">Más información</Link>
        </p>
        <div className="flex gap-3">
          <button type="button" className="btn" onClick={() => setConsent('rejected')}>Rechazar</button>
          <button type="button" className="btn" onClick={() => setConsent('accepted')}>Aceptar</button>
        </div>
      </div>
    </section>
  );
}
