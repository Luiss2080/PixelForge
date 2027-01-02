import { useState } from 'react';
import { Layers, Hammer, Trash2, Images, Clock3, Package, TriangleAlert, CheckCircle2, X } from 'lucide-react';
import EncabezadoModulo from '../EncabezadoModulo';
import Cifras from '../Cifras';
import Boton from '../../components/Boton';
import { ZonaFotos, SelectorReceta, MUESTRAS } from './Selector';
import { useColeccion, agregarHistorial } from '../../lib/store';
import { useSesion } from '../../lib/auth';
import { agregarArchivos, nombreSalida, resumenLotes, LIMITE_LOTE } from '../../lib/lote';
import { forjar, descargarLienzo } from '../../lib/forjar';
import { FORMATOS_EXPORTACION } from '../../editor/render';
import { cssFiltroCompleto } from '../../filters';
import { PLANTILLAS } from '../../datos/plantillas';
import { HISTORIAL } from '../../datos/historial';
import { hace } from '../../lib/fechas';

const procesarFoto = async (foto, receta, formato, nombre) => descargarLienzo(await forjar(foto.src, receta), formato, nombre);
const plural = (n) => `${n} ${n === 1 ? 'foto' : 'fotos'}`;

/** Lote de forja: una receta para muchas fotos, con descarga en serie y registro. */
export default function Lote({ procesar = procesarFoto }) {
  const { sesion, permisos } = useSesion();
  const recetas = useColeccion('plantillas', PLANTILLAS);
  const lotes = useColeccion('lotes', []);
  const [fotos, setFotos] = useState([]);
  const [recetaId, setRecetaId] = useState('');
  const [formatoId, setFormatoId] = useState('jpg');
  const [avance, setAvance] = useState(null);
  const [aviso, setAviso] = useState(null);
  const receta = recetas.items.find((r) => r.id === recetaId);
  const total = resumenLotes(lotes.items);
  const ocupado = avance !== null;

  const sumar = (archivos) => {
    const { lista, errores } = agregarArchivos(fotos, archivos);
    setFotos(lista.map((f) => (f.src ? f : { ...f, src: URL.createObjectURL(f.archivo) })));
    setAviso(errores.length ? { error: true, texto: errores.join(' ') } : null);
  };
  const muestras = () => { setFotos((x) => [...x, ...MUESTRAS.filter((m) => !x.some((f) => f.id === m.id))].slice(0, LIMITE_LOTE)); setAviso(null); };

  const forjarTodo = async () => {
    const formato = FORMATOS_EXPORTACION.find((f) => f.id === formatoId);
    setAviso(null);
    try {
      for (let i = 0; i < fotos.length; i += 1) {
        setAvance(i);
        await procesar(fotos[i], receta, formato, nombreSalida(fotos[i].nombre, receta?.nombre ?? 'original', formato.ext, i));
      }
      const nombre = receta?.nombre ?? 'Sin receta';
      lotes.crear({ fecha: new Date().toISOString(), receta: nombre, cantidad: fotos.length, formato: formato.etiqueta, usuario: sesion.corto });
      if (receta) recetas.actualizar(receta.id, { usos: receta.usos + fotos.length });
      agregarHistorial(HISTORIAL, { tipo: 'exportacion', proyecto: `Lote de ${plural(fotos.length)}`, detalle: `Forjó el lote con «${nombre}» en ${formato.etiqueta}.`, usuario: sesion.corto });
      setAviso({ texto: `Listo: ${plural(fotos.length)} en el lote, forjadas y descargadas.` });
    } catch (e) {
      setAviso({ error: true, texto: e.message });
    } finally {
      setAvance(null);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5">
      <EncabezadoModulo miga={['Producción', 'Lote de forja']} icono={Layers} dibujo="lote" titulo="Lote de" resaltado="forja" subtitulo={`Una receta para hasta ${LIMITE_LOTE} fotos a la vez. Nada sale de tu equipo.`} />
      <Cifras cifras={[
        { icono: Images, etiqueta: 'Fotos en la tanda', valor: fotos.length, color: '#3aa0ff', parte: Math.round((fotos.length / LIMITE_LOTE) * 100), nota: `Caben ${LIMITE_LOTE}` },
        { icono: Package, etiqueta: 'Lotes forjados', valor: total.lotes, color: '#ffb020' },
        { icono: CheckCircle2, etiqueta: 'Fotos entregadas en lote', valor: total.fotos, color: '#ff5a1f' },
        { icono: Clock3, etiqueta: 'Minutos ahorrados', valor: total.minutos, color: '#1d6fc4', nota: 'Estimado: 3 min por foto a mano' },
      ]} />
      <div className="grid items-start gap-5 xl:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-4">
          <ZonaFotos dibujo="lote" multiple titulo="Suelta tus fotos aquí" texto="JPG, PNG o WebP de hasta 25 MB cada una." onArchivos={sumar} onMuestras={muestras} />
          {fotos.length > 0 && (
            <ul aria-label="Fotos de la tanda" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {fotos.map((f, i) => (
                <li key={f.id} className={`relative animate-subir overflow-hidden rounded-2xl bg-white text-center shadow ring-2 ${avance === i ? 'ring-brasa' : 'ring-transparent'}`}>
                  <img src={f.src} alt="" className="aspect-square w-full object-cover" style={{ filter: receta ? cssFiltroCompleto(receta, receta.filtro) : undefined }} />
                  <p className="truncate px-2 py-1.5 text-xs font-bold">{f.nombre}</p>
                  <button type="button" disabled={ocupado} onClick={() => setFotos(fotos.filter((x) => x.id !== f.id))} aria-label={`Quitar ${f.nombre}`} className="absolute right-1.5 top-1.5 grid size-8 place-items-center rounded-full bg-carbon/80 text-hueso hover:bg-red-700"><X className="size-4" /></button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <section className="grid gap-4 rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-carbon/10">
          <SelectorReceta recetas={recetas.items} valor={recetaId} onElegir={setRecetaId} />
          <label className="grid justify-items-center gap-1 text-sm font-bold">Formato de salida
            <select value={formatoId} onChange={(e) => setFormatoId(e.target.value)} className="min-h-11 rounded-xl border border-carbon/20 bg-white px-4">{FORMATOS_EXPORTACION.map((f) => <option key={f.id} value={f.id}>{f.etiqueta}</option>)}</select>
          </label>
          {ocupado && (
            <div role="progressbar" aria-label="Avance del lote" aria-valuemin={0} aria-valuemax={fotos.length} aria-valuenow={avance} className="h-3 overflow-hidden rounded-full bg-carbon/10">
              <div className="h-full fondo-brasa transition-all" style={{ width: `${((avance + 1) / fotos.length) * 100}%` }} />
            </div>
          )}
          {aviso && <p role="status" className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold ${aviso.error ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>{aviso.error && <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />}{aviso.texto}</p>}
          <div className="flex flex-wrap justify-center gap-2">
            <Boton icono={Hammer} disabled={!fotos.length || ocupado || !permisos.puedeEditar} title={permisos.puedeEditar ? undefined : 'Tu rol solo puede mirar'} onClick={forjarTodo}>{ocupado ? `Forjando ${avance + 1} de ${fotos.length}…` : 'Forjar y descargar'}</Boton>
            <Boton variante="suave" icono={Trash2} disabled={!fotos.length || ocupado} onClick={() => { setFotos([]); setAviso(null); }}>Vaciar tanda</Boton>
          </div>
          <div className="border-t border-carbon/10 pt-4">
            <h2 className="text-lg font-extrabold">Últimos lotes</h2>
            {lotes.items.length === 0 ? <p className="mt-2 text-sm text-carbon/70">Aún no hay lotes. Carga tus fotos y forja el primero.</p> : (
              <ul className="mt-3 grid gap-2">
                {lotes.items.slice(0, 4).map((l) => <li key={l.id} className="rounded-xl bg-carbon/5 px-3 py-2 text-sm"><strong>{plural(l.cantidad)} · {l.receta}</strong><span className="block text-carbon/65">{l.formato} · {l.usuario} · {hace(l.fecha)}</span></li>)}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
