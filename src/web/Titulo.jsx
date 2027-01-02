import Aparece from '../components/Aparece';

/** Encabezado centrado de sección: etiqueta, título con parte resaltada, golpe de forja y descripción. */
export default function Titulo({ etiqueta, titulo, resaltado, descripcion, oscuro = false, id }) {
  return (
    <Aparece como="header" className="mx-auto max-w-3xl text-center">
      <p className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] ${oscuro ? 'border-ambar/40 bg-ambar/15 text-ambar' : 'border-brasa/30 bg-brasa/15 text-ascua'}`}>
        <span className="size-2 rotate-45 animate-latir bg-current" aria-hidden="true" />{etiqueta}<span className="size-2 rotate-45 animate-latir bg-acero" aria-hidden="true" />
      </p>
      <h2 id={id} className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        {titulo} <span className={oscuro ? 'texto-brasa' : 'text-ascua'}>{resaltado}</span>
      </h2>
      <span aria-hidden="true" className="mx-auto mt-4 flex w-fit items-center gap-1.5">
        <span className="h-1.5 w-10 rounded-full bg-ambar" /><span className="h-1.5 w-10 rounded-full bg-brasa" /><span className="h-1.5 w-10 rounded-full bg-acero" />
      </span>
      {descripcion && <p className={`mx-auto mt-4 max-w-2xl text-lg ${oscuro ? 'text-hueso/75' : 'text-carbon/70'}`}>{descripcion}</p>}
    </Aparece>
  );
}
