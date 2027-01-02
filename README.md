# PixelForge

Editor de imágenes en el navegador: filtros en vivo, **recetas de forja** reutilizables y una **temperatura de forja** que resume cuánto trabajaste cada foto. Tus imágenes nunca salen del equipo.

## Qué incluye
- **Web pública** (`#/`): hero, demo antes/después con filtros en vivo, recetas, planes en Bs, preguntas, cierre por WhatsApp y mascota Chispa con chat.
- **Editor** (`#/editor`): abrir/arrastrar JPG, PNG o WebP (hasta 25 MB), ajustes, filtros de un clic, giros, deshacer/rehacer (Ctrl Z / Ctrl Y), exportar con calidad y peso estimado.
- **Producción en serie** (`#/panel/lote` y `#/panel/formatos`): lote de forja (una receta para hasta 20 fotos, descarga en serie y registro) y kit de formatos (cinco medidas para redes con el sello de tu marca).
- **Mi espacio** (`#/panel`): resumen, proyectos, recetas, historial y ajustes, con Ctrl K, roles y modales Nuevo/Ver/Editar/Borrar.
- Todos los datos (clientes, CI, teléfonos, perfiles de redes) son **de ejemplo** y viven solo en el navegador.

## Desarrollo
```
npm install
cp .env.example .env.local   # cuentas de acceso rápido, solo en desarrollo
npm run dev      # puerto 50400
npm run lint && npm test && npm run build
```
