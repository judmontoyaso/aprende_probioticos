# Probióticos Para Todos

Sitio sobre fermentación casera y probióticos: recetas, planificador de lotes, guías, blog y directorio de tiendas.
Next.js (App Router), Tailwind CSS y Supabase, desplegado en Vercel.

## Desarrollo

```bash
npm install
npm run dev
```

Comprobaciones antes de subir cambios: `npm run lint`, `npx tsc --noEmit` y `npm run build`.

### Variables de entorno

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública de Supabase |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Envío del formulario de contacto |
| `CONTACT_TO` | Correo que recibe los mensajes (opcional) |

## Dónde está cada cosa

| Quiero cambiar… | Archivo |
| --- | --- |
| Una guía o página legal | `content/guias/*.md` |
| Un artículo fijo del blog | `content/blog/*.md` |
| Los demás artículos | `/admin` (se guardan en Supabase; formato en `docs/escribir-articulos.md`) |
| Una receta | `app/recetas/data.ts` |
| Cantidades y tiempos del planificador | `lib/planner.ts` |
| Tiendas | `app/donde-comprar/data.ts` |
| Material y enlaces de afiliación | `lib/equipment.ts` |
| Colores y tipografía | `app/globals.css` |

Las imágenes van en `public/images` en WebP. Las rutas antiguas `.png` redirigen solas.

## Administración

El acceso a `/admin` usa Supabase Auth con el rol `admin`. La preparación está explicada en la cabecera de
`supabase/security.sql`, que además deja la base de datos cerrada a escrituras públicas.
