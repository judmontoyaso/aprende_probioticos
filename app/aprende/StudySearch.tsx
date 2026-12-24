'use client';

import { useState } from 'react';
import type { Study } from '../api/crossref/route';

const TOPICS = [
  ['Intestino irritable', 'irritable bowel syndrome'],
  ['Kéfir', 'kefir'],
  ['Antibióticos', 'antibiotic-associated diarrhea'],
  ['Estado de ánimo', 'gut-brain axis mood'],
  ['Fermentados', 'fermented foods'],
];

export default function StudySearch() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [studies, setStudies] = useState<Study[] | null>(null);

  const search = async (term: string) => {
    if (!term.trim()) return;
    setState('loading');
    try {
      const res = await fetch(`/api/crossref?query=${encodeURIComponent(term)}`);
      if (!res.ok) throw new Error();
      setStudies((await res.json()).studies);
      setState('idle');
    } catch {
      setState('error');
    }
  };

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); search(query); }} className="flex max-w-2xl flex-wrap items-end gap-3">
        <label className="min-w-0 flex-1 basis-64 font-semibold">
          Tema
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Por ejemplo, kefir" maxLength={200} className="field mt-2 font-normal" />
        </label>
        <button type="submit" disabled={state === 'loading'} className="btn disabled:opacity-60">
          {state === 'loading' ? 'Buscando…' : 'Buscar'}
        </button>
      </form>
      <p className="mt-3 text-gris">La mayoría de los estudios están en inglés: en ese idioma encontrarás más.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {TOPICS.map(([label, term]) => (
          <button
            key={term}
            type="button"
            onClick={() => { setQuery(term); search(term); }}
            className="min-h-11 rounded-lg border border-[#a58d9b] px-4 font-medium hover:bg-rosa"
          >
            {label}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {state === 'error' && <p className="mt-8 font-semibold">No hemos podido consultar CrossRef. Prueba de nuevo en unos segundos.</p>}
        {studies && state !== 'error' && (
          studies.length === 0 ? (
            <p className="mt-8">No hay resultados. Prueba con otro término, mejor en inglés.</p>
          ) : (
            <ul className={`mt-10 border-t border-linea ${state === 'loading' ? 'opacity-50' : ''}`}>
              {studies.map((s) => (
                <li key={s.doi} className="border-b border-linea py-6">
                  <h2 className="max-w-3xl text-xl">
                    <a href={`https://doi.org/${encodeURI(s.doi)}`} rel="noopener noreferrer" className="underline underline-offset-4">{s.title}</a>
                  </h2>
                  <p className="mt-1 text-gris">{[s.authors, s.journal, s.year].filter(Boolean).join('. ')}</p>
                  {s.abstract && (
                    <details className="mt-2">
                      <summary className="min-h-11 py-2 font-semibold text-lombarda-claro">Leer el resumen</summary>
                      <p className="max-w-[70ch]">{s.abstract}</p>
                    </details>
                  )}
                </li>
              ))}
            </ul>
          )
        )}
      </div>
    </div>
  );
}
