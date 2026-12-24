'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { NAV } from '@/lib/site';

export default function Header() {
  const pathname = usePathname() ?? '';
  const [open, setOpen] = useState(false);

  const links = (className: string) =>
    NAV.map(({ href, label }) => (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={pathname.startsWith(href) ? 'page' : undefined}
        className={`${className} decoration-col decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline`}
      >
        {label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-40 bg-lombarda text-white">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="display text-xl whitespace-nowrap" onClick={() => setOpen(false)}>
          Probióticos para todos
        </Link>
        <nav aria-label="Principal" className="hidden gap-7 md:flex">
          {links('font-medium')}
        </nav>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          className="-mr-3 min-h-11 px-3 font-semibold md:hidden"
        >
          {open ? 'Cerrar' : 'Menú'}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Principal" className="wrap flex flex-col pb-5 md:hidden">
          {links('py-3 text-xl font-medium')}
        </nav>
      )}
    </header>
  );
}
