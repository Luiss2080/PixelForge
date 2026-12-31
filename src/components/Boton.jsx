const VARIANTES = {
  brasa: 'fondo-brasa text-white shadow-lg shadow-brasa/30 hover:brightness-110',
  carbon: 'bg-carbon text-hueso hover:bg-hierro',
  suave: 'bg-carbon/8 text-carbon hover:bg-carbon/15',
  borde: 'border border-hueso/30 text-hueso hover:bg-hueso/10',
  peligro: 'bg-[#c81e1e] text-white hover:bg-[#a31818]',
  whatsapp: 'bg-[#128c4a] text-white hover:bg-[#0f7a40]',
};

/** Botón o enlace con la misma apariencia. Pasa `href` para renderizar un enlace. */
export default function Boton({ variante = 'brasa', icono: Icono, children, className = '', href, ...props }) {
  const clases = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition duration-200 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50 ${VARIANTES[variante]} ${className}`;
  const contenido = <>{Icono && <Icono className="size-4 shrink-0" aria-hidden="true" />}{children}</>;
  return href
    ? <a href={href} className={clases} {...props}>{contenido}</a>
    : <button type="button" className={clases} {...props}>{contenido}</button>;
}
