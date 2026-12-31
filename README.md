# Cartagena Colombia Radio — borrador de integración Caster.fm

Esta copia propone reemplazar el enlace que abría VirtualDJ por el widget HTML5 de Caster.fm dentro de la página.

## Archivos

- `index.html`: añade el reproductor de Caster.fm y actualiza los textos de ayuda.
- `styles.css`: conserva el diseño existente y define el espacio responsivo del reproductor.
- `script.js`: conserva la actualización del año del pie de página.

## Notas

- El widget usa el token público y carga el reproductor desde `cdn.cloud.caster.fm` por HTTPS.
- Los oyentes deben pulsar reproducir; el navegador normalmente no permite audio automático.
- El plan gratuito de Caster.fm permite hasta 96 Kbps. BUTT debe seguir transmitiendo MP3 a 96 Kbps o menos.
- Este borrador no modifica ni publica el repositorio de GitHub Pages.
