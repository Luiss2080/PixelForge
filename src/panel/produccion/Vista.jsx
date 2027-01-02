import { Download } from 'lucide-react';
import { FOCOS } from '../../lib/formatos';

const ESQUINA = { 'abajo-derecha': 'bottom-2 right-2', 'abajo-izquierda': 'bottom-2 left-2', 'arriba-derecha': 'top-2 right-2', 'arriba-izquierda': 'top-2 left-2' };

/** Vista previa de un formato: mismo recorte y sello que tendrá el archivo. */
export default function Vista({ formato, foto, filtro, foco, sello, esquina, onDescargar, bloqueado }) {
  const f = FOCOS.find((x) => x.id === foco) ?? FOCOS[0];
  return (
    <li className="barrido flex animate-subir flex-col items-center gap-2 rounded-3xl bg-white p-4 text-center shadow-sm ring-1 ring-carbon/10">
      <div className="grid h-60 w-full place-items-center">
        <div className="relative overflow-hidden rounded-xl shadow-lg" style={{ aspectRatio: `${formato.w} / ${formato.h}`, width: `min(100%, ${(formato.w / formato.h) * 15}rem)` }}>
          <img src={foto.src} alt={`Vista previa de ${formato.etiqueta}`} className="size-full object-cover" style={{ objectPosition: `${f.x * 100}% ${f.y * 100}%`, filter: filtro }} />
          {sello.trim() && <span className={`absolute max-w-[90%] truncate font-display text-xs font-extrabold text-hueso [text-shadow:0_1px_6px_rgb(0_0_0/.8)] ${ESQUINA[esquina]}`}>{sello}</span>}
        </div>
      </div>
      <h3 className="text-lg font-extrabold">{formato.etiqueta}</h3>
      <p className="text-sm text-carbon/70">{formato.uso} · <span className="whitespace-nowrap">{formato.w} × {formato.h} px</span></p>
      <button type="button" disabled={bloqueado} onClick={onDescargar} className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-carbon px-5 text-sm font-bold text-hueso transition hover:bg-brasa disabled:opacity-50">
        <Download className="size-4" aria-hidden="true" />Descargar {formato.etiqueta.toLowerCase()}
      </button>
    </li>
  );
}
