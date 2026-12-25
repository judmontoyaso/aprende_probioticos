import { NextRequest, NextResponse } from 'next/server';
import { SITE } from '@/lib/site';

export interface Study {
  doi: string;
  title: string;
  authors: string;
  year: number | null;
  journal: string;
  abstract: string;
}

interface CrossRefItem {
  DOI: string;
  title?: string[];
  author?: { given?: string; family?: string }[];
  published?: { 'date-parts'?: number[][] };
  'container-title'?: string[];
  abstract?: string;
}

/** Los resúmenes llegan de editoriales externas con etiquetas JATS/HTML: se devuelven como texto. */
function toPlainText(markup: string): string {
  return markup
    .replace(/<[^>]*>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Busca artículos de revista en CrossRef sobre el tema pedido y probióticos. */
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('query')?.trim().slice(0, 200);
  if (!query) {
    return NextResponse.json({ error: 'Falta el término de búsqueda' }, { status: 400 });
  }

  const params = new URLSearchParams({
    'query.bibliographic': `${query} probiotic`,
    filter: 'type:journal-article',
    rows: '10',
    select: 'DOI,title,author,published,container-title,abstract',
  });

  try {
    const response = await fetch(`https://api.crossref.org/works?${params}`, {
      headers: { 'User-Agent': `ProbioticosParaTodos/2.0 (${SITE.url}; mailto:${SITE.email})` },
      signal: AbortSignal.timeout(9000),
      next: { revalidate: 86400 },
    });
    if (!response.ok) throw new Error(`CrossRef respondió ${response.status}`);
    const data: { message: { items: CrossRefItem[] } } = await response.json();

    const studies: Study[] = data.message.items
      .filter((item) => item.title?.[0])
      .map((item) => {
        const authors = (item.author ?? []).map((a) => `${a.given ?? ''} ${a.family ?? ''}`.trim()).filter(Boolean);
        return {
          doi: item.DOI,
          title: toPlainText(item.title![0]),
          authors: authors.length > 3 ? `${authors.slice(0, 3).join(', ')} y otros` : authors.join(', '),
          year: item.published?.['date-parts']?.[0]?.[0] ?? null,
          journal: toPlainText(item['container-title']?.[0] ?? ''),
          abstract: toPlainText(item.abstract ?? '').slice(0, 1200),
        };
      });
    return NextResponse.json({ studies });
  } catch (error) {
    console.error('Error de CrossRef:', error);
    return NextResponse.json({ error: 'No se pudo consultar CrossRef' }, { status: 502 });
  }
}
