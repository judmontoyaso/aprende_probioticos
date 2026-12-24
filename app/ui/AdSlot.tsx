'use client';

import { useEffect, useRef } from 'react';
import { useConsent } from '@/lib/consent';
import { ADSENSE_CLIENT } from './Consent';

declare global {
  interface Window {
    adsbygoogle?: object[];
  }
}

/** Un único anuncio por página larga, después del contenido y solo con cookies aceptadas. */
export default function AdSlot() {
  const consent = useConsent();
  const requested = useRef(false);

  useEffect(() => {
    if (consent !== 'accepted' || requested.current) return;
    requested.current = true;
    (window.adsbygoogle ??= []).push({});
  }, [consent]);

  if (consent !== 'accepted' || process.env.NODE_ENV !== 'production') return null;

  return (
    <aside aria-label="Publicidad" className="no-print my-12">
      <p className="mb-2 text-sm text-gris">Publicidad</p>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight: 250 }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot="8878301084"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
