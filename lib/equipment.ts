/**
 * Material para empezar. Para monetizar con afiliación, añade `url` con tu enlace:
 * el botón de compra y el aviso de afiliación aparecen solos.
 */
export interface Equipment {
  name: string;
  why: string;
  usedIn: string[];
  url?: string;
}

export const EQUIPMENT: Equipment[] = [
  { name: 'Frascos de vidrio de boca ancha', why: 'De 1 a 1,5 litros. El vidrio no retiene olores y deja ver qué pasa dentro.', usedIn: ['Yogur', 'Kéfir', 'Kombucha', 'Chucrut'] },
  { name: 'Termómetro de cocina', why: 'El yogur necesita la leche a 43-46 °C: más caliente mata el cultivo.', usedIn: ['Yogur', 'Miso'] },
  { name: 'Peso de fermentación', why: 'Mantiene el repollo bajo la salmuera, que es lo que evita el moho.', usedIn: ['Chucrut', 'Miso'] },
  { name: 'Báscula de cocina', why: 'La sal se mide por peso. A ojo es la causa más común de un lote perdido.', usedIn: ['Chucrut', 'Miso'] },
  { name: 'Botellas de cierre hermético', why: 'De vidrio grueso, para la segunda fermentación con gas.', usedIn: ['Kéfir', 'Kombucha'] },
  { name: 'Colador y utensilios no metálicos', why: 'Plástico o madera para manipular gránulos y SCOBY.', usedIn: ['Kéfir', 'Kombucha'] },
  { name: 'Filtros de café y bandas elásticas', why: 'Dejan respirar el fermento y mantienen fuera a los insectos.', usedIn: ['Kéfir', 'Kombucha', 'Chucrut'] },
  { name: 'Cultivo iniciador o gránulos', why: 'Liofilizado para yogur, gránulos para kéfir y SCOBY para kombucha.', usedIn: ['Yogur', 'Kéfir', 'Kombucha'] },
];
