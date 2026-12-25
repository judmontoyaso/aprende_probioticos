import { slugify } from '@/lib/site';
import { tiendasData, type Tienda } from './data';

export interface City {
  name: string;
  slug: string;
  stores: Tienda[];
}

export interface Country {
  name: string;
  slug: string;
  cities: City[];
  stores: Tienda[];
}

function groupBy<T>(items: T[], key: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);
  return groups;
}

export const COUNTRIES: Country[] = [...groupBy(tiendasData, (t) => t.pais)].map(([name, stores]) => ({
  name,
  slug: slugify(name),
  stores,
  cities: [...groupBy(stores, (t) => t.ciudad)].map(([city, list]) => ({
    name: city,
    slug: slugify(city),
    stores: list,
  })),
}));

export const getCountry = (slug: string) => COUNTRIES.find((c) => c.slug === slug);
