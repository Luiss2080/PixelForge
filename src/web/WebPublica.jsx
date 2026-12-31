import Header from './Header';
import Hero from './Hero';
import Cinta from './Cinta';
import Demo from './Demo';
import Funciones from './Funciones';
import Proceso from './Proceso';
import Recetas from './Recetas';
import Planes from './Planes';
import Testimonios from './Testimonios';
import Preguntas from './Preguntas';
import CierreWhatsApp from './CierreWhatsApp';
import Footer from './Footer';
import Mascota from './Mascota';

export default function WebPublica({ ruta, ir }) {
  return (
    <>
      <Header ruta={ruta} ir={ir} />
      <main>
        <Hero ruta={ruta} ir={ir} />
        <Cinta />
        <Demo />
        <Funciones />
        <Proceso />
        <Recetas />
        <Planes />
        <Testimonios />
        <Preguntas />
        <CierreWhatsApp />
      </main>
      <Footer ruta={ruta} ir={ir} />
      <Mascota />
    </>
  );
}
