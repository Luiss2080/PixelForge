import { useState } from 'react';
import { ArrowRight, RotateCcw, Hammer, Send } from 'lucide-react';
import { PASOS, recomendar, resumenGuia } from '../../lib/guia';
import { leerValor } from '../../lib/store';
import { PLANTILLAS } from '../../datos/plantillas';
import { whatsappUrl } from '../../lib/redes';

const ficha = 'flex min-h-11 w-full items-center justify-between gap-2 rounded-2xl border border-hueso/15 bg-hueso/5 px-4 text-left text-sm font-bold transition hover:translate-x-1 hover:border-ambar';

/** Flujo guiado del chat, con resumen editable que pasa a WhatsApp. */
export default function Guia() {
  const [respuestas, setRespuestas] = useState({});
  const [texto, setTexto] = useState('');
  const paso = PASOS.find((p) => !respuestas[p.id]);
  const hechos = Object.keys(respuestas).length;

  const responder = (valor) => {
    const nuevas = { ...respuestas, [paso.id]: valor };
    setRespuestas(nuevas);
    if (Object.keys(nuevas).length === PASOS.length) setTexto(resumenGuia(nuevas, recomendar(nuevas, leerValor('plantillas', PLANTILLAS))));
  };
  const sugerencia = paso ? null : recomendar(respuestas, leerValor('plantillas', PLANTILLAS));

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-4">
      <div className="mb-3 grid grid-cols-3 gap-1.5" aria-label={`Paso ${Math.min(hechos + 1, 3)} de 3`} role="img">
        {PASOS.map((p, i) => <span key={p.id} className={`h-1.5 rounded-full ${i < hechos ? 'fondo-brasa' : 'bg-hueso/15'}`} />)}
      </div>
      {paso ? (
        <fieldset key={paso.id} className="grid animate-subir gap-2">
          <legend className="mb-2 font-display text-lg font-extrabold">{paso.pregunta}</legend>
          {paso.opciones.map((o) => <button key={o} type="button" className={ficha} onClick={() => responder(o)}>{o}<ArrowRight className="size-4 text-ambar" aria-hidden="true" /></button>)}
        </fieldset>
      ) : (
        <div className="grid animate-subir gap-3 text-center">
          <p className="text-xs font-extrabold uppercase tracking-wider text-ambar">Tu receta sugerida</p>
          <p className="font-display text-2xl font-extrabold">{sugerencia.receta?.nombre ?? 'Por definir'}</p>
          <label className="grid gap-1 text-left text-sm font-bold">Resumen para enviar (puedes editarlo)
            <textarea rows={4} value={texto} onChange={(e) => setTexto(e.target.value)} className="rounded-2xl border border-hueso/20 bg-hueso/5 p-3 font-normal" />
          </label>
          <a href={whatsappUrl(texto)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#128c4a] font-extrabold text-white"><Send className="size-4" aria-hidden="true" />Enviar por WhatsApp</a>
          <a href={sugerencia.herramienta.href} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full fondo-brasa font-extrabold text-white"><Hammer className="size-4" aria-hidden="true" />Ir a {sugerencia.herramienta.nombre}</a>
          <button type="button" onClick={() => setRespuestas({})} className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-bold text-tiza hover:text-ambar"><RotateCcw className="size-4" aria-hidden="true" />Empezar de nuevo</button>
        </div>
      )}
    </div>
  );
}
