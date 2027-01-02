import { validarArchivo } from '../editor/render';

export const LIMITE_LOTE = 20;
/** Estimación de lo que cuesta retocar una foto a mano; se muestra como estimación. */
export const MINUTOS_POR_FOTO = 3;

/** Añade archivos a la tanda: rechaza formatos no admitidos, repetidos y lo que pase del límite. */
export function agregarArchivos(actuales, nuevos) {
  const lista = [...actuales];
  const errores = [];
  for (const archivo of nuevos) {
    const error = validarArchivo(archivo);
    const nombre = archivo.name.replace(/\.[^.]+$/, '');
    if (error) errores.push(`${archivo.name}: ${error}`);
    else if (lista.some((f) => f.nombre === nombre && f.peso === archivo.size)) errores.push(`${archivo.name}: ya está en la tanda.`);
    else if (lista.length >= LIMITE_LOTE) { errores.push(`Un lote admite hasta ${LIMITE_LOTE} fotos.`); break; }
    else lista.push({ id: `${nombre}-${archivo.size}`, nombre, peso: archivo.size, archivo });
  }
  return { lista, errores };
}

const limpio = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'foto';

export const nombreSalida = (foto, sufijo, ext, indice) => `${String(indice + 1).padStart(2, '0')}-${limpio(foto)}-${limpio(sufijo)}.${ext}`;

export const resumenLotes = (lotes) => {
  const fotos = lotes.reduce((s, l) => s + l.cantidad, 0);
  return { lotes: lotes.length, fotos, minutos: fotos * MINUTOS_POR_FOTO };
};
