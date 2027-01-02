import Header from './Header';
import Hero from './Hero';
import Cinta from './Cinta';
import Demo from './Demo';
import Funciones from './Funciones';
import Proceso from './Proceso';
import Recetas from './Recetas';
import Planes from './Planes';
import Casos from './Casos';
import Produccion from './Produccion';
import Onda from '../components/Onda';
import Preguntas from './Preguntas';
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
        <Onda color="#16110d" fondo="#fff6ea" />
        <Funciones />
        <Proceso />
        <Produccion />
        <Onda color="#f4e6d2" fondo="#241b15" />
        <Recetas />
        <Onda color="#16110d" fondo="#f4e6d2" />
        <Planes />
        <Onda color="#fff6ea" fondo="#16110d" />
        <Casos />
        <Preguntas />
      </main>
      <Footer ruta={ruta} ir={ir} />
      <Mascota />
    </>
  );
}
