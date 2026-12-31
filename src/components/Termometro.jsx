import { Flame } from 'lucide-react';
import { nombreTemperatura } from '../filters';

/** Temperatura de forja: resumen visual de cuánto se trabajó la imagen. */
export default function Termometro({ valor, tono = 'claro' }) {
  const texto = tono === 'claro' ? 'text-carbon' : 'text-hueso';
  return (
    <div className={`grid gap-2 ${texto}`} role="meter" aria-label="Temperatura de forja" aria-valuemin={0} aria-valuemax={100} aria-valuenow={valor} aria-valuetext={`${valor} grados, ${nombreTemperatura(valor)}`}>
      <div className="flex items-center justify-between text-sm font-bold">
        <span className="inline-flex items-center gap-1.5"><Flame className="size-4 text-brasa" aria-hidden="true" />Temperatura de forja</span>
        <span className="tabular-nums">{valor}° · {nombreTemperatura(valor)}</span>
      </div>
      <div className={`h-3 overflow-hidden rounded-full ${tono === 'claro' ? 'bg-carbon/15' : 'bg-hueso/25'}`}>
        <div className="h-full rounded-full bg-gradient-to-r from-acero via-ambar to-ascua transition-[width] duration-500" style={{ width: `${valor}%` }} />
      </div>
    </div>
  );
}
