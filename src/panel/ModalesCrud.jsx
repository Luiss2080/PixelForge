import { useState } from 'react';
import { Plus, Pencil, Trash2, Eye, TriangleAlert } from 'lucide-react';
import Modal from '../components/Modal';
import Boton from '../components/Boton';

const campoCls = 'w-full rounded-xl border border-carbon/20 bg-white px-3.5 py-2.5 text-base focus:border-brasa focus:outline-none focus:ring-2 focus:ring-brasa/30';

const Dato = ({ k, children, ancho }) => (
  <div className={`${ancho ? 'sm:col-span-2 ' : ''}grid gap-0.5 rounded-xl bg-carbon/5 px-4 py-3 text-center`}>
    <dt className="text-xs font-extrabold uppercase tracking-wider text-ascua">{k}</dt>
    <dd className="break-words font-semibold">{children}</dd>
  </div>
);

export function ModalFormulario({ config, item, onGuardar, onClose }) {
  const editando = Boolean(item);
  const [valores, setValores] = useState(() => item ?? config.nuevo());
  const [errores, setErrores] = useState({});

  const enviar = (e) => {
    e.preventDefault();
    const err = {};
    config.campos.forEach((c) => {
      const v = valores[c.id];
      if (c.requerido && (v === '' || v == null)) err[c.id] = 'Este dato es obligatorio.';
      else if (c.patron && !c.patron.test(String(v))) err[c.id] = c.mensaje;
      else if (c.tipo === 'number' && (v < (c.min ?? 0))) err[c.id] = `Debe ser ${c.min ?? 0} o más.`;
    });
    setErrores(err);
    if (!Object.keys(err).length) onGuardar(valores);
  };
  const fijar = (id, v) => setValores((x) => ({ ...x, [id]: v }));
  const lateral = config.lateralFormulario?.(valores);

  return (
    <Modal titulo={editando ? `Editar ${config.singular}` : `Nuev${config.articulo ?? 'o'} ${config.singular}`} subtitulo={editando ? valores.nombre : config.ayudaNuevo} icono={editando ? Pencil : Plus} tono={editando ? 'acero' : 'brasa'}
      lateral={lateral && <ul className="grid gap-1.5 rounded-2xl bg-black/20 p-4 text-sm">{lateral.map(([k, v]) => <li key={k} className="flex justify-between gap-3"><span>{k}</span><strong className="text-right">{v}</strong></li>)}</ul>}
      onClose={onClose}>
      <form onSubmit={enviar} noValidate className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {config.campos.map((c) => (
            <label key={c.id} className={`grid content-start gap-1.5 text-sm font-bold ${c.ancho === 'completo' ? 'sm:col-span-2' : ''}`}>
              {c.etiqueta}
              {c.tipo === 'select' ? (
                <select className={campoCls} value={valores[c.id] ?? ''} onChange={(e) => fijar(c.id, e.target.value)}>{c.opciones.map((o) => <option key={o.id ?? o} value={o.id ?? o}>{o.etiqueta ?? o}</option>)}</select>
              ) : c.tipo === 'textarea' ? (
                <textarea rows={3} className={campoCls} value={valores[c.id] ?? ''} onChange={(e) => fijar(c.id, e.target.value)} />
              ) : (
                <input className={campoCls} type={c.tipo === 'number' ? 'number' : 'text'} value={valores[c.id] ?? ''} onChange={(e) => fijar(c.id, c.tipo === 'number' ? Number(e.target.value) : e.target.value)} placeholder={c.ejemplo} aria-invalid={Boolean(errores[c.id])} />
              )}
              {errores[c.id] && <span role="alert" className="text-xs font-semibold text-red-700">{errores[c.id]}</span>}
            </label>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2 border-t border-carbon/10 pt-4">
          <Boton variante="suave" onClick={onClose}>Cancelar</Boton>
          <Boton type="submit" icono={editando ? Pencil : Plus}>{editando ? 'Guardar cambios' : `Crear ${config.singular}`}</Boton>
        </div>
      </form>
    </Modal>
  );
}

export function ModalVer({ config, item, onEditar, onClose, puedeEditar }) {
  const d = config.detalle(item);
  return (
    <Modal titulo={d.titulo} subtitulo={d.subtitulo} icono={d.icono ?? Eye} tono={d.tono}
      lateral={<ul className="grid gap-1.5 rounded-2xl bg-black/20 p-4 text-sm">{d.lateral.map(([k, v]) => <li key={k} className="flex justify-between gap-3"><span>{k}</span><strong className="text-right">{v}</strong></li>)}</ul>}
      onClose={onClose}
      pie={<><Boton variante="suave" onClick={onClose}>Cerrar</Boton>{config.puedeEditar !== false && <Boton icono={Pencil} disabled={!puedeEditar} onClick={onEditar}>Editar</Boton>}</>}>
      <dl className="grid gap-3 sm:grid-cols-2">{d.secciones.map(([k, v], i) => <Dato key={k} k={k} ancho={i === d.secciones.length - 1 && d.secciones.length % 2 === 1}>{v}</Dato>)}</dl>
    </Modal>
  );
}

export function ModalBorrar({ config, item, onConfirmar, onClose }) {
  const d = config.detalle(item);
  return (
    <Modal titulo={`Borrar ${config.singular}`} subtitulo="Esta acción no se puede deshacer" icono={Trash2} tono="peligro" ancho="max-w-3xl"
      lateral={<p className="rounded-2xl bg-black/25 p-4 text-sm font-semibold">{d.titulo}</p>}
      onClose={onClose}
      pie={<><Boton variante="suave" onClick={onClose}>Conservar</Boton><Boton variante="peligro" icono={Trash2} onClick={onConfirmar}>Sí, borrar</Boton></>}>
      <div className="grid justify-items-center gap-3 py-2 text-center">
        <TriangleAlert className="size-12 text-[#c81e1e]" aria-hidden="true" />
        <p className="text-lg font-bold">¿Seguro que quieres borrar este {config.singular}?</p>
        <p className="text-carbon/70">{config.avisoBorrar ?? 'Se quitará de tu espacio y no podrás recuperarlo.'}</p>
      </div>
    </Modal>
  );
}
