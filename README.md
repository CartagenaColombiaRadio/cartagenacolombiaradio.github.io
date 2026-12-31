# Cartagena Colombia Radio

Sitio estático publicado con GitHub Pages. El audio se distribuye desde Caster.fm y el reproductor HTML5 está integrado en la página principal.

## Archivos

- `index.html`: página principal y widget en vivo de Caster.fm.
- `styles.css`: diseño, paleta (azul cobalto, ocre y rojo) y adaptación a pantallas pequeñas.
- `assets/img/`: fotografías de Wikimedia Commons con licencia Creative Commons. Los créditos del pie de página son obligatorios: si cambias una foto, actualiza su crédito.
- `script.js`: año dinámico, lectura del estado público de Caster.fm y búsqueda de carátula por coincidencia exacta en el catálogo de Apple.

## Reproductor y transmisión

- El widget usa el token público de Caster.fm y carga el reproductor desde `cdn.cloud.caster.fm` por HTTPS.
- El oyente debe pulsar reproducir; el navegador normalmente bloquea el audio automático.
- La transmisión actual usa BUTT con MP3 a un máximo de 96 Kbps, de acuerdo con el plan gratuito.
- GitHub Pages aloja la página; Caster.fm recibe el audio de BUTT y lo distribuye a los oyentes.
- La tarjeta «Ahora suena» consulta `admin/publicstats.json` por HTTPS cada 15 segundos. Se verificó desde el origen de GitHub Pages que la respuesta fue HTTP 200 y permitió CORS (`*`).
- La tarjeta usa el artista, título y remix del stream. Cuando Apple devuelve una coincidencia exacta, presenta su carátula y un enlace al registro de Apple Music; si no encuentra coincidencia, conserva el icono de la emisora. Debajo se listan las últimas canciones que informa Caster.fm.
- El reproductor sigue siendo el widget oficial de Caster.fm; su enlace directo exige autenticación en el plan gratuito.
- Este borrador no modifica la página publicada ni contiene credenciales privadas.
