# Cartagena Colombia Radio — primera versión

Página estática para GitHub Pages. No incluye un servidor de audio: el botón abre el enlace público de VirtualDJ en otra pestaña.

## Publicar gratis con GitHub Pages

1. En GitHub, crea un repositorio público llamado `willy-laza-radio`.
2. Sube `index.html`, `styles.css` y `script.js` a la raíz del repositorio.
3. Abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio. La dirección será:
   `https://TU-USUARIO.github.io/willy-laza-radio/`

## Enlace de VirtualDJ

El botón está configurado con el enlace público que aparece en la captura:
`https://virtualdj.com/broadcast/user26278035`

Si VirtualDJ te entrega otro enlace en futuras transmisiones, cambia el `href` del botón en `index.html`.

## Importante sobre el audio

Esta versión abre el reproductor oficial de VirtualDJ en una pestaña nueva. No intenta incrustar el reproductor HTTP dentro de GitHub Pages HTTPS, porque el navegador puede bloquearlo por contenido mixto o por las restricciones del reproductor.

La transmisión directa de VirtualDJ usa conexiones entrantes al puerto TCP 8000. VirtualDJ indica que puede ser necesario permitirlo en el firewall y configurar port forwarding en el router. Comprueba la conectividad con la transmisión activa antes de compartir el enlace con oyentes.

## Personalización

- Textos, programa y enlace: `index.html`
- Colores, tamaños y diseño: `styles.css`
- Año del pie de página: `script.js`
