'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { CONTACT_TYPES } from '@/lib/contact';

const LABELS: Record<(typeof CONTACT_TYPES)[number], string> = {
  General: 'Una pregunta',
  Colaboración: 'Colaborar o anunciarme',
  Contenido: 'Una corrección o sugerencia',
  Privacidad: 'Mis datos y privacidad',
  Tienda: 'Añadir una tienda al directorio',
};

export default function ContactForm() {
  const requested = useSearchParams()?.get('tipo');
  const initial = CONTACT_TYPES.find((t) => t === requested) ?? 'General';
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (data.ok) form.reset();
      setStatus(data.ok ? { ok: true, text: 'Mensaje enviado. Gracias por escribir.' } : { ok: false, text: data.error });
    } catch {
      setStatus({ ok: false, text: 'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <label className="block font-semibold">
        ¿De qué se trata?
        <select name="tipo" defaultValue={initial} className="field mt-2 font-normal">
          {CONTACT_TYPES.map((t) => <option key={t} value={t}>{LABELS[t]}</option>)}
        </select>
      </label>
      <label className="block font-semibold">
        Nombre
        <input name="nombre" autoComplete="name" required maxLength={100} className="field mt-2 font-normal" />
      </label>
      <label className="block font-semibold">
        Correo
        <input name="email" type="email" autoComplete="email" required maxLength={254} className="field mt-2 font-normal" />
      </label>
      <label className="block font-semibold">
        Mensaje
        <textarea name="mensaje" required minLength={5} maxLength={5000} rows={6} className="field mt-2 font-normal" />
      </label>
      {/* Trampa para bots: oculta a las personas y a los lectores de pantalla */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>Web<input name="web" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="text-gris">
        Usaremos tus datos solo para responderte. Más detalles en la{' '}
        <Link href="/politica-privacidad" className="link">política de privacidad</Link>.
      </p>
      <button type="submit" disabled={sending} className="btn disabled:opacity-60">
        {sending ? 'Enviando…' : 'Enviar mensaje'}
      </button>
      <p role="status" className={`font-semibold ${status && !status.ok ? 'text-red-800' : ''}`}>{status?.text}</p>
    </form>
  );
}
