import { useRuta, partirRuta } from './lib/router';
import WebPublica from './web/WebPublica';
import Login from './login/Login';
import Editor from './editor/Editor';
import PaginaLegal from './web/PaginaLegal';
import { LEGAL } from './datos/legal';
import PanelLayout from './panel/PanelLayout';

export default function App() {
  const { ruta, ir } = useRuta();
  const { camino } = partirRuta(ruta);
  if (camino === '/login') return <Login ir={ir} />;
  if (camino === '/editor') return <Editor ruta={ruta} />;
  if (camino.startsWith('/panel')) return <PanelLayout camino={camino} ir={ir} />;
  if (LEGAL[camino]) return <PaginaLegal ruta={camino} ir={ir} />;
  return <WebPublica ruta="/" ir={ir} />;
}
