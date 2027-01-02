import { useCallback, useEffect, useRef, useState } from 'react';
import { Undo2, Redo2, ZoomIn, ZoomOut, Upload, Download, FolderPlus, Eye, LayoutDashboard, Home, ImageUp, TriangleAlert } from 'lucide-react';
import Logo from '../components/Logo';
import Redes from '../components/Redes';
import Boton from '../components/Boton';
import PanelAjustes from './PanelAjustes';
import ModalExportar from './ModalExportar';
import ModalGuardar from './ModalGuardar';
import { useEditor } from './useEditor';
import { dibujar, validarArchivo } from './render';
import { useColeccion, agregarHistorial } from '../lib/store';
import { useSesion } from '../lib/auth';
import { partirRuta } from '../lib/router';
import { PLANTILLAS } from '../datos/plantillas';
import { PROYECTOS } from '../datos/proyectos';
import { HISTORIAL } from '../datos/historial';

const MUESTRA = { src: '/muestras/atardecer.svg', nombre: 'atardecer-en-la-llanura' };
const icono = 'grid size-10 place-items-center rounded-full border border-hueso/20 text-hueso transition hover:bg-hueso/10 disabled:opacity-35';

export default function Editor({ ruta }) {
  const editor = useEditor();
  const { estado, deshacer, rehacer, aplicar } = editor;
  const canvasRef = useRef(null);
  const entrada = useRef(null);
  const [img, setImg] = useState(null);
  const [nombre, setNombre] = useState(MUESTRA.nombre);
  const [zoom, setZoom] = useState(1);
  const [original, setOriginal] = useState(false);
  const [modal, setModal] = useState(null);
  const [aviso, setAviso] = useState(null);
  const [arrastrando, setArrastrando] = useState(false);
  const [medidas, setMedidas] = useState({ w: 0, h: 0 });
  const { sesion } = useSesion();
  const recetas = useColeccion('plantillas', PLANTILLAS);
  const proyectos = useColeccion('proyectos', PROYECTOS);
  const { params } = partirRuta(ruta);

  const cargar = useCallback((src, nombreNuevo) => {
    const i = new Image();
    i.onload = () => { setImg(i); setNombre(nombreNuevo); editor.reiniciar(); setZoom(1); };
    i.onerror = () => setAviso({ tipo: 'error', texto: 'No se pudo abrir esa imagen. Prueba con otra.' });
    i.src = src;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { cargar(MUESTRA.src, MUESTRA.nombre); }, [cargar]);
  useEffect(() => { if (img) setMedidas(dibujar(canvasRef.current, img, estado, original)); }, [img, estado, original]);

  const aplicarReceta = useCallback((p) => aplicar({ ajustes: { brillo: p.brillo, contraste: p.contraste, saturacion: p.saturacion, tono: p.tono, desenfoque: p.desenfoque }, filtro: p.filtro }), [aplicar]);
  useEffect(() => {
    const r = recetas.items.find((x) => x.id === params.get('receta'));
    if (r && img) aplicarReceta(r);
  }, [img]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (aviso?.tipo === 'ok') { const t = setTimeout(() => setAviso(null), 4000); return () => clearTimeout(t); } }, [aviso]);

  const abrir = (archivo) => {
    const error = validarArchivo(archivo);
    if (error) return setAviso({ tipo: 'error', texto: error });
    setAviso(null);
    cargar(URL.createObjectURL(archivo), archivo.name.replace(/\.[^.]+$/, ''));
  };

  const quien = sesion?.corto ?? 'Invitado';
  const exportado = (d) => {
    agregarHistorial(HISTORIAL, { tipo: 'exportacion', proyecto: nombre, detalle: `Exportó 1 imagen en ${d.formato}, calidad ${d.calidad} %.`, usuario: quien });
    setAviso({ tipo: 'ok', texto: 'Imagen exportada. Quedó registrada en tu historial.' });
  };
  const pedirGuardar = (tipo) => (sesion ? setModal(tipo) : setAviso({ tipo: 'error', texto: 'Entra a tu espacio para guardar. Es una cuenta de ejemplo y toma unos segundos.' }));
  const resumen = [['Medidas', `${medidas.w} × ${medidas.h} px`], ['Brillo', `${estado.ajustes.brillo} %`], ['Contraste', `${estado.ajustes.contraste} %`], ['Saturación', `${estado.ajustes.saturacion} %`]];

  const guardar = ({ nombre: n, categoria }) => {
    const a = estado.ajustes;
    if (modal === 'receta') {
      recetas.crear({ nombre: n, categoria, brillo: a.brillo, contraste: a.contraste, saturacion: a.saturacion, tono: a.tono, desenfoque: a.desenfoque, filtro: estado.filtro, usos: 0, estado: 'activa', creada: new Date().toISOString(), descripcion: 'Receta creada desde el editor.' });
      agregarHistorial(HISTORIAL, { tipo: 'plantilla', proyecto: n, detalle: 'Creó una receta desde el editor.', usuario: quien });
    } else {
      proyectos.crear({ nombre: n, cliente: 'Cliente de ejemplo', ci: '1000001 SC', telefono: '+591 70000020', formato: 'JPG', ancho: medidas.w, alto: medidas.h, peso: 900, estado: 'borrador', plantillaId: null, nota: 'Guardado desde el editor.', actualizado: new Date().toISOString() });
      agregarHistorial(HISTORIAL, { tipo: 'edicion', proyecto: n, detalle: 'Guardó el proyecto desde el editor.', usuario: quien });
    }
    setModal(null);
    setAviso({ tipo: 'ok', texto: modal === 'receta' ? 'Receta guardada.' : 'Proyecto guardado en Mi espacio.' });
  };

  return (
    <div className="flex h-screen flex-col bg-carbon text-hueso"
      onDragOver={(e) => { e.preventDefault(); setArrastrando(true); }} onDragLeave={() => setArrastrando(false)}
      onDrop={(e) => { e.preventDefault(); setArrastrando(false); abrir(e.dataTransfer.files[0]); }}>
      <header className="relative flex flex-wrap items-center justify-between gap-2 bg-ceniza px-3 py-2.5">
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 grid h-1 grid-cols-3"><i className="bg-ambar" /><i className="bg-brasa" /><i className="bg-acero" /></span>
        <a href="#/" aria-label="PixelForge, inicio"><Logo /></a>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button type="button" className={icono} onClick={deshacer} disabled={!editor.puedeDeshacer} aria-label="Deshacer"><Undo2 className="size-5" /></button>
          <button type="button" className={icono} onClick={rehacer} disabled={!editor.puedeRehacer} aria-label="Rehacer"><Redo2 className="size-5" /></button>
          <button type="button" className={icono} onClick={() => setZoom((z) => Math.max(0.25, z - 0.25))} aria-label="Alejar"><ZoomOut className="size-5" /></button>
          <output className="w-12 text-center text-sm font-bold tabular-nums">{Math.round(zoom * 100)}%</output>
          <button type="button" className={icono} onClick={() => setZoom((z) => Math.min(3, z + 0.25))} aria-label="Acercar"><ZoomIn className="size-5" /></button>
          <button type="button" className={icono} onPointerDown={() => setOriginal(true)} onPointerUp={() => setOriginal(false)} onPointerLeave={() => setOriginal(false)} aria-label="Mantén para ver el original" title="Mantén para ver el original"><Eye className="size-5" /></button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <Redes tamano="sm" className="hidden xl:flex" />
          <Boton variante="borde" icono={Upload} onClick={() => entrada.current.click()}>Abrir</Boton>
          <Boton variante="borde" icono={FolderPlus} onClick={() => pedirGuardar('proyecto')}>Guardar</Boton>
          <Boton icono={Download} onClick={() => setModal('exportar')}>Exportar</Boton>
          <a href={sesion ? '#/panel' : '#/'} className={icono} aria-label={sesion ? 'Ir a Mi espacio' : 'Ir al inicio'}>{sesion ? <LayoutDashboard className="size-5" /> : <Home className="size-5" />}</a>
        </div>
        <input ref={entrada} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" aria-label="Elegir imagen" onChange={(e) => { abrir(e.target.files[0]); e.target.value = ''; }} />
      </header>
      {aviso && (
        <p role="status" className={`flex items-center justify-center gap-2 px-4 py-2 text-center text-sm font-bold ${aviso.tipo === 'error' ? 'bg-red-900 text-red-100' : 'bg-emerald-800 text-emerald-50'}`}>
          {aviso.tipo === 'error' && <TriangleAlert className="size-4" aria-hidden="true" />}{aviso.texto}
          {aviso.tipo === 'error' && !sesion && aviso.texto.startsWith('Entra') && <a href="#/login" className="underline">Entrar</a>}
        </p>
      )}
      <div className="grid min-h-0 flex-1 lg:grid-cols-[1fr_22rem]">
        <main className="trama-pixeles relative min-h-[50vh] overflow-auto bg-black/40 p-4">
          <div className="grid min-h-full place-items-center">
            <canvas ref={canvasRef} aria-label={`Imagen en edición: ${nombre}`} style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? '100%' : 'none', maxHeight: zoom === 1 ? 'calc(100vh - 9rem)' : 'none', objectFit: 'contain' }} className="rounded-lg bg-white shadow-2xl shadow-black/60" />
          </div>
          {arrastrando && (
            <div className="absolute inset-3 grid place-items-center rounded-2xl border-4 border-dashed border-ambar bg-carbon/85 text-center">
              <p className="flex flex-col items-center gap-2 text-xl font-extrabold"><ImageUp className="size-12 text-ambar" aria-hidden="true" />Suelta tu foto para abrirla</p>
            </div>
          )}
          <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-carbon/80 px-3 py-1 text-xs text-tiza">{nombre} · JPG, PNG o WebP hasta 25 MB · arrastra una foto aquí</p>
        </main>
        <aside aria-label="Ajustes" className="min-h-0 overflow-y-auto border-l border-hueso/10 bg-ceniza">
          <PanelAjustes editor={editor} recetas={recetas.items} onAplicarReceta={aplicarReceta} onGuardarReceta={() => pedirGuardar('receta')} />
        </aside>
      </div>
      {modal === 'exportar' && <ModalExportar canvasRef={canvasRef} medidas={medidas} nombre={nombre} onClose={() => setModal(null)} onExportado={exportado} />}
      {(modal === 'proyecto' || modal === 'receta') && <ModalGuardar tipo={modal} nombreInicial={nombre} resumen={resumen} onGuardar={guardar} onClose={() => setModal(null)} />}
    </div>
  );
}
