import { useRuta, partirRuta } from './lib/router';
import WebPublica from './web/WebPublica';
import Login from './login/Login';
import Editor from './editor/Editor';

export default function App() {
  const { ruta, ir } = useRuta();
  const { camino } = partirRuta(ruta);
  if (camino === '/login') return <Login ir={ir} />;
  if (camino === '/editor') return <Editor ruta={ruta} ir={ir} />;
  return <WebPublica ruta="/" ir={ir} />;
}
