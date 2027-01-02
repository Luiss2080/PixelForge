import { useState } from 'react';
import { Settings, User, SlidersHorizontal, Database, Share2, RotateCcw, Save } from 'lucide-react';
import EncabezadoModulo from './EncabezadoModulo';
import Boton from '../components/Boton';
import Modal from '../components/Modal';
import RedIcono from '../components/RedIcono';
import { useSesion, ROLES } from '../lib/auth';
import { useValor } from '../lib/store';
import { REDES } from '../lib/redes';
import { FORMATOS_EXPORTACION } from '../editor/render';

const PESTANAS = [['perfil', 'Perfil', User], ['preferencias', 'Preferencias', SlidersHorizontal], ['datos', 'Datos', Database], ['redes', 'Redes', Share2]];
const base = { formato: 'jpg', calidad: 90 };
const campo = 'w-full rounded-xl border border-carbon/20 bg-white px-3.5 py-2.5';

export default function Ajustes() {
  const { sesion } = useSesion();
  const [pestana, setPestana] = useState('perfil');
  const [ajustes, fijar] = useValor('ajustes', base);
  const [confirmar, setConfirmar] = useState(false);
  const [guardado, setGuardado] = useState(false);

  const reiniciar = () => {
    ['proyectos', 'plantillas', 'historial', 'ajustes', 'lotes', 'sello'].forEach((k) => localStorage.removeItem(`pf.${k}`));
    window.location.reload();
  };

  return (
    <div className="grid grid-cols-1 gap-5">
      <EncabezadoModulo miga={['Cuenta', 'Ajustes']} icono={Settings} dibujo="ajustes" titulo="Ajustes de" resaltado="tu espacio" subtitulo="Tu perfil, tus preferencias de exportación y los datos guardados en este navegador." />
      <section className="overflow-hidden rounded-3xl border border-carbon/10 bg-white shadow-sm">
        <div role="tablist" className="flex flex-wrap justify-center gap-2 border-b border-carbon/10 bg-carbon/[0.03] p-3">
          {PESTANAS.map(([id, etiqueta, Icono]) => (
            <button key={id} type="button" role="tab" aria-selected={pestana === id} onClick={() => setPestana(id)} className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-bold ${pestana === id ? 'bg-carbon text-hueso' : 'hover:bg-carbon/10'}`}><Icono className="size-4" aria-hidden="true" />{etiqueta}</button>
          ))}
        </div>
        <div className="mx-auto grid max-w-2xl gap-4 p-6 text-center">
          {pestana === 'perfil' && (
            <dl className="grid gap-3 sm:grid-cols-2">
              {[['Nombre', sesion.nombre], ['Usuario', sesion.usuario], ['Rol', ROLES[sesion.rol].etiqueta], ['Permisos', ROLES[sesion.rol].descripcion]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-carbon/5 px-4 py-3"><dt className="text-xs font-extrabold uppercase tracking-wider text-ascua">{k}</dt><dd className="break-words font-semibold">{v}</dd></div>
              ))}
              <p className="text-sm text-carbon/70 sm:col-span-2">Cuenta local de ejemplo: no se envía a ningún servidor.</p>
            </dl>
          )}
          {pestana === 'preferencias' && (
            <form className="grid gap-4 text-left" onSubmit={(e) => { e.preventDefault(); setGuardado(true); }}>
              <label className="grid gap-1.5 text-sm font-bold">Formato de exportación por defecto
                <select className={campo} value={ajustes.formato} onChange={(e) => { fijar({ ...ajustes, formato: e.target.value }); setGuardado(false); }}>{FORMATOS_EXPORTACION.map((f) => <option key={f.id} value={f.id}>{f.etiqueta}</option>)}</select></label>
              <label className="grid gap-1.5 text-sm font-bold">Calidad por defecto: {ajustes.calidad} %
                <input type="range" min="30" max="100" value={ajustes.calidad} onChange={(e) => { fijar({ ...ajustes, calidad: Number(e.target.value) }); setGuardado(false); }} className="accent-brasa" /></label>
              <div className="flex flex-wrap items-center justify-center gap-3"><Boton type="submit" icono={Save}>Guardar preferencias</Boton>{guardado && <p role="status" className="text-sm font-bold text-emerald-700">Preferencias guardadas.</p>}</div>
            </form>
          )}
          {pestana === 'datos' && (
            <div className="grid justify-items-center gap-3">
              <p>Tus proyectos, recetas e historial viven en este navegador. Puedes volver a los datos de ejemplo cuando quieras.</p>
              <Boton variante="peligro" icono={RotateCcw} onClick={() => setConfirmar(true)}>Restablecer datos de ejemplo</Boton>
            </div>
          )}
          {pestana === 'redes' && (
            <ul className="grid gap-2 text-left">
              {REDES.map((r) => (
                <li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-carbon/5 px-4 py-3 transition hover:bg-brasa/10">
                  <span className="grid size-10 place-items-center rounded-full bg-carbon text-hueso"><RedIcono id={r.id} className="size-5" /></span>
                  <span className="flex-1"><span className="block font-bold">{r.nombre}</span><span className="text-sm text-carbon/70">{r.usuario} · perfil de ejemplo</span></span></a></li>
              ))}
            </ul>
          )}
        </div>
      </section>
      {confirmar && (
        <Modal titulo="Restablecer datos" subtitulo="Vuelves al estado inicial" icono={RotateCcw} tono="peligro" ancho="max-w-3xl" onClose={() => setConfirmar(false)}
          lateral={<p className="rounded-2xl bg-black/25 p-4 text-sm font-semibold">Proyectos, recetas, historial y preferencias</p>}
          pie={<><Boton variante="suave" onClick={() => setConfirmar(false)}>Cancelar</Boton><Boton variante="peligro" icono={RotateCcw} onClick={reiniciar}>Sí, restablecer</Boton></>}>
          <p className="py-4 text-center text-lg font-bold">Se borrará lo que creaste y volverán los datos de ejemplo.</p>
        </Modal>
      )}
    </div>
  );
}
