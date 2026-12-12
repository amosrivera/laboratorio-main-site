# laboratorio-main-site

Página principal de Laboratorio Escénico: https://laboescenico.com

Sitio estático (HTML + CSS + un poco de JS, sin build). Igual que teatro y aérea: Cloudflare Workers Builds publica cada push a `main` en el worker `laboratorio-main-site`.

## Archivos
- `index.html`, `inicio.css`
- `inicio.js`: contadores de horas. Hoy muestran noviembre (128 h en el aire, 136 h de teatro por asistencia real). Leen la dirección pública de totales de la app (`FUENTE`). Solo pueden leerla los dominios de `ORIGENES` en `src/contadores.js` del repo laboratorio-escenico: hoy laboescenico.com y la dirección workers.dev de este worker.
- `clase-teatro.mp4`: el mismo video de clase que usa teatro.laboescenico.com.
- `fotos/`: portada y fotos de Dos miradas, una escena (oct 2026), Día de la Danza (abr 2026), Campanas de la Noche (dic 2025) y de clases.
- Fuentes DM Sans (licencia en `OFL.txt`), ícono `logo.webp`.

## Para mantener
- La fila de la presentación navideña (19 dic 2026) se quita o pasa al archivo después de la fecha.
- Precios y horarios se copian de los sitios de teatro y aérea; si cambian allá, cambiarlos aquí también.
- El texto de "Lo que creemos" es el manifiesto corto, sin cambios.
