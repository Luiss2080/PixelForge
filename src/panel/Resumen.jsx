import { FolderOpen, Layers, Download, Flame, Hammer, History, ArrowRight } from 'lucide-react';
import EncabezadoModulo from './EncabezadoModulo';
import Boton from '../components/Boton';
import { useColeccion } from '../lib/store';
import { useSesion } from '../lib/auth';
import { PROYECTOS } from '../datos/proyectos';
import { PLANTILLAS } from '../datos/plantillas';
import { HISTORIAL, TIPOS_HISTORIAL } from '../datos/historial';
import { temperaturaForja } from '../filters';
import { hace } from '../lib/fechas';
import { porFechaDesc } from '../lib/lista';
import { etiquetaEstado } from '../datos/proyectos';

export default function Resumen() {
  const { sesion } = useSesion();
  const proyectos = useColeccion('proyectos', PROYECTOS).items;
  const recetas = useColeccion('plantillas', PLANTILLAS).items;
  const historial = useColeccion('historial', HISTORIAL).items;
  const exportaciones = historial.filter((h) => h.tipo === 'exportacion').length;
  const activas = recetas.filter((r) => r.estado === 'activa');
  const media = activas.length ? Math.round(activas.reduce((s, r) => s + temperaturaForja(r, r.filtro), 0) / activas.length) : 0;
  const cifras = [
    { icono: FolderOpen, etiqueta: 'Proyectos', valor: proyectos.length, color: '#3aa0ff' },
    { icono: Layers, etiqueta: 'Recetas activas', valor: activas.length, color: '#10b981' },
    { icono: Download, etiqueta: 'Exportaciones', valor: exportaciones, color: '#ffb020' },
    { icono: Flame, etiqueta: 'Temperatura media de recetas', valor: `${media}°`, color: '#ff5a1f' },
  ];
  const maximo = Math.max(1, ...TIPOS_HISTORIAL.map((t) => historial.filter((h) => h.tipo === t.id).length));
  const recientes = [...historial].sort(porFechaDesc('fecha')).slice(0, 5);
  const ultimos = [...proyectos].sort(porFechaDesc('actualizado')).slice(0, 4);

  return (
    <div className="grid grid-cols-1 gap-5">
      <EncabezadoModulo miga={['Taller', 'Resumen']} icono={Hammer} titulo={`Hola, ${sesion.corto.split(' ')[0]}.`} resaltado="Tu forja está lista" subtitulo="Un vistazo a tus proyectos, recetas y movimientos recientes."
        acciones={<Boton icono={Hammer} href="#/editor">Abrir el editor</Boton>} />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cifras.map((c) => (
          <li key={c.etiqueta} className="rounded-2xl border-b-4 bg-white p-4 text-center shadow-sm" style={{ borderColor: c.color }}>
            <span className="mx-auto grid size-11 place-items-center rounded-xl text-white" style={{ background: c.color }}><c.icono className="size-5" aria-hidden="true" /></span>
            <p className={`mt-2 break-words font-display font-extrabold leading-tight tabular-nums ${String(c.valor).length > 9 ? 'text-xl' : 'text-3xl'}`}>{c.valor}</p>
            <p className="text-sm font-semibold text-carbon/70">{c.etiqueta}</p>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="min-w-0 rounded-3xl border border-carbon/10 bg-white p-5 shadow-sm">
          <h2 className="flex items-center justify-center gap-2 text-lg font-extrabold"><History className="size-5 text-brasa" aria-hidden="true" />Actividad por tipo</h2>
          <ul className="mt-4 grid gap-3">
            {TIPOS_HISTORIAL.map((t) => {
              const n = historial.filter((h) => h.tipo === t.id).length;
              return (
                <li key={t.id} className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-3 text-sm font-semibold">
                  <span>{t.etiqueta}</span>
                  <span className="h-3 overflow-hidden rounded-full bg-carbon/10"><span className="block h-full rounded-full fondo-brasa transition-[width] duration-700" style={{ width: `${(n / maximo) * 100}%` }} /></span>
                  <span className="text-right tabular-nums">{n}</span>
                </li>
              );
            })}
          </ul>
          <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-carbon/10 pt-4">
            {recientes.map((h) => <li key={h.id} className="flex flex-wrap items-center justify-between gap-x-3 text-sm"><span className="font-bold">{h.proyecto}</span><span className="text-carbon/70">{h.usuario} · {hace(h.fecha)}</span></li>)}
          </ul>
        </section>
        <section className="min-w-0 rounded-3xl border border-carbon/10 bg-white p-5 shadow-sm">
          <h2 className="flex items-center justify-center gap-2 text-lg font-extrabold"><FolderOpen className="size-5 text-brasa" aria-hidden="true" />Últimos proyectos</h2>
          <ul className="mt-4 grid grid-cols-1 gap-2">
            {ultimos.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 rounded-xl bg-carbon/5 px-4 py-3 text-sm">
                <span className="min-w-0"><span className="block truncate font-bold">{p.nombre}</span><span className="text-carbon/70">{p.cliente}</span></span>
                <span className="shrink-0 rounded-full bg-carbon px-3 py-1 text-xs font-bold text-hueso">{etiquetaEstado(p.estado)}</span>
              </li>
            ))}
          </ul>
          <a href="#/panel/proyectos" className="mx-auto mt-4 flex w-fit items-center gap-2 text-sm font-extrabold text-ascua hover:underline">Ver todos los proyectos <ArrowRight className="size-4" aria-hidden="true" /></a>
        </section>
      </div>
    </div>
  );
}
