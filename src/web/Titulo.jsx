/** Encabezado centrado de sección: etiqueta, título con parte resaltada y descripción. */
export default function Titulo({ etiqueta, titulo, resaltado, descripcion, oscuro = false, id }) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <p className={`inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] ${oscuro ? 'bg-ambar/15 text-ambar' : 'bg-brasa/15 text-ascua'}`}>
        <span className="size-2 rotate-45 bg-current" aria-hidden="true" />{etiqueta}
      </p>
      <h2 id={id} className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        {titulo} <span className={oscuro ? 'texto-brasa' : 'text-ascua'}>{resaltado}</span>
      </h2>
      {descripcion && <p className={`mx-auto mt-4 max-w-2xl text-lg ${oscuro ? 'text-hueso/75' : 'text-carbon/70'}`}>{descripcion}</p>}
    </header>
  );
}
