> Traducción comunitaria (borrador) — Política P2-002 de NTARI, Difusión Multilingüe Global. Fuente: README.md (original en inglés, instantánea del 2026-12-31). Borrador comunitario asistido por máquina, pendiente de revisión por el mantenedor regional según P2-002 §3.1. Las especificaciones técnicas centrales permanecen en inglés según §2.2.
>
> ¿Encontraste un error en esta traducción? Tu corrección es una contribución
> bienvenida y valorada: haz un fork del repositorio y abre un pull request en
> <https://github.com/NTARI-RAND/fruitful>.

# Fruitful

Fruitful es una única aplicación Next.js. Ejecútala desde la raíz del repositorio. Las
rutas viven en `app/`, incluido el chat en `app/chat/`.

El formulario de listado admite borradores guardados explícitamente y locales del
navegador. Véase [borradores de listados](docs/listing-drafts.md) para el uso, los límites
de privacidad y las verificaciones.

## Ejecución local

Instala las dependencias con `npm ci`. Para usar un backend en particular, crea
`.env.local` en la raíz del repositorio y define en él la URL base de su API.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Usa la base de la API de tu backend, incluido cualquier prefijo de ruta que requiera, sin
barra final. El cliente de API compartido y las solicitudes de listados de la página de
inicio recurren a `http://localhost:5000` cuando la variable no está definida.

Inicia el servidor de desarrollo con `npm run dev`. Para producción, define
`NEXT_PUBLIC_API_URL` antes de ejecutar `npm run build`. La compilación incrusta el valor
en el paquete del navegador, por lo que cambiar la URL del backend requiere una nueva
compilación.

Si `NEXT_PUBLIC_API_KEY` está definida, el cliente de API compartido la envía como el
encabezado `X-API-Key`. Ambos valores `NEXT_PUBLIC_*` son visibles para los usuarios del
navegador. Mantén las claves privilegiadas y los demás secretos en el servidor.

## Pruebas de chat en el navegador

Instala el navegador Chromium de Playwright antes de ejecutar las pruebas de navegación
del chat en una copia de trabajo nueva.

```sh
npm ci
npx playwright install chromium
npm run test:chat
```

## Disponibilidad del mercado

Las solicitudes de listados fallidas muestran un error y una acción de reintento en lugar
de inventario de demostración. Véase
[carga y recuperación del mercado](docs/marketplace-loading.md) para el comportamiento, los
comandos de verificación y el alcance de la integración.
