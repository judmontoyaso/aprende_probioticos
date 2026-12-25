import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import { parseContact } from '@/lib/contact';

export const config = { api: { bodyParser: { sizeLimit: '16kb' } } };

// Límite por instancia: frena ráfagas, no sustituye a un límite global en Vercel.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: NextApiRequest): string {
  const real = req.headers['x-real-ip'];
  return (Array.isArray(real) ? real[0] : real) ?? req.socket.remoteAddress ?? 'desconocida';
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Método no permitido' });
  }
  // Exigir JSON obliga a una comprobación CORS previa desde otros sitios.
  if (!req.headers['content-type']?.startsWith('application/json')) {
    return res.status(415).json({ ok: false, error: 'Formato no admitido' });
  }
  if (isRateLimited(clientIp(req))) {
    return res.status(429).json({ ok: false, error: 'Demasiados mensajes. Espera unos minutos.' });
  }
  // Campo trampa: las personas no lo ven; si llega relleno, es un bot.
  if (req.body?.web) {
    return res.status(200).json({ ok: true });
  }

  const message = parseContact(req.body);
  if (!message) {
    return res.status(400).json({ ok: false, error: 'Revisa los campos del formulario.' });
  }

  const port = Number(process.env.SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    disableFileAccess: true,
    disableUrlAccess: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    // Solo texto plano: nada de lo que escribe el visitante se interpreta como HTML.
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_TO || process.env.SMTP_USER,
      replyTo: message.email,
      subject: `Nuevo mensaje de contacto (${message.tipo})`,
      text: `Nombre: ${message.nombre}\nEmail: ${message.email}\nTipo: ${message.tipo}\n\n${message.mensaje}`,
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Error al enviar correo:', error);
    return res.status(500).json({ ok: false, error: 'No se pudo enviar el correo.' });
  }
}
