export const CONTACT_TYPES = ['General', 'Colaboración', 'Contenido', 'Privacidad', 'Tienda'] as const;

export interface ContactMessage {
  nombre: string;
  email: string;
  mensaje: string;
  tipo: (typeof CONTACT_TYPES)[number];
}

const EMAIL = /^[^\s@<>(),;:"\\[\]]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

/** Devuelve el mensaje limpio, o `null` si algún campo no es válido. */
export function parseContact(body: unknown): ContactMessage | null {
  if (!body || typeof body !== 'object') return null;
  const { nombre, email, mensaje, tipo } = body as Record<string, unknown>;
  if (typeof nombre !== 'string' || typeof email !== 'string' || typeof mensaje !== 'string') return null;

  const clean = {
    // Sin saltos de línea ni caracteres de control: evita inyectar cabeceras de correo.
    nombre: nombre.replace(/\p{Cc}+/gu, ' ').trim(),
    email: email.trim(),
    mensaje: mensaje.trim(),
  };
  if (!clean.nombre || clean.nombre.length > 100) return null;
  if (clean.email.length > 254 || !EMAIL.test(clean.email)) return null;
  if (clean.mensaje.length < 5 || clean.mensaje.length > 5000) return null;

  const type = CONTACT_TYPES.find((t) => t === tipo) ?? 'General';
  return { ...clean, tipo: type };
}
