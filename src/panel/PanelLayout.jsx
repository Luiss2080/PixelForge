import { useEffect, useState } from 'react';
import { Menu, Search, Clock, Gauge } from 'lucide-react';
import Sidebar from './Sidebar';
import Paleta from './Paleta';
import Redes from '../components/Redes';
import ModuloLista from './ModuloLista';
import Resumen from './Resumen';
import Ajustes from './Ajustes';
import Lote from './produccion/Lote';
import Formatos from './produccion/Formatos';
import { proyectosConfig } from './modulos/proyectos';
import { plantillasConfig } from './modulos/plantillas';
import { historialConfig } from './modulos/historial';
import { moduloDeRuta } from './navegacion';
import { useColeccion } from '../lib/store';
import { useSesion, cerrarSesion } from '../lib/auth';
import { PROYECTOS } from '../datos/proyectos';
import { PLANTILLAS } from '../datos/plantillas';
import { HISTORIAL } from '../datos/historial';
import { formatearFechaHora } from '../lib/fechas';

const PAGINAS = { '/panel/lote': Lote, '/panel/formatos': Formatos, '/panel/ajustes': Ajustes };
const VISTAS = { '/panel/proyectos': proyectosConfig, '/panel/recetas': plantillasConfig, '/panel/historial': historialConfig };

export default function PanelLayout({ camino, ir }) {
  const { sesion } = useSesion();
  const [plegado, setPlegado] = useState(false);
  const [movil, setMovil] = useState(false);
  const [paleta, setPaleta] = useState(false);
  const [ahora, setAhora] = useState(() => new Date().toISOString());
  const proyectos = useColeccion('proyectos', PROYECTOS).items;
  const recetas = useColeccion('plantillas', PLANTILLAS).items;
  const historial = useColeccion('historial', HISTORIAL).items;
  const lotes = useColeccion('lotes', []).items;

  useEffect(() => { if (!sesion) ir('/login'); }, [sesion, ir]);
  useEffect(() => {
    const t = setInterval(() => setAhora(new Date().toISOString()), 30000);
    const alTeclear = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaleta(true); } };
    window.addEventListener('keydown', alTeclear);
    return () => { clearInterval(t); window.removeEventListener('keydown', alTeclear); };
  }, []);
  if (!sesion) return null;

  const modulo = moduloDeRuta(camino);
  const Icono = modulo?.icono ?? Gauge;
  const config = VISTAS[camino];
  const Pagina = PAGINAS[camino] ?? Resumen;
  const salir = () => { cerrarSesion(); ir('/'); };

  return (
    <div className="flex min-h-screen bg-cal text-carbon">
      <Sidebar camino={camino} sesion={sesion} conteos={{ proyectos: proyectos.length, plantillas: recetas.length, historial: historial.length, lotes: lotes.length }} onSalir={salir}
        plegado={plegado} onPlegar={() => setPlegado(!plegado)} movilAbierto={movil} onCerrarMovil={() => setMovil(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-30 flex flex-wrap items-center gap-3 bg-carbon px-4 py-2.5 text-hueso shadow-lg">
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 grid h-1 grid-cols-3"><i className="bg-ambar" /><i className="bg-brasa" /><i className="bg-acero" /></span>
          <button type="button" className="grid size-11 place-items-center rounded-full bg-hueso/10 lg:hidden" onClick={() => setMovil(true)} aria-label="Abrir menú"><Menu className="size-5" /></button>
          <div className="flex items-center gap-2.5">
            <span className="hidden size-10 place-items-center rounded-xl fondo-brasa text-white sm:grid"><Icono className="size-5 animate-bambolear" aria-hidden="true" /></span>
            <div><p className="font-display text-lg font-extrabold leading-tight">Panel de control</p>
              <p className="inline-block rounded-full bg-ambar/20 px-2.5 text-xs font-bold text-ambar">{modulo?.etiqueta ?? 'Resumen'}</p></div>
          </div>
          <button type="button" onClick={() => setPaleta(true)} className="ml-auto flex min-h-11 items-center gap-2 rounded-full bg-hueso/10 px-4 text-sm text-tiza hover:bg-hueso/20 sm:ml-4 sm:min-w-56">
            <Search className="size-4" aria-hidden="true" /><span className="flex-1 text-left">Buscar…</span><kbd className="rounded bg-hueso/15 px-1.5 text-xs font-bold">Ctrl K</kbd>
          </button>
          <p className="hidden items-center gap-1.5 text-sm text-tiza xl:flex"><Clock className="size-4 text-ambar" aria-hidden="true" />{formatearFechaHora(ahora)} · Bolivia</p>
          <Redes tamano="sm" className="hidden md:flex" />
        </div>
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          {config ? <ModuloLista key={camino} config={config} /> : <Pagina ir={ir} />}
        </main>
        <p className="px-4 pb-4 text-center text-xs text-carbon/60">PixelForge · datos de ejemplo guardados solo en este navegador.</p>
      </div>
      {paleta && <Paleta onClose={() => setPaleta(false)} onIr={(r) => { setPaleta(false); ir(r); }} />}
    </div>
  );
}
