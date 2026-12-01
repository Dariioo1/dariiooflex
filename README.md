# DariioAnime Watch
MVP React + Vite inspirado en la captura. Reproductores oficiales de Kick, Twitch y YouTube; chat oficial integrado de Twitch y enlace externo para Kick. No incluye OAuth propio, backend, notificaciones push, administración remota ni sincronización exacta entre plataformas.

## Local (Node 22.12+)
1. Abre esta carpeta en VS Code.
2. Copia `.env.example` a `.env` y sustituye los canales de ejemplo por los tuyos. Para YouTube introduce el ID del directo.
3. Ejecuta `npm install` y `npm run dev`. Abre la URL que aparece (normalmente http://localhost:5173).
4. `npm run build` genera `dist`.

## Publicación
Sube los archivos a un repositorio GitHub (sin .env). Importa el repositorio en https://vercel.com/new, selecciona Vite, y añade las variables VITE_ de `.env.example` en Settings > Environment Variables. Deploy. Vuelve a desplegar al cambiar las variables.

## Dominio
Compra un dominio disponible, por ejemplo dariioanime.com (disponibilidad no verificada), o usa uno que ya tengas. En Vercel > Project > Settings > Domains añade watch.dariioanime.com. En el proveedor DNS crea exactamente el registro CNAME u otros registros que Vercel indique. Espera la validación y HTTPS. Twitch usa automáticamente location.hostname para parent. Puedes usar el dominio gratuito asignado por Vercel sin comprar nada.

## Límites
El chat de Kick dentro de la web requiere OAuth PKCE, backend seguro, eventos webhook verificados y API de envío; no se simula. El enlace abre Kick. Twitch gestiona su propio login en el iframe; algunos navegadores móviles pueden limitar cookies. Los reproductores dependen de que el canal exista, esté en directo y permita inserción. No se garantiza sincronización entre servicios. Emite solo contenido autorizado. No se han probado los embeds con tus cuentas reales.
