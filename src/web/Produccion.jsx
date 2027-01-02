import { ArrowRight, Layers, Crop, Stamp, Download } from 'lucide-react';
import Titulo from './Titulo';
import Fondo from '../components/Fondo';
import Aparece from '../components/Aparece';
import Dibujo from '../components/Dibujo';
import Boton from '../components/Boton';

const TARJETAS = [
  { dibujo: 'lote', titulo: 'Lote de forja', texto: 'Suelta hasta 20 fotos, elige una receta y descárgalas todas con el mismo acabado.', puntos: [[Layers, 'Una receta para todas'], [Download, 'Descarga de una sola vez']] },
  { dibujo: 'formatos', titulo: 'Kit de formatos con sello', texto: 'De una foto salen las medidas para cada red, con el nombre de tu marca estampado.', puntos: [[Crop, 'Cinco medidas listas'], [Stamp, 'Tu sello en la esquina']] },
];

/** Las dos herramientas de producción: trabajo en serie para quien vende. */
export default function Produccion() {
  return (
    <section id="produccion" className="relative isolate scroll-mt-24 overflow-hidden bg-ceniza py-20">
      <Fondo tipo="acero" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Titulo oscuro etiqueta="Producción en serie" titulo="Forja una vez," resaltado="entrega en todas partes" descripcion="Dos herramientas para negocios que publican y entregan a diario. Todo ocurre en tu navegador." />
        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {TARJETAS.map((t, i) => (
            <Aparece como="li" key={t.titulo} retraso={i * 160}>
              <article className="barrido h-full rounded-[2rem] vidrio p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-ambar/60">
                <div className="grid h-40 place-items-center"><Dibujo nombre={t.dibujo} className="w-48" /></div>
                <h3 className="mt-4 text-2xl font-extrabold">{t.titulo}</h3>
                <p className="mx-auto mt-2 max-w-md text-hueso/75">{t.texto}</p>
                <ul className="mt-5 flex flex-wrap justify-center gap-2">
                  {t.puntos.map(([Icono, p]) => <li key={p} className="inline-flex items-center gap-2 rounded-full bg-carbon px-4 py-2 text-sm font-bold"><Icono className="size-4 text-ambar" aria-hidden="true" />{p}</li>)}
                </ul>
              </article>
            </Aparece>
          ))}
        </ul>
        <div className="mt-10 flex justify-center"><Boton icono={ArrowRight} href="#/login">Probar en mi espacio</Boton></div>
      </div>
    </section>
  );
}
