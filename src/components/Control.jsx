/** Deslizador con etiqueta y valor visibles. */
export default function Control({ etiqueta, valor, min, max, paso = 1, unidad = "", onChange, onCommit, tono = 'claro' }) {
  const texto = tono === 'claro' ? 'text-carbon' : 'text-hueso';
  return (
    <label className={`grid gap-1.5 text-sm font-semibold ${texto}`}>
      <span className="flex items-center justify-between">
        {etiqueta}
        <output className="rounded-md bg-brasa/15 px-2 py-0.5 text-xs font-extrabold tabular-nums text-ascua">{valor}{unidad}</output>
      </span>
      <input type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => onChange(Number(e.target.value))} onPointerUp={onCommit} onKeyUp={onCommit} className={`h-2 w-full cursor-pointer appearance-none rounded-full ${tono === 'claro' ? 'bg-carbon/20' : 'bg-hueso/30'} accent-brasa`} />
    </label>
  );
}
