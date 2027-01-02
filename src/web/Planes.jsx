import { Check, Hammer } from 'lucide-react';
import Titulo from './Titulo';
import Fondo from '../components/Fondo';
import Aparece from '../components/Aparece';
import Dibujo from '../components/Dibujo';
import { formatearBs } from '../lib/fechas';
import { whatsappUrl } from '../lib/redes';

const PLANES = [
  { id: 'gratis', dibujo: 'recetas', nombre: 'Aprendiz', precio: 0, nota: 'Para probar sin compromiso', items: ['Editor completo', '3 recetas guardadas', 'Exporta JPG y PNG'], destacado: false },
  { id: 'taller', dibujo: 'proyectos', nombre: 'Taller', precio: 49, nota: 'Para fotógrafos y tiendas', items: ['Recetas ilimitadas', 'Proyectos guardados', 'Lote de forja y kit de formatos', 'Exporta también WebP', 'Historial de actividad'], destacado: true },
  { id: 'estudio', dibujo: 'ajustes', nombre: 'Estudio', precio: 129, nota: 'Para equipos de hasta 5 personas', items: ['Todo lo del plan Taller', 'Roles de equipo', 'Recetas compartidas', 'Atención prioritaria'], destacado: false },
];

export default function Planes() {
  return (
    <section id="planes" className="relative isolate scroll-mt-24 overflow-hidden bg-carbon py-20">
      <Fondo tipo="acero" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo oscuro etiqueta="Planes" titulo="Elige el yunque" resaltado="que va con tu taller" descripcion="Precios de ejemplo en bolivianos, por mes. Sin contratos: cambias o cancelas cuando quieras." />
        <ul className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
          {PLANES.map((p, i) => (
            <Aparece como="li" key={p.id} retraso={i * 140} className="grid">
            <div className={`relative flex flex-col rounded-3xl p-8 text-center transition duration-300 hover:-translate-y-2 ${p.destacado ? 'fondo-brasa text-carbon shadow-2xl shadow-brasa/30 md:-mt-4 md:pb-12' : 'vidrio'}`}>
              {p.destacado && <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-carbon px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-ambar">El más elegido</span>}
              <Dibujo nombre={p.dibujo} className="mx-auto mb-3 w-28" />
              <h3 className="text-2xl font-extrabold">{p.nombre}</h3>
              <p className={`mt-1 text-sm ${p.destacado ? 'text-carbon/80' : 'text-tiza'}`}>{p.nota}</p>
              <p className="mt-5 whitespace-nowrap font-display text-5xl font-extrabold">{p.precio === 0 ? 'Gratis' : formatearBs(p.precio)}{p.precio > 0 && <span className="text-base font-semibold opacity-70"> /mes</span>}</p>
              <ul className="mx-auto mt-6 grid flex-1 content-start gap-3 text-left">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 font-semibold"><Check className={`mt-0.5 size-5 shrink-0 ${p.destacado ? 'text-carbon' : 'text-ambar'}`} aria-hidden="true" />{it}</li>
                ))}
              </ul>
              <a
                href={p.precio === 0 ? '#/editor' : whatsappUrl(`Hola PixelForge, me interesa el plan ${p.nombre}.`)}
                {...(p.precio === 0 ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                className={`mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-bold transition ${p.destacado ? 'bg-carbon text-hueso hover:bg-hierro' : 'fondo-brasa text-white hover:brightness-110'}`}
              >
                <Hammer className="size-4" aria-hidden="true" />{p.precio === 0 ? 'Empezar gratis' : 'Consultar por WhatsApp'}
              </a>
            </div>
            </Aparece>
          ))}
        </ul>
      </div>
    </section>
  );
}
