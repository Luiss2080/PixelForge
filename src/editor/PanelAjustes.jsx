import { RotateCw, RotateCcw, BookmarkPlus, RefreshCw } from 'lucide-react';
import Control from '../components/Control';
import Termometro from '../components/Termometro';
import Boton from '../components/Boton';
import Yunque from '../components/Yunque';
import { FILTROS } from '../datos/plantillas';
import { temperaturaForja } from '../filters';

const CONTROLES = [
  ['brillo', 'Brillo', 40, 180, '%'], ['contraste', 'Contraste', 40, 200, '%'],
  ['saturacion', 'Saturación', 0, 220, '%'], ['tono', 'Tono', -90, 90, '°'], ['desenfoque', 'Desenfoque', 0, 8, ' px'],
];
const chip = (a) => `rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${a ? 'border-brasa bg-brasa text-white' : 'border-hueso/25 text-hueso hover:border-ambar hover:text-ambar'}`;
const Bloque = ({ titulo, children }) => (
  <section className="grid gap-3 border-b border-hueso/10 pb-5">
    <h3 className="text-center text-xs font-extrabold uppercase tracking-[0.16em] text-ambar">{titulo}</h3>{children}
  </section>
);

export default function PanelAjustes({ editor, recetas, onGuardarReceta, onAplicarReceta }) {
  const { estado, cambiar, confirmar, aplicar } = editor;
  return (
    <div className="grid gap-5 p-5">
      <div className="grid justify-items-center gap-2 rounded-2xl bg-gradient-to-br from-hierro to-carbon p-3">
        <Yunque className="w-32" />
        <div className="w-full"><Termometro tono="oscuro" valor={temperaturaForja(estado.ajustes, estado.filtro)} /></div>
      </div>
      <Bloque titulo="Recetas de forja">
        <div className="flex flex-wrap justify-center gap-2">
          {recetas.filter((p) => p.estado === 'activa').map((p) => <button key={p.id} type="button" className={chip(false)} onClick={() => onAplicarReceta(p)}>{p.nombre}</button>)}
        </div>
      </Bloque>
      <Bloque titulo="Ajustes">
        {CONTROLES.map(([k, etiqueta, min, max, unidad]) => (
          <Control key={k} tono="oscuro" etiqueta={etiqueta} min={min} max={max} unidad={unidad} valor={estado.ajustes[k]} onChange={(v) => cambiar({ ajustes: { [k]: v } })} onCommit={confirmar} />
        ))}
      </Bloque>
      <Bloque titulo="Filtros de un clic">
        <div className="flex flex-wrap justify-center gap-2">
          {FILTROS.map((f) => <button key={f.id} type="button" aria-pressed={estado.filtro === f.id} className={chip(estado.filtro === f.id)} onClick={() => aplicar({ filtro: f.id })}>{f.etiqueta}</button>)}
        </div>
      </Bloque>
      <Bloque titulo="Girar">
        <div className="flex justify-center gap-2">
          <Boton variante="borde" icono={RotateCcw} onClick={() => aplicar({ rotacion: estado.rotacion - 90 })} aria-label="Girar a la izquierda">Izquierda</Boton>
          <Boton variante="borde" icono={RotateCw} onClick={() => aplicar({ rotacion: estado.rotacion + 90 })} aria-label="Girar a la derecha">Derecha</Boton>
        </div>
      </Bloque>
      <div className="flex flex-wrap justify-center gap-2">
        <Boton icono={BookmarkPlus} onClick={onGuardarReceta}>Guardar como receta</Boton>
        <Boton variante="borde" icono={RefreshCw} onClick={() => aplicar({ ajustes: { brillo: 100, contraste: 100, saturacion: 100, tono: 0, desenfoque: 0 }, filtro: 'ninguno', rotacion: 0 })}>Restablecer</Boton>
      </div>
    </div>
  );
}
