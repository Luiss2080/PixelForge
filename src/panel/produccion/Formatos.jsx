import { useState } from 'react';
import { Crop, Stamp, Download, TriangleAlert } from 'lucide-react';
import EncabezadoModulo from '../EncabezadoModulo';
import Boton from '../../components/Boton';
import { ZonaFotos, SelectorReceta, MUESTRAS } from './Selector';
import Vista from './Vista';
import { useColeccion, useValor, agregarHistorial } from '../../lib/store';
import { useSesion } from '../../lib/auth';
import { agregarArchivos, nombreSalida } from '../../lib/lote';
import { FORMATOS_RED, FOCOS, ESQUINAS, componer } from '../../lib/formatos';
import { forjar, descargarLienzo } from '../../lib/forjar';
import { FORMATOS_EXPORTACION } from '../../editor/render';
import { cssFiltroCompleto } from '../../filters';
import { PLANTILLAS } from '../../datos/plantillas';
import { HISTORIAL } from '../../datos/historial';

const campo = 'min-h-11 w-full rounded-xl border border-carbon/20 bg-white px-3 text-sm font-semibold';
const SELLO_BASE = { texto: 'Mi Taller', esquina: 'abajo-derecha' };

const generarArchivos = async (foto, receta, formatos, opciones) => {
  const origen = await forjar(foto.src, receta);
  for (let i = 0; i < formatos.length; i += 1) {
    const lienzo = componer(document.createElement('canvas'), origen, formatos[i], opciones);
    await descargarLienzo(lienzo, FORMATOS_EXPORTACION[0], nombreSalida(foto.nombre, formatos[i].id, 'jpg', i));
  }
};

/** Kit de formatos: de una foto salen las medidas de cada red, con el sello de la marca. */
export default function Formatos({ generar = generarArchivos }) {
  const { sesion, permisos } = useSesion();
  const recetas = useColeccion('plantillas', PLANTILLAS).items;
  const [sello, fijarSello] = useValor('sello', SELLO_BASE);
  const [foto, setFoto] = useState(MUESTRAS[0]);
  const [recetaId, setRecetaId] = useState('');
  const [foco, setFoco] = useState('centro');
  const [aviso, setAviso] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const receta = recetas.find((r) => r.id === recetaId);

  const elegir = (archivos) => {
    const { lista, errores } = agregarArchivos([], archivos.slice(0, 1));
    if (lista.length) setFoto({ ...lista[0], src: URL.createObjectURL(lista[0].archivo) });
    setAviso(errores.length ? { error: true, texto: errores.join(' ') } : null);
  };

  const descargar = async (formatos) => {
    setOcupado(true);
    try {
      await generar(foto, receta, formatos, { foco, sello: sello.texto, esquina: sello.esquina });
      const que = formatos.length === 1 ? `el formato ${formatos[0].etiqueta.toLowerCase()}` : `${formatos.length} formatos`;
      agregarHistorial(HISTORIAL, { tipo: 'exportacion', proyecto: foto.nombre, detalle: `Generó ${que} para redes.`, usuario: sesion.corto });
      setAviso({ texto: `Listo: descargaste ${que}.` });
    } catch (e) {
      setAviso({ error: true, texto: e.message });
    } finally {
      setOcupado(false);
    }
  };
  const bloqueado = ocupado || !permisos.puedeEditar;

  return (
    <div className="grid grid-cols-1 gap-5">
      <EncabezadoModulo miga={['Producción', 'Kit de formatos']} icono={Crop} dibujo="formatos" titulo="Kit de" resaltado="formatos" subtitulo="Una foto, cinco medidas para tus redes y tu sello en la esquina."
        acciones={<Boton icono={Download} disabled={bloqueado} title={permisos.puedeEditar ? undefined : 'Tu rol solo puede mirar'} onClick={() => descargar(FORMATOS_RED)}>Descargar los 5</Boton>} />
      {aviso && <p role="status" className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold ${aviso.error ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>{aviso.error && <TriangleAlert className="size-4" aria-hidden="true" />}{aviso.texto}</p>}
      <div className="grid items-stretch gap-5 lg:grid-cols-2">
        <ZonaFotos dibujo="formatos" titulo={`Foto: ${foto.nombre}`} texto="Suelta otra foto para cambiarla." onArchivos={elegir} onMuestras={() => setFoto(MUESTRAS[foto.id === MUESTRAS[0].id ? 1 : 0])} />
        <section className="grid content-center gap-4 rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-carbon/10">
          <h2 className="flex items-center justify-center gap-2 text-lg font-extrabold"><Stamp className="size-5 text-brasa" aria-hidden="true" />Sello de marca</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-bold sm:col-span-2">Texto del sello<input className={campo} maxLength={40} value={sello.texto} onChange={(e) => fijarSello({ ...sello, texto: e.target.value })} placeholder="Nombre de tu marca" /></label>
            <label className="grid gap-1 text-sm font-bold">Esquina<select className={campo} value={sello.esquina} onChange={(e) => fijarSello({ ...sello, esquina: e.target.value })}>{ESQUINAS.map((x) => <option key={x.id} value={x.id}>{x.etiqueta}</option>)}</select></label>
            <label className="grid gap-1 text-sm font-bold">Encuadre<select className={campo} value={foco} onChange={(e) => setFoco(e.target.value)}>{FOCOS.map((x) => <option key={x.id} value={x.id}>{x.etiqueta}</option>)}</select></label>
          </div>
          <SelectorReceta recetas={recetas} valor={recetaId} onElegir={setRecetaId} />
        </section>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {FORMATOS_RED.map((f) => <Vista key={f.id} formato={f} foto={foto} filtro={receta ? cssFiltroCompleto(receta, receta.filtro) : undefined} foco={foco} sello={sello.texto} esquina={sello.esquina} bloqueado={bloqueado} onDescargar={() => descargar([f])} />)}
      </ul>
    </div>
  );
}
