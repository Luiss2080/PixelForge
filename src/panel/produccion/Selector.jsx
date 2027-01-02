import { useRef, useState } from 'react';
import { ImageUp, Images } from 'lucide-react';
import Boton from '../../components/Boton';
import Dibujo from '../../components/Dibujo';
import { MUESTRAS } from './muestras';

export { MUESTRAS };

/** Zona para soltar fotos, con ilustración y opción de probar con las de muestra. */
export function ZonaFotos({ dibujo, titulo, texto, multiple, onArchivos, onMuestras }) {
  const entrada = useRef(null);
  const [encima, setEncima] = useState(false);
  return (
    <div onDragOver={(e) => { e.preventDefault(); setEncima(true); }} onDragLeave={() => setEncima(false)}
      onDrop={(e) => { e.preventDefault(); setEncima(false); onArchivos([...e.dataTransfer.files]); }}
      className={`grid content-center justify-items-center gap-3 rounded-3xl border-2 border-dashed p-6 text-center transition ${encima ? 'border-brasa bg-brasa/10' : 'border-carbon/25 bg-white'}`}>
      <Dibujo nombre={dibujo} className="w-40" />
      <h2 className="max-w-full break-words text-xl font-extrabold">{titulo}</h2>
      <p className="max-w-md text-sm text-carbon/70">{texto}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Boton icono={ImageUp} onClick={() => entrada.current.click()}>Elegir {multiple ? 'fotos' : 'foto'}</Boton>
        <Boton variante="suave" icono={Images} onClick={onMuestras}>Probar con muestras</Boton>
      </div>
      <input ref={entrada} type="file" multiple={multiple} accept="image/jpeg,image/png,image/webp" className="sr-only" aria-label="Elegir fotos"
        onChange={(e) => { onArchivos([...e.target.files]); e.target.value = ''; }} />
    </div>
  );
}

/** Fichas para elegir la receta que se aplica. */
export function SelectorReceta({ recetas, valor, onElegir }) {
  const opciones = [{ id: '', nombre: 'Sin receta' }, ...recetas.filter((r) => r.estado === 'activa')];
  return (
    <fieldset className="grid gap-2">
      <legend className="mx-auto mb-2 text-xs font-extrabold uppercase tracking-wider text-ascua">Receta de forja</legend>
      <div className="flex flex-wrap justify-center gap-2">
        {opciones.map((r) => (
          <button key={r.id} type="button" aria-pressed={valor === r.id} onClick={() => onElegir(r.id)}
            className={`min-h-10 rounded-full border px-4 text-sm font-bold transition hover:-translate-y-0.5 ${valor === r.id ? 'border-brasa bg-brasa text-white' : 'border-carbon/20 bg-white hover:border-brasa'}`}>{r.nombre}</button>
        ))}
      </div>
    </fieldset>
  );
}
