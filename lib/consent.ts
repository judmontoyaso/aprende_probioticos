'use client';

import { useSyncExternalStore } from 'react';

export type Consent = 'accepted' | 'rejected' | null;

const KEY = 'cookieConsent';
const EVENT = 'consent-change';

function read(): Consent {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch {
    return 'rejected';
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export function setConsent(value: Consent) {
  const before = read();
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    // Sin almacenamiento disponible: se queda como rechazado.
  }
  window.dispatchEvent(new Event(EVENT));
  // Los scripts ya cargados no se pueden descargar: al retirar el permiso, se recarga.
  if (before === 'accepted' && value !== 'accepted') window.location.reload();
}

/** `undefined` mientras se renderiza en el servidor. */
export function useConsent(): Consent | undefined {
  return useSyncExternalStore<Consent | undefined>(subscribe, read, () => undefined);
}
