# Probióticos Para Todos

Sitio en español para fermentar en casa y entender qué se sabe de los probióticos. Next.js, sin base de datos ni panel: **todo el contenido son archivos de este repositorio**. Publicar es cambiar un archivo y fusionar a `master`; Vercel hace el resto.

## Dónde va cada cosa

| Qué | Dónde |
| --- | --- |
| Artículo | `content/blog/<slug>.md` (el nombre del archivo es la dirección) |
| Guía principal | `content/guias/*.md` |
| Ficha de bacteria o levadura | `content/tipos/*.md` |
| Ficha de problema de salud | `content/condiciones/*.md` |
| Receta | `app/recetas/data.ts`, más su orden en `lib/recipes.ts` y, si aplica, sus tiempos en `lib/planner.ts` |
| Tienda | `app/donde-comprar/data.ts` |
| Producto con enlace de afiliado | `lib/products.ts` |
| Enlace de afiliado de una tienda | `urlAfiliado` en su ficha de `app/donde-comprar/data.ts` |
| Imagen | `public/images/`, en webp |

Las páginas, el índice, las categorías y el sitemap se generan solos. Si se borra o renombra un artículo, añade una redirección en `next.config.ts`.

## Formato de un artículo

```
---
title: Título en minúsculas, salvo nombres propios
description: Una frase con la respuesta. Sale en Google y en la lista.
image: /images/algo.webp
imageAlt: Qué se ve en la imagen
date: 2026-12-25
updated: 2027-03-01
category: digestion
featured: si
---
```

- Son líneas `clave: valor`, sin comillas. `updated` y `featured` son opcionales; solo un artículo lleva `featured`.
- Categorías: `fermentacion`, `digestion`, `salud`, `ninos`, `piel`, `animales`, `agricultura`. Están en `lib/articles.ts`.
- Markdown normal, con tablas. Sin HTML ni `#`: el título ya sale del encabezado. Los `##` forman el índice.

## Reglas de contenido

Es un sitio de salud. Un dato inventado puede hacer daño.

1. **Ninguna cifra, estudio, cita o caso sin una fuente que hayas encontrado en esta sesión.** No escribas referencias de memoria. Si no aparece la fuente, quita la afirmación.
2. Comprueba que la fuente dice eso: misma población, misma cepa, mismo resultado.
3. Orden de preferencia: revisiones Cochrane y guías médicas, metaanálisis, ensayos. Los estudios en animales o de laboratorio se presentan como tales.
4. Enlaza la fuente en la frase y repítela en `## Fuentes`.
5. Di también cuándo no funciona, cuánta certeza hay y quién debe consultar antes: embarazo, bebés, prematuros, defensas bajas, hospital.
6. Nada de «detox», «refuerza las defensas», «cura» ni promesas de peso.
7. No inventes autores, credenciales, revisiones médicas ni experiencias propias.
8. Un fermentado no es automáticamente un probiótico.
9. Al revisar un artículo, cambia `updated`. No toques `date`.

Estilo: español neutro, tuteo, frases cortas. La respuesta va en el primer párrafo. Entre 400 y 700 palabras bastan. Antes de escribir, mira que no exista ya un artículo sobre lo mismo: es mejor ampliarlo.

## Tiendas

- Cada dato sale de la web de la propia tienda (`fuente`), y `verificado` lleva el mes en que se miró, `AAAA-MM`.
- Sin web propia o sin poder comprobarla, no entra. Si cierra o deja de confirmarse, se quita.
- Revisar todas cada seis meses.

## Afiliados

- Los enlaces los crea la persona dueña del sitio en su cuenta. No inventes enlaces ni identificadores.
- El aviso y el `rel="sponsored"` los pone `app/ui/Affiliate.tsx`. No escribas enlaces de afiliado a mano dentro de un artículo.
- Una comisión no cambia lo que se dice ni mete una tienda en el directorio.

## Antes de entregar

```bash
npx tsc --noEmit && npm run lint && npm run build
```

La compilación falla si a un artículo le falta la fecha, la imagen o una categoría válida. Trabaja en una rama y abre un pull request: a `master` solo se fusiona con el visto bueno de la persona dueña.
