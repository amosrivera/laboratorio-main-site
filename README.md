# laboratorio-main-site

Página principal de Laboratorio Escénico: https://laboescenico.com

Sitio estático (HTML + CSS + un poco de JS, sin build). Igual que teatro y aérea: Cloudflare Workers Builds publica cada push a `main` en el worker `laboratorio-main-site`.

## Archivos
- `index.html`, `inicio.css`
- `inicio.js`: contadores de horas. Hoy muestran noviembre (128 h en el aire, 136 h de teatro por asistencia real). Leen la dirección pública de totales de la app (`FUENTE`). Solo pueden leerla los dominios de `ORIGENES` en `src/contadores.js` del repo laboratorio-escenico: hoy laboescenico.com y la dirección workers.dev de este worker.
- `clase-teatro.mp4`: el mismo video de clase que usa teatro.laboescenico.com.
- `fotos/`: portada y fotos de Dos miradas, una escena (oct 2026), Día de la Danza (abr 2026), Campanas de la Noche (dic 2025) y de clases.
- Fuentes DM Sans en woff2 (las .ttf quedan de respaldo; licencia en `OFL.txt`), ícono `logo.webp`.
- `og.jpg` (1200×630): la imagen que sale al compartir el enlace.
- `robots.txt`, `sitemap.xml` y `llms.txt` (resumen para modelos de IA). Si cambian precios u horarios, cambiarlos también en `llms.txt` y en las preguntas frecuentes.

## Para mantener
- La fila de la presentación navideña (19 dic 2026) se quita o pasa al archivo después de la fecha. Ese día también se quita el `Event` del bloque `ld+json` de `index.html` y la línea de la presentación en `llms.txt`.
- Precios y horarios se copian de los sitios de teatro y aérea; si cambian allá, cambiarlos aquí también.
- El texto de "Lo que creemos" es el manifiesto corto, sin cambios.

## Velocidad (dic 2026)
- Fotos en WebP (misma foto, menos peso). Los JPG/PNG originales quedan en el repo como respaldo.
- `_headers`: el navegador guarda fotos, fuentes, CSS y JS una semana. Si cambiás una foto, subila con otro nombre. Si cambiás CSS o JS, subí el número `?v=` en `index.html`.
- `_headers` también marca las direcciones workers.dev como `noindex`, para que Google no las muestre como copia del sitio.
