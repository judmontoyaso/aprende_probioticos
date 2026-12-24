'use client';

import { setConsent } from '@/lib/consent';

export default function CookiePreferences() {
  return (
    <button type="button" onClick={() => setConsent(null)} className="min-h-11 underline underline-offset-4">
      Preferencias de cookies
    </button>
  );
}
