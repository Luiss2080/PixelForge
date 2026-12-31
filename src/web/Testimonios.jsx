import { Quote, Star } from 'lucide-react';
import Titulo from './Titulo';

const TESTIMONIOS = [
  ['Valeria Montaño', 'Fotógrafa de bodas, Equipetrol', 'Mis entregas ahora se ven de la misma familia. Con una receta ahorro horas cada semana.'],
  ['Ramiro Egüez', 'Dueño de tienda de ropa, Plan Tres Mil', 'Subo las fotos del catálogo y quedan listas para Instagram sin pagar un diseñador.'],
  ['Carla Antelo', 'Docente y fotógrafa aficionada', 'Lo mejor es que mis fotos no se suben a ningún lado. Tranquilidad total con las de mis alumnos.'],
];

export default function Testimonios() {
  return (
    <section className="relative overflow-hidden bg-hueso py-20 text-carbon">
      <div className="trama-clara absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo etiqueta="Opiniones de ejemplo" titulo="Lo que dirían quienes" resaltado="ya forjaron sus fotos" descripcion="Testimonios ficticios de ejemplo para mostrar cómo se ve esta sección." />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIOS.map(([nombre, rol, texto]) => (
            <li key={nombre} className="flex flex-col items-center rounded-3xl border border-carbon/10 bg-white p-8 text-center shadow-lg transition duration-300 hover:-translate-y-2">
              <span className="grid size-12 place-items-center rounded-full fondo-brasa text-white"><Quote className="size-6" aria-hidden="true" /></span>
              <p className="mt-4 flex text-ambar" aria-label="5 de 5 estrellas">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-5 fill-current" aria-hidden="true" />)}</p>
              <p className="mt-3 flex-1 text-lg">«{texto}»</p>
              <p className="mt-5 font-extrabold">{nombre}</p>
              <p className="text-sm text-carbon/70">{rol}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
