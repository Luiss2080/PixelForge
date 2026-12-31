import { useState } from 'react';
import { FolderPlus, BookmarkPlus } from 'lucide-react';
import Modal from '../components/Modal';
import Boton from '../components/Boton';
import { CATEGORIAS_PLANTILLA } from '../datos/plantillas';

const campo = 'w-full rounded-xl border border-carbon/20 bg-white px-4 py-2.5 focus:border-brasa focus:outline-none focus:ring-2 focus:ring-brasa/30';

/** Guarda el trabajo actual como proyecto o como receta. */
export default function ModalGuardar({ tipo, nombreInicial, resumen, onGuardar, onClose }) {
  const [nombre, setNombre] = useState(nombreInicial);
  const [categoria, setCategoria] = useState(CATEGORIAS_PLANTILLA[0]);
  const [error, setError] = useState('');
  const esReceta = tipo === 'receta';

  const enviar = (e) => {
    e.preventDefault();
    if (nombre.trim().length < 3) return setError('El nombre necesita al menos 3 letras.');
    onGuardar({ nombre: nombre.trim(), categoria });
  };

  return (
    <Modal titulo={esReceta ? 'Guardar receta' : 'Guardar proyecto'} subtitulo={esReceta ? 'Reutiliza estos ajustes en otras fotos' : 'Queda en Mi espacio'} icono={esReceta ? BookmarkPlus : FolderPlus} tono={esReceta ? 'acero' : 'brasa'}
      lateral={<ul className="grid gap-1.5 rounded-2xl bg-black/20 p-4 text-sm">{resumen.map(([k, v]) => <li key={k} className="flex justify-between gap-3"><span>{k}</span><strong>{v}</strong></li>)}</ul>}
      onClose={onClose}>
      <form onSubmit={enviar} className="grid gap-4" noValidate>
        <label className="grid gap-1.5 text-sm font-bold">Nombre
          <input className={campo} value={nombre} onChange={(e) => setNombre(e.target.value)} autoFocus />
        </label>
        {esReceta && (
          <label className="grid gap-1.5 text-sm font-bold">Categoría
            <select className={campo} value={categoria} onChange={(e) => setCategoria(e.target.value)}>{CATEGORIAS_PLANTILLA.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
        )}
        {error && <p role="alert" className="rounded-xl bg-red-100 px-3 py-2 text-center text-sm font-semibold text-red-800">{error}</p>}
        <div className="flex flex-wrap justify-center gap-2 border-t border-carbon/10 pt-4">
          <Boton variante="suave" onClick={onClose}>Cancelar</Boton>
          <Boton type="submit" icono={esReceta ? BookmarkPlus : FolderPlus}>Guardar</Boton>
        </div>
      </form>
    </Modal>
  );
}
