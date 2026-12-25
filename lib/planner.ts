/** Cantidades y tiempos tomados de las recetas del sitio (app/recetas/data.ts). */

type Range = [min: number, max: number];

interface Ingredient {
  name: string;
  /** Cantidad por unidad de base, o fija si `fixed`. */
  amount: Range;
  /** Vacía si se cuenta por piezas. */
  unit: string;
  fixed?: boolean;
}

interface Step {
  hours: number;
  title: string;
  detail: string;
}

export interface Ferment {
  id: string;
  name: string;
  recipe: string;
  image: string;
  imageAlt: string;
  base: { label: string; unit: string; ingredient: string; min: number; max: number; step: number; start: number };
  ingredients: Ingredient[];
  temperature: string;
  ready: string;
  steps: Step[];
}

const DAY = 24;

export const FERMENTS: Ferment[] = [
  {
    id: 'yogur',
    name: 'Yogur',
    recipe: '/recetas/yogur-casero',
    image: '/images/yogurt-recetas.webp',
    imageAlt: 'Tarro de yogur casero con frutos rojos',
    base: { label: 'Leche', unit: 'litros', ingredient: 'leche entera', min: 0.5, max: 5, step: 0.5, start: 1 },
    ingredients: [{ name: 'yogur natural con cultivos vivos', amount: [2, 2], unit: 'cucharadas' }],
    temperature: '38-45 °C',
    ready: '6-12 horas',
    steps: [
      { hours: 6, title: 'Revisa la textura', detail: 'Debe estar firme y ligeramente ácido. Si te gusta así, refrigéralo.' },
      { hours: 12, title: 'A la nevera', detail: 'Es el máximo recomendado: a partir de aquí se vuelve muy ácido.' },
    ],
  },
  {
    id: 'kefir-leche',
    name: 'Kéfir de leche',
    recipe: '/recetas/kefir-leche',
    image: '/images/kefir_photo.webp',
    imageAlt: 'Vaso de kéfir de leche con gránulos en una cuchara',
    base: { label: 'Leche', unit: 'litros', ingredient: 'leche entera', min: 0.25, max: 3, step: 0.25, start: 0.5 },
    ingredients: [{ name: 'gránulos de kéfir de leche', amount: [4, 4], unit: 'cucharadas' }],
    temperature: '18-29 °C',
    ready: '18-24 horas',
    steps: [
      { hours: 12, title: 'Míralo si hace calor', detail: 'Por encima de 25 °C puede estar listo antes.' },
      { hours: 18, title: 'Prueba', detail: 'Debe haber espesado y oler ácido. Si te gusta suave, cuélalo ya.' },
      { hours: DAY, title: 'Cuela y a la nevera', detail: 'Pon los gránulos en leche nueva para el siguiente lote.' },
    ],
  },
  {
    id: 'kefir',
    name: 'Kéfir de agua',
    recipe: '/recetas/kefir-agua',
    image: '/images/kefir_recetas.webp',
    imageAlt: 'Frasco de kéfir de agua con panela y limón',
    base: { label: 'Agua', unit: 'litros', ingredient: 'agua sin cloro', min: 0.5, max: 5, step: 0.5, start: 1 },
    ingredients: [
      { name: 'gránulos de kéfir de agua', amount: [3, 4], unit: 'cucharadas' },
      { name: 'panela rallada', amount: [3, 4], unit: 'cucharadas' },
      { name: 'limón', amount: [0.5, 0.5], unit: '' },
    ],
    temperature: '20-25 °C',
    ready: '2-3 días',
    steps: [
      { hours: DAY, title: 'Primera prueba', detail: 'Si ya está burbujeante y poco dulce, puedes colarlo.' },
      { hours: 2 * DAY, title: 'Cuela y embotella', detail: 'Reserva los gránulos para el siguiente lote.' },
      { hours: 2.5 * DAY, title: 'Abre una botella', detail: 'Comprueba la presión y deja salir el gas.' },
      { hours: 3 * DAY, title: 'A la nevera', detail: 'El frío frena la fermentación y conserva el gas.' },
    ],
  },
  {
    id: 'kombucha',
    name: 'Kombucha',
    recipe: '/recetas/kombucha-casa',
    image: '/images/kombucha-recetas.webp',
    imageAlt: 'Botella y frasco de kombucha casera',
    base: { label: 'Agua', unit: 'litros', ingredient: 'agua sin cloro', min: 1, max: 6, step: 0.5, start: 1 },
    ingredients: [
      { name: 'té negro o verde', amount: [4, 4], unit: 'bolsitas' },
      { name: 'azúcar', amount: [4, 4], unit: 'cucharadas' },
      { name: 'kombucha sin pasteurizar', amount: [200, 200], unit: 'ml' },
      { name: 'SCOBY', amount: [1, 1], unit: '', fixed: true },
    ],
    temperature: '22-26 °C',
    ready: '7-14 días',
    steps: [
      { hours: 5 * DAY, title: 'Primera prueba', detail: 'Usa una pajita limpia. Buscas equilibrio entre dulce y ácido.' },
      { hours: 7 * DAY, title: 'Lista si te gusta suave', detail: 'Reserva el SCOBY y 200 ml de líquido, y embotella.' },
      { hours: 14 * DAY, title: 'Lista si te gusta intensa', detail: 'No la dejes mucho más: acabará sabiendo a vinagre.' },
    ],
  },
  {
    id: 'chucrut',
    name: 'Chucrut',
    recipe: '/recetas/chucrut-casero',
    image: '/images/churcrut-recetas.webp',
    imageAlt: 'Frasco de chucrut sobre una mesa de madera',
    base: { label: 'Repollo', unit: 'kg', ingredient: 'repollo blanco', min: 0.5, max: 10, step: 0.5, start: 2 },
    ingredients: [{ name: 'sal marina sin yodo', amount: [20, 20], unit: 'g' }],
    temperature: '20-24 °C',
    ready: '3-4 semanas',
    steps: [
      { hours: DAY, title: 'Presiona el repollo', detail: 'Tiene que quedar siempre cubierto por su propia salmuera.' },
      { hours: 3 * DAY, title: 'Presiona otra vez', detail: 'Los primeros días son los de más actividad.' },
      { hours: 21 * DAY, title: 'Primera prueba', detail: 'Ácido, agradable y todavía crujiente.' },
      { hours: 28 * DAY, title: 'A la nevera', detail: 'Retira el peso y la hoja de arriba.' },
    ],
  },
  {
    id: 'miso',
    name: 'Miso',
    recipe: '/recetas/miso-casero',
    image: '/images/miso-recetas.webp',
    imageAlt: 'Tarro de miso con soya y koji',
    base: { label: 'Soya seca', unit: 'kg', ingredient: 'soya amarilla seca', min: 0.5, max: 5, step: 0.5, start: 0.5 },
    ingredients: [
      { name: 'koji de arroz', amount: [500, 500], unit: 'g' },
      { name: 'sal marina sin refinar', amount: [250, 250], unit: 'g' },
      { name: 'líquido de cocción', amount: [400, 600], unit: 'ml' },
    ],
    temperature: '15-20 °C',
    ready: '6-12 meses',
    steps: [
      { hours: 30 * DAY, title: 'Revisa la superficie', detail: 'Retira el moho superficial si aparece.' },
      { hours: 182 * DAY, title: 'Miso joven', detail: 'Más dulce y suave. Ya se puede usar.' },
      { hours: 365 * DAY, title: 'Miso maduro', detail: 'Más oscuro, salado y complejo.' },
    ],
  },
];

