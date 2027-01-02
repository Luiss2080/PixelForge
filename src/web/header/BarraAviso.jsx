import { useEffect, useState } from 'react';
import { Phone, Clock } from 'lucide-react';
import Redes from '../../components/Redes';
import { atendiendoAhora } from '../../lib/fechas';

/** Franja superior con el estado de atención; se encoge al bajar. */
export default function BarraAviso({ oculta }) {
  const [abierto, setAbierto] = useState(() => atendiendoAhora());
  useEffect(() => { const t = setInterval(() => setAbierto(atendiendoAhora()), 60000); return () => clearInterval(t); }, []);
  return (
    <div className={`hidden overflow-hidden bg-ceniza text-xs text-tiza transition-all duration-300 lg:block ${oculta ? 'max-h-0 opacity-0' : 'max-h-14 opacity-100'}`} inert={oculta}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-1.5">
        <p className="flex items-center gap-4">
          <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 font-extrabold ${abierto ? 'bg-emerald-400/15 text-emerald-300' : 'bg-hueso/10'}`}>
            <span className={`size-2 rounded-full ${abierto ? 'animate-latir bg-emerald-400' : 'bg-tiza'}`} aria-hidden="true" />{abierto ? 'Atendiendo ahora' : 'Fuera de horario'}
          </span>
          <span className="inline-flex items-center gap-1.5"><Phone className="size-3.5 text-ambar" aria-hidden="true" />+591 70000000 (de ejemplo)</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5 text-ambar" aria-hidden="true" />Lun a sáb, 8:00 a 19:00 · Santa Cruz de la Sierra</span>
        </p>
        <Redes tamano="sm" />
      </div>
    </div>
  );
}
