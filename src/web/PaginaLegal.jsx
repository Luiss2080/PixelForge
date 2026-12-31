import { ShieldCheck, FileText, Cookie, ArrowLeft } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import Mascota from './Mascota';
import Titulo from './Titulo';
import { LEGAL } from '../datos/legal';

const ICONOS = { escudo: ShieldCheck, archivo: FileText, galleta: Cookie };

export default function PaginaLegal({ ruta, ir }) {
  const d = LEGAL[ruta];
  const Icono = ICONOS[d.icono];
  return (
    <>
      <Header ruta={ruta} ir={ir} />
      <main className="relative overflow-hidden bg-hueso py-16 text-carbon">
        <div className="trama-clara absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <Titulo etiqueta="Documento de ejemplo" titulo={d.titulo} resaltado={d.resaltado} descripcion="Última revisión: 31 de diciembre de 2026." />
          <ul className="mt-10 grid gap-4">
            {d.bloques.map(([t, texto]) => (
              <li key={t} className="rounded-3xl border border-carbon/10 bg-white p-6 text-center shadow-sm">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl fondo-brasa text-white"><Icono className="size-6" aria-hidden="true" /></span>
                <h2 className="mt-3 text-xl font-extrabold">{t}</h2>
                <p className="mt-1 text-carbon/75">{texto}</p>
              </li>
            ))}
          </ul>
          <a href="#/" className="mx-auto mt-8 flex w-fit items-center gap-2 font-bold text-ascua hover:underline"><ArrowLeft className="size-4" aria-hidden="true" />Volver al inicio</a>
        </div>
      </main>
      <Footer ruta={ruta} ir={ir} />
      <Mascota />
    </>
  );
}
