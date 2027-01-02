import { ShieldCheck, FileText, Cookie, ArrowLeft } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import Mascota from './Mascota';
import Titulo from './Titulo';
import Migas from './Migas';
import Fondo from '../components/Fondo';
import Dibujo from '../components/Dibujo';
import Aparece from '../components/Aparece';
import { LEGAL } from '../datos/legal';

const ICONOS = { escudo: ShieldCheck, archivo: FileText, galleta: Cookie };

export default function PaginaLegal({ ruta, ir }) {
  const d = LEGAL[ruta];
  const Icono = ICONOS[d.icono];
  return (
    <>
      <Header ruta={ruta} ir={ir} />
      <main className="relative isolate overflow-hidden bg-hueso py-16 text-carbon">
        <Fondo tipo="clara" />
        <div className="absolute left-[5%] top-24 hidden xl:block"><Dibujo nombre="historial" className="w-52" /></div>
        <div className="absolute right-[5%] top-40 hidden xl:block"><Dibujo nombre="ajustes" className="w-52" /></div>
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <Migas actual={`${d.titulo} ${d.resaltado}`} />
          <Titulo etiqueta="Documento de ejemplo" titulo={d.titulo} resaltado={d.resaltado} descripcion="Última revisión: 31 de diciembre de 2026." />
          <ul className="mt-10 grid gap-4">
            {d.bloques.map(([t, texto]) => (
              <Aparece como="li" key={t} className="barrido rounded-3xl border border-carbon/10 bg-white p-6 text-center shadow-sm">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl fondo-brasa text-white"><Icono className="size-6 animate-bambolear" aria-hidden="true" /></span>
                <h2 className="mt-3 text-xl font-extrabold">{t}</h2>
                <p className="mt-1 text-carbon/75">{texto}</p>
              </Aparece>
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
