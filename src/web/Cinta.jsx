import { Zap, ShieldCheck, Layers, Download, Sparkles, Undo2, Gauge, WifiOff } from 'lucide-react';

const ITEMS = [
  [Zap, 'Filtros en vivo'], [ShieldCheck, 'Tus fotos no salen de tu equipo'], [Layers, 'Recetas reutilizables'],
  [Download, 'JPG, PNG y WebP'], [Sparkles, 'Temperatura de forja'], [Undo2, 'Deshacer sin límite práctico'],
  [Gauge, 'Sin esperas ni colas'], [WifiOff, 'Funciona sin conexión'],
];

/** Cinta en movimiento: la lista se duplica para que el bucle no tenga saltos. */
export default function Cinta() {
  const fila = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y-4 border-carbon fondo-brasa py-3" aria-label="Ventajas de PixelForge">
      <ul className="flex w-max animate-cinta items-center gap-10 pr-10" role="list">
        {fila.map(([Icono, texto], i) => (
          <li key={i} aria-hidden={i >= ITEMS.length} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-extrabold uppercase tracking-wide text-carbon">
            <Icono className="size-5" aria-hidden="true" />{texto}
            <span className="ml-8 size-2 rotate-45 bg-carbon" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
