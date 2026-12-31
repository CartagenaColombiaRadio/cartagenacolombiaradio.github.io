# Cartagena Colombia Radio

Sitio estático publicado con GitHub Pages. El audio se distribuye desde Caster.fm y el reproductor HTML5 está integrado en la página principal.

## Archivos

- `index.html`: página principal y widget en vivo de Caster.fm.
- `styles.css`: diseño y adaptación a pantallas pequeñas.
- `script.js`: año dinámico en el pie de página.

## Reproductor y transmisión

- El widget usa el token público de Caster.fm y carga el reproductor desde `cdn.cloud.caster.fm` por HTTPS.
- El oyente debe pulsar reproducir; el navegador normalmente bloquea el audio automático.
- La transmisión actual usa BUTT con MP3 a un máximo de 96 Kbps, de acuerdo con el plan gratuito.
- GitHub Pages aloja la página; Caster.fm recibe el audio de BUTT y lo distribuye a los oyentes.
