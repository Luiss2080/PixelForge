import Anillo, { Barritas } from '../components/Anillo';
import Aparece from '../components/Aparece';
import Contador from '../components/Contador';

/** Tarjetas de cifras: número que cuenta y, según el dato, anillo de proporción o serie de 7 días. */
export default function Cifras({ cifras }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cifras.map((c, i) => {
        const largo = String(c.valor).length > 9;
        return (
          <Aparece como="li" key={c.etiqueta} retraso={i * 90}>
            <div className="barrido group h-full rounded-2xl bg-white p-4 shadow-sm ring-1 ring-carbon/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: c.color }} />
              <span aria-hidden="true" className="absolute -right-6 -top-6 size-24 rounded-full opacity-10 transition duration-300 group-hover:scale-150" style={{ background: c.color }} />
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl text-white shadow-lg" style={{ background: c.color }}><c.icono className="size-5 animate-bambolear" aria-hidden="true" /></span>
                <div className="text-carbon">
                  {c.parte !== undefined && <Anillo parte={c.parte} color={c.color} etiqueta={`${c.etiqueta}: ${c.parte} %`} />}
                  {c.serie && <Barritas datos={c.serie} color={c.color} etiqueta={`${c.etiqueta}: últimos ${c.serie.length} días`} />}
                </div>
              </div>
              <p className={`mt-2 break-words font-display font-extrabold leading-tight tabular-nums ${largo ? 'text-xl' : 'whitespace-nowrap text-3xl'}`}><Contador valor={c.valor} /></p>
              <p className="text-sm font-semibold text-carbon/70">{c.etiqueta}</p>
              {c.nota && <p className="mt-1 text-xs text-carbon/55">{c.nota}</p>}
            </div>
          </Aparece>
        );
      })}
    </ul>
  );
}
