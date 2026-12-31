import { SlidersHorizontal, Layers, ShieldCheck, History, Flame, Download } from 'lucide-react';
import Titulo from './Titulo';
import Chispas from '../components/Chispas';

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
    <section id="funciones" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-carbon via-ceniza to-carbon py-20">
      <div className="trama-pixeles absolute inset-0 opacity-70" aria-hidden="true" />
      <Chispas cantidad={10} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo oscuro etiqueta="Qué hace" titulo="Todo lo que necesitas para" resaltado="dar forma a tus fotos" descripcion="Herramientas pensadas para fotógrafos, tiendas y emprendedores que editan a diario y no quieren instalar nada." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FUNCIONES.map(([Icono, titulo, texto], i) => (
            <li key={titulo} className="group relative overflow-hidden rounded-3xl vidrio p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-ambar/60" style={{ animation: `subir .6s ${i * 0.08}s ease-out both` }}>
              <span className="mx-auto grid size-16 place-items-center rounded-2xl fondo-brasa text-white shadow-lg shadow-brasa/30 transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                <Icono className="size-8" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold">{titulo}</h3>
              <p className="mt-2 text-hueso/75">{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
