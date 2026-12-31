import { useRuta, partirRuta } from './lib/router';
import WebPublica from './web/WebPublica';

export default function App() {
  const { ruta, ir } = useRuta();
  const { camino } = partirRuta(ruta);
  if (camino === '/') return <WebPublica ruta={ruta} ir={ir} />;
  return <WebPublica ruta="/" ir={ir} />;
}