const FRACTIONS: Record<string, string> = { '0.25': '¼', '0.5': '½', '0.75': '¾' };

export function formatNumber(n: number): string {
  const rounded = Math.round(n * 4) / 4;
  const whole = Math.floor(rounded);
  const fraction = FRACTIONS[String(rounded - whole)] ?? '';
  return whole === 0 && fraction ? fraction : `${whole.toLocaleString('es-ES')}${fraction && ` ${fraction}`}`;
}

export function formatIngredient(ing: Ingredient, base: number): string {
  const k = ing.fixed ? 1 : base;
  let [min, max] = [ing.amount[0] * k, ing.amount[1] * k];
  let unit = ing.unit;
  if (unit === 'g' && min >= 1000) [min, max, unit] = [min / 1000, max / 1000, 'kg'];
  if (unit === 'ml' && min >= 1000) [min, max, unit] = [min / 1000, max / 1000, 'litros'];
  if (max <= 1) unit = { cucharadas: 'cucharada', litros: 'litro' }[unit] ?? unit;
  const quantity = min === max ? formatNumber(min) : `${formatNumber(min)}-${formatNumber(max)}`;
  return unit ? `${quantity} ${unit} de` : quantity;
}

export function addHours(start: Date, hours: number): Date {
  const date = new Date(start);
  // Los días enteros se suman en el calendario para no desplazarse con el cambio de hora.
  date.setDate(date.getDate() + Math.floor(hours / DAY));
  date.setTime(date.getTime() + (hours % DAY) * 3_600_000);
  return date;
}

function icsDate(date: Date): string {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, '');
}

function icsText(text: string): string {
  return text.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
}

/** Calendario con un aviso por cada paso. */
export function buildCalendar(ferment: Ferment, start: Date, now = new Date()): string {
  const events = ferment.steps.flatMap((step, i) => {
    const at = addHours(start, step.hours);
    return [
      'BEGIN:VEVENT',
      `UID:${ferment.id}-${start.getTime()}-${i}@probioticosparatodos.com`,
      `DTSTAMP:${icsDate(now)}`,
      `DTSTART:${icsDate(at)}`,
      `DTEND:${icsDate(new Date(at.getTime() + 900_000))}`,
      `SUMMARY:${icsText(`${ferment.name}: ${step.title}`)}`,
      `DESCRIPTION:${icsText(step.detail)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${icsText(step.title)}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
    ];
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Probioticos Para Todos//Planificador//ES', ...events, 'END:VCALENDAR', ''].join('\r\n');
}
