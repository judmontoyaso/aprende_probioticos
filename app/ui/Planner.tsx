'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useState, useSyncExternalStore } from 'react';
import { addHours, buildCalendar, FERMENTS, formatIngredient, formatNumber } from '@/lib/planner';

const HOUR = 3_600_000;
const noop = () => () => {};

/** Hora actual redondeada; `null` en el servidor, que no sabe la hora de quien visita. */
function useCurrentHour(): number | null {
  return useSyncExternalStore(noop, () => Math.floor(Date.now() / HOUR) * HOUR, () => null);
}

function toInputValue(date: Date): string {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

function when(date: Date, start: Date): string {
  const far = date.getTime() - start.getTime() > 60 * 24 * HOUR;
  return date.toLocaleString('es', far
    ? { day: 'numeric', month: 'long', year: 'numeric' }
    : { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
}

function elapsed(hours: number): string {
  if (hours < 48) return `A las ${hours} horas`;
  const days = Math.round(hours / 24);
  if (days >= 365) return 'Al año';
  return days > 60 ? `A los ${Math.round(days / 30)} meses` : `Día ${days}`;
}

export default function Planner({ heading, intro }: { heading: React.ReactNode; intro: string }) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const [amounts, setAmounts] = useState<Record<string, number>>({});
  const [startInput, setStartInput] = useState('');
  const hour = useCurrentHour();

  const ferment = FERMENTS[selected];
  const { base } = ferment;
  const amount = amounts[ferment.id] ?? base.start;
  const typed = startInput ? new Date(startInput) : null;
  const start = typed && !Number.isNaN(typed.getTime()) ? typed : hour === null ? null : new Date(hour);

  const download = () => {
    if (!start) return;
    const url = URL.createObjectURL(new Blob([buildCalendar(ferment, start)], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ferment.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-lombarda text-white">
      <div className="lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="px-[max(1.25rem,4vw)] pt-10 pb-12 lg:pl-[max(4vw,calc((100vw-77.5rem)/2+4vw))] lg:pr-14 lg:pt-14 lg:pb-16">
          <h1 className="text-[clamp(2.3rem,5vw,3.6rem)]">{heading}</h1>
          <p className="mt-4 max-w-xl text-lg text-rosa">{intro}</p>

          <fieldset className="mt-8">
            <legend className="font-semibold">¿Qué vas a fermentar?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {FERMENTS.map((f, i) => (
                <label
                  key={f.id}
                  className="flex min-h-11 cursor-pointer items-center rounded-lg border border-white/40 px-4 font-medium hover:border-white has-checked:border-col has-checked:bg-col has-checked:text-tinta has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-col"
                >
                  <input
                    type="radio"
                    name={`${id}-ferment`}
                    checked={i === selected}
                    onChange={() => setSelected(i)}
                    className="sr-only"
                  />
                  {f.name}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="flex justify-between font-semibold">
                {base.label}
                <output>{formatNumber(amount)} {amount <= 1 && base.unit === 'litros' ? 'litro' : base.unit}</output>
              </span>
              <input
                type="range"
                min={base.min}
                max={base.max}
                step={base.step}
                value={amount}
                onChange={(e) => setAmounts({ ...amounts, [ferment.id]: Number(e.target.value) })}
                className="mt-2 h-11 w-full accent-col"
              />
            </label>
            <label className="block">
              <span className="font-semibold">Empiezas</span>
              <input
                type="datetime-local"
                value={startInput || (start ? toInputValue(start) : '')}
                onChange={(e) => setStartInput(e.target.value)}
                className="field mt-2"
              />
            </label>
          </div>
        </div>

        <div className="relative min-h-72 lg:min-h-0">
          <Image
            key={ferment.id}
            src={ferment.image}
            alt={ferment.imageAlt}
            fill
            preload={selected === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="bg-col text-tinta" aria-live="polite">
        <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:py-12">
          <div>
            <h2 className="text-2xl">{ferment.name}, tu lote</h2>
            <ul className="mt-4 space-y-1.5">
              <li><strong>{formatNumber(amount)} {amount <= 1 && base.unit === 'litros' ? 'litro' : base.unit}</strong> de {base.ingredient}</li>
              {ferment.ingredients.map((ing) => (
                <li key={ing.name}>
                  <strong>{formatIngredient(ing, amount)}</strong> {ing.name}
                </li>
              ))}
            </ul>
            <p className="mt-4">Temperatura: <strong>{ferment.temperature}</strong></p>
          </div>
          <div>
            <h2 className="text-2xl">Listo en {ferment.ready}</h2>
            <ol className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {ferment.steps.map((step) => (
                <li key={step.hours} className="border-t-2 border-tinta pt-3">
                  <p className="font-semibold first-letter:uppercase">
                    {start ? when(addHours(start, step.hours), start) : elapsed(step.hours)}
                  </p>
                  <p className="mt-0.5"><strong>{step.title}.</strong> {step.detail}</p>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={download} className="btn">Guardar en mi calendario</button>
              <Link href={ferment.recipe} className="font-semibold underline underline-offset-4">Ver la receta completa</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
