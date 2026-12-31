import { useState } from 'react';
import { Send } from 'lucide-react';

const RAPIDAS = ['¿Cuánto cuesta?', '¿Mis fotos se suben?', '¿Qué formatos acepta?'];

export default function EntradaChat({ onEnviar, deshabilitado }) {
  const [texto, setTexto] = useState('');
  const enviar = (t) => { onEnviar(t); setTexto(''); };
  return (
    <div className="border-t border-hueso/10 p-3">
      <div className="sin-barra mb-2 flex gap-1.5 overflow-x-auto">
        {RAPIDAS.map((r) => <button key={r} type="button" disabled={deshabilitado} onClick={() => enviar(r)} className="shrink-0 rounded-full border border-brasa/50 px-3 py-1.5 text-xs font-bold text-ambar hover:bg-brasa hover:text-white disabled:opacity-50">{r}</button>)}
      </div>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); enviar(texto); }}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} aria-label="Tu mensaje" placeholder="Escribe tu pregunta…" maxLength={200} className="min-w-0 flex-1 rounded-full border border-hueso/20 bg-hueso/5 px-4 py-2.5 text-sm text-hueso placeholder:text-hueso/55 focus:border-ambar focus:outline-none" />
        <button type="submit" aria-label="Enviar" disabled={!texto.trim() || deshabilitado} className="grid size-11 place-items-center rounded-full fondo-brasa text-white disabled:opacity-40"><Send className="size-4" aria-hidden="true" /></button>
      </form>
    </div>
  );
}
