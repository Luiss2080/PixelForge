import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import Modal from '../components/Modal';
import Boton from '../components/Boton';
import Control from '../components/Control';
import { FORMATOS_EXPORTACION, blobDesdeCanvas } from './render';
import { formatearPeso } from '../lib/fechas';

export default function ModalExportar({ canvasRef, medidas, nombre, onClose, onExportado }) {
  const [formato, setFormato] = useState(FORMATOS_EXPORTACION[0]);
  const [calidad, setCalidad] = useState(90);
  const [peso, setPeso] = useState(null);

  useEffect(() => {
    let vivo = true;
    blobDesdeCanvas(canvasRef.current, formato, calidad / 100).then((b) => vivo && setPeso(b ? Math.round(b.size / 1024) : null));
    return () => { vivo = false; };
  }, [canvasRef, formato, calidad]);

  const descargar = async () => {
    const blob = await blobDesdeCanvas(canvasRef.current, formato, calidad / 100);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${nombre}.${formato.ext}`; a.click();
    URL.revokeObjectURL(url);
    onExportado({ formato: formato.etiqueta, calidad, peso: Math.round(blob.size / 1024), ancho: medidas.w, alto: medidas.h });
    onClose();
  };

  return (
    <Modal titulo="Exportar imagen" subtitulo="Elige formato y calidad" icono={Download} onClose={onClose}
      lateral={<dl className="grid gap-2 rounded-2xl bg-black/20 p-4 text-sm"><div className="flex justify-between"><dt>Medidas</dt><dd className="font-bold">{medidas.w} × {medidas.h} px</dd></div><div className="flex justify-between"><dt>Peso estimado</dt><dd className="font-bold">{peso == null ? 'Calculando…' : formatearPeso(peso)}</dd></div></dl>}
      pie={<><Boton variante="suave" onClick={onClose}>Cancelar</Boton><Boton icono={Download} onClick={descargar}>Descargar</Boton></>}>
      <div className="grid gap-5">
        <fieldset className="grid gap-2">
          <legend className="mb-1 text-sm font-bold">Formato</legend>
          <div className="grid grid-cols-3 gap-2">
            {FORMATOS_EXPORTACION.map((f) => (
              <button key={f.id} type="button" aria-pressed={formato.id === f.id} onClick={() => setFormato(f)} className={`min-h-11 rounded-xl border text-sm font-extrabold transition ${formato.id === f.id ? 'border-brasa bg-brasa text-white' : 'border-carbon/20 hover:border-brasa'}`}>{f.etiqueta}</button>
            ))}
          </div>
        </fieldset>
        {formato.id !== 'png' ? <Control etiqueta="Calidad" min={30} max={100} unidad="%" valor={calidad} onChange={setCalidad} /> : <p className="rounded-xl bg-carbon/5 p-3 text-center text-sm">PNG no pierde calidad, por eso no tiene deslizador.</p>}
      </div>
    </Modal>
  );
}
