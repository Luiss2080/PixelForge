import { SlidersHorizontal, Layers, ShieldCheck, History, Flame, Download } from 'lucide-react';
import Titulo from './Titulo';
import Fondo from '../components/Fondo';
import Aparece from '../components/Aparece';

const COLORES = ['from-ambar to-brasa', 'from-brasa to-ascua', 'from-acero to-acero-osc'];

const FUNCIONES = [
  [SlidersHorizontal, 'Filtros en vivo', 'Brillo, contraste, saturación, tono y desenfoque con vista previa al instante, sin esperar procesos.'],
  [Layers, 'Recetas de forja', 'Guarda tus ajustes como receta y aplícalos a cualquier foto con un solo clic.'],
  [Flame, 'Temperatura de forja', 'Un solo indicador resume cuánto trabajaste la imagen: de fría a al rojo vivo.'],
  [History, 'Deshacer y rehacer', 'Vuelve atrás cuantas veces quieras con Ctrl Z y Ctrl Y, sin perder tu trabajo.'],
  [ShieldCheck, 'Privacidad total', 'Todo se procesa en tu navegador. Ninguna foto se sube a un servidor.'],
  [Download, 'Exporta como quieras', 'JPG, PNG o WebP con la calidad que elijas y el peso a la vista antes de descargar.'],
];

export default function Funciones() {
  return (
    <section id="funciones" className="relative isolate scroll-mt-24 overflow-hidden bg-carbon py-20">
      <Fondo tipo="fragua" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo oscuro etiqueta="Qué hace" titulo="Todo lo que necesitas para" resaltado="dar forma a tus fotos" descripcion="Herramientas pensadas para fotógrafos, tiendas y emprendedores que editan a diario y no quieren instalar nada." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FUNCIONES.map(([Icono, titulo, texto], i) => (
            <Aparece como="li" key={titulo} retraso={(i % 3) * 110}>
              <div className="barrido group h-full rounded-3xl vidrio p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-ambar/60 hover:shadow-2xl hover:shadow-brasa/20">
                <span className={`relative mx-auto grid size-16 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${COLORES[i % 3]}`}>
                  <span className="absolute -inset-2 animate-girar rounded-full border-2 border-dashed border-hueso/20" aria-hidden="true" />
                  <Icono className="size-8 animate-bambolear" style={{ animationDelay: `${i * 0.4}s` }} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{titulo}</h3>
                <p className="mt-2 text-hueso/75">{texto}</p>
              </div>
            </Aparece>
          ))}
        </ul>
      </div>
    </section>
  );
}
