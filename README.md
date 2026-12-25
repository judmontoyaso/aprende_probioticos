# Probióticos Para Todos

Sitio sobre fermentación casera y probióticos: recetas, planificador de lotes, guías, blog y directorio de tiendas.
Next.js (App Router) y Tailwind CSS, desplegado en Vercel. Sin base de datos: todo el contenido son archivos.

## Desarrollo

```bash
npm install
npm run dev
```

Comprobaciones antes de subir cambios: `npm run lint`, `npx tsc --noEmit` y `npm run build`.

### Variables de entorno

| Variable | Para qué |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Envío del formulario de contacto |
| `CONTACT_TO` | Correo que recibe los mensajes (opcional) |

## Dónde está cada cosa

| Quiero cambiar… | Archivo |
| --- | --- |
| Una guía o página legal | `content/guias/*.md` |
| Un artículo del blog | `content/blog/*.md` |
| Una ficha de bacteria o de problema de salud | `content/tipos/*.md`, `content/condiciones/*.md` |
| Una receta | `app/recetas/data.ts` |
| Cantidades y tiempos del planificador | `lib/planner.ts` |
| Tiendas | `app/donde-comprar/data.ts` |
| Productos y enlaces de afiliación | `lib/products.ts` |
| Colores y tipografía | `app/globals.css` |

Las imágenes van en `public/images` en WebP. Las rutas antiguas `.png` redirigen solas.

## Escribir contenido

El formato, las reglas de fuentes y lo que hay que comprobar están en [`CLAUDE.md`](CLAUDE.md), pensado para que un agente pueda escribir y mantener el sitio.
