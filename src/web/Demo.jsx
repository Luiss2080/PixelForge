import { useState } from 'react';
import { RotateCcw, Hammer } from 'lucide-react';
import Comparador from '../components/Comparador';
import Control from '../components/Control';
import Termometro from '../components/Termometro';
import Boton from '../components/Boton';
import Titulo from './Titulo';
import { AJUSTES_BASE, cssFiltroCompleto, temperaturaForja } from '../filters';
import { PLANTILLAS, FILTROS } from '../datos/plantillas';

const MUESTRAS = [
  { src: '/muestras/atardecer.svg', nombre: 'Atardecer en la llanura' },
  { src: '/muestras/taller.svg', nombre: 'El yunque al rojo' },
];
const CONTROLES = [
  ['brillo', 'Brillo', 40, 180, '%'], ['contraste', 'Contraste', 40, 200, '%'],
  ['saturacion', 'Saturación', 0, 220, '%'], ['tono', 'Tono', -90, 90, '°'], ['desenfoque', 'Desenfoque', 0, 8, ' px'],
];
const chip = (activo) => `rounded-full border px-4 py-2 text-sm font-bold transition ${activo ? 'border-brasa bg-brasa text-white' : 'border-carbon/20 bg-white text-carbon hover:border-brasa'}`;

export default function Demo() {
  const [muestra, setMuestra] = useState(0);
  const [ajustes, setAjustes] = useState({ ...AJUSTES_BASE, brillo: 108, contraste: 125, saturacion: 135 });
  const [filtro, setFiltro] = useState('ninguno');
  const temperatura = temperaturaForja(ajustes, filtro);

  const aplicar = (p) => {
    setAjustes({ ...AJUSTES_BASE, brillo: p.brillo, contraste: p.contraste, saturacion: p.saturacion, tono: p.tono, desenfoque: p.desenfoque });
    setFiltro(p.filtro);
  };

  return (
    <section id="demo" className="relative scroll-mt-24 overflow-hidden bg-hueso py-20 text-carbon">
      <div className="trama-clara absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brasa/15 to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo etiqueta="Pruébalo ahora" titulo="Mueve los controles y" resaltado="mira cómo se forja" descripcion="Es el mismo motor del editor. Elige una ilustración, aplica una receta o ajusta a mano; todo ocurre en tu navegador." />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="grid gap-4">
            <Comparador src={MUESTRAS[muestra].src} filtro={cssFiltroCompleto(ajustes, filtro)} alt={MUESTRAS[muestra].nombre} />
            <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Ilustración de prueba">
              {MUESTRAS.map((m, i) => <button key={m.src} type="button" aria-pressed={muestra === i} className={chip(muestra === i)} onClick={() => setMuestra(i)}>{m.nombre}</button>)}
            </div>
            <Termometro valor={temperatura} />
          </div>
          <div className="grid gap-5 rounded-3xl border border-carbon/10 bg-white p-6 shadow-xl shadow-brasa/10">
            <p className="text-center text-sm font-extrabold uppercase tracking-wider text-ascua">Recetas de forja</p>
            <div className="flex flex-wrap justify-center gap-2">
              {PLANTILLAS.filter((p) => p.estado === 'activa').slice(0, 5).map((p) => <button key={p.id} type="button" className={chip(false)} onClick={() => aplicar(p)}>{p.nombre}</button>)}
            </div>
            <div className="grid gap-4 border-t border-carbon/10 pt-5">
              {CONTROLES.map(([k, etiqueta, min, max, unidad]) => (
                <Control key={k} etiqueta={etiqueta} min={min} max={max} unidad={unidad} valor={ajustes[k]} onChange={(v) => setAjustes({ ...ajustes, [k]: v })} />
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filtros de un clic">
              {FILTROS.map((f) => <button key={f.id} type="button" aria-pressed={filtro === f.id} className={chip(filtro === f.id)} onClick={() => setFiltro(f.id)}>{f.etiqueta}</button>)}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Boton variante="suave" icono={RotateCcw} onClick={() => { setAjustes(AJUSTES_BASE); setFiltro('ninguno'); }}>Volver a empezar</Boton>
              <Boton icono={Hammer} href="#/editor">Forjar mi foto</Boton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
