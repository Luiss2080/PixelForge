export const FORMATOS_RED = [
  { id: 'publicacion', etiqueta: 'Publicación', uso: 'Instagram y Facebook', w: 1080, h: 1080 },
  { id: 'vertical', etiqueta: 'Vertical', uso: 'Feed de Instagram', w: 1080, h: 1350 },
  { id: 'historia', etiqueta: 'Historia', uso: 'Historias y estados', w: 1080, h: 1920 },
  { id: 'portada', etiqueta: 'Portada', uso: 'Portada de Facebook', w: 1640, h: 624 },
  { id: 'catalogo', etiqueta: 'Catálogo', uso: 'Catálogo de WhatsApp', w: 1200, h: 900 },
];

export const FOCOS = [
  { id: 'centro', etiqueta: 'Centro', x: 0.5, y: 0.5 },
  { id: 'arriba', etiqueta: 'Arriba', x: 0.5, y: 0 },
  { id: 'abajo', etiqueta: 'Abajo', x: 0.5, y: 1 },
  { id: 'izquierda', etiqueta: 'Izquierda', x: 0, y: 0.5 },
  { id: 'derecha', etiqueta: 'Derecha', x: 1, y: 0.5 },
];

export const ESQUINAS = [
  { id: 'abajo-derecha', etiqueta: 'Abajo a la derecha' },
  { id: 'abajo-izquierda', etiqueta: 'Abajo a la izquierda' },
  { id: 'arriba-derecha', etiqueta: 'Arriba a la derecha' },
  { id: 'arriba-izquierda', etiqueta: 'Arriba a la izquierda' },
];

/** Recorte del original que cubre el destino sin deformarlo, desplazado según el foco. */
export function recorteCubrir(ancho, alto, destinoAncho, destinoAlto, foco = 'centro') {
  const f = FOCOS.find((x) => x.id === foco) ?? FOCOS[0];
  const escala = Math.max(destinoAncho / ancho, destinoAlto / alto);
  const w = destinoAncho / escala;
  const h = destinoAlto / escala;
  return { x: (ancho - w) * f.x, y: (alto - h) * f.y, w, h };
}

/** Punto y alineación del sello según la esquina elegida. */
export function posicionSello(ancho, alto, esquina = 'abajo-derecha') {
  const margen = Math.round(Math.min(ancho, alto) * 0.04);
  const derecha = esquina.endsWith('derecha');
  const abajo = esquina.startsWith('abajo');
  return {
    x: derecha ? ancho - margen : margen, y: abajo ? alto - margen : margen,
    alinear: derecha ? 'right' : 'left', base: abajo ? 'bottom' : 'top',
    letra: Math.max(18, Math.round(Math.min(ancho, alto) * 0.04)),
  };
}

/** Dibuja en `canvas` el formato pedido a partir de un lienzo ya forjado, con el sello de marca. */
export function componer(canvas, origen, formato, { foco, sello, esquina }) {
  canvas.width = formato.w;
  canvas.height = formato.h;
  const ctx = canvas.getContext('2d');
  const r = recorteCubrir(origen.width, origen.height, formato.w, formato.h, foco);
  ctx.drawImage(origen, r.x, r.y, r.w, r.h, 0, 0, formato.w, formato.h);
  const texto = (sello ?? '').trim();
  if (!texto) return canvas;
  const p = posicionSello(formato.w, formato.h, esquina);
  ctx.font = `800 ${p.letra}px "Bricolage Grotesque Variable", system-ui, sans-serif`;
  ctx.textAlign = p.alinear;
  ctx.textBaseline = p.base;
  ctx.shadowColor = 'rgba(0,0,0,.65)';
  ctx.shadowBlur = p.letra * 0.4;
  ctx.fillStyle = '#fff6ea';
  ctx.fillText(texto, p.x, p.y);
  return canvas;
}
