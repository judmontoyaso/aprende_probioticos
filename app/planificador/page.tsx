import type { Metadata } from 'next';
import Planner from '../ui/Planner';

export const metadata: Metadata = {
  title: 'Planificador de fermentos: cantidades y fechas',
  description:
    'Calcula ingredientes y fechas para tu lote de yogur, kéfir de agua, kombucha, chucrut o miso, y guarda los avisos en tu calendario.',
  alternates: { canonical: '/planificador' },
};

export default function PlannerPage() {
  return (
    <>
      <Planner
        heading="Planificador de fermentos"
        intro="Ajusta la cantidad y la hora de inicio. Las cantidades cambian solas y los avisos se guardan en tu calendario."
      />
      <div className="wrap py-14">
        <div className="prose max-w-[70ch]">
          <h2>Cómo leer los tiempos</h2>
          <p>
            Son orientativos y dependen sobre todo de la temperatura: una cocina cálida acelera el proceso y una fría lo
            retrasa. Usa las fechas para acordarte de probar, y decide por el sabor.
          </p>
          <h2>Cuándo tirar un lote</h2>
          <p>
            Descártalo si ves moho con pelusa de cualquier color, si huele a podrido o si el chucrut quedó fuera de su
            salmuera. Ante la duda, no lo pruebes. Si estás embarazada o tienes las defensas bajas, consulta con tu
            médico antes de tomar fermentados caseros sin pasteurizar.
          </p>
        </div>
      </div>
    </>
  );
}
