# Respuestas

## Pregunta 1

Con `_redirects`, `/lo-que-sea` carga la web y React Router enseña "Página no encontrada". Sin el archivo, Netlify buscaría un fichero `lo-que-sea` en `dist`, no lo encontraría y devolvería su propia página `404` antes de que React llegue a cargarse. `_redirects` le dice que sirva siempre `index.html` (con un `200`) y que decida la ruta React Router.

## Pregunta 2

El `setTimeout` seguiría vivo aunque el componente `Loading` ya no estuviera en pantalla, y a los 5 segundos llamaría a `setSlow(true)` sobre un componente desmontado: trabajo inútil y un temporizador "fantasma" por cada vez que se pinta. Con `clearTimeout` en la limpieza, el temporizador se cancela al desmontar.

## Pregunta 3

Al recargar, el buscador sigue con `yoga` y el horario filtrado, porque el texto se lee de la URL (`?activity=yoga`). Al ir atrás, el texto va quitando letras (`yog`, `yo`, `y`...), porque cada cambio es una entrada nueva del historial. Con un `useState`, al recargar el texto se perdería (el estado vive en memoria) y "Atrás" saldría de la página en vez de deshacer la búsqueda.

## Pregunta 4

La primera vez salen 4 peticiones (`s`, `sp`, `spi`, `spin`). La segunda vez, 0: RTK Query guarda en caché el resultado de cada argumento (`"s"`, `"sp"`...) y, como ya los tenía, los devuelve sin volver a pedirlos.

## Pregunta 5

Sí, sigo dentro después de recargar. En `localStorage` solo está la clave `token` con el valor `token-fake-2`: ni el correo ni el rol. Ese token no serviría con una API de verdad porque es un texto inventado en el navegador: no está firmado por el servidor, cualquiera podría escribir `token-fake-1` y hacerse pasar por el staff. Una API real da un JWT firmado con su secreto y lo comprueba en cada petición.

## Pregunta 6

Sí, el `curl -X DELETE http://localhost:3001/classes/7` lo borró (`200`) y en `/classes` ya no estaba el Crossfit. `ProtectedRoute` solo esconde pantallas en el navegador; no impide llamar a la API directamente. Quien tiene que proteger las clases es la **API**: comprobar el token y el rol en cada `POST` y `DELETE` (en mi API de NestJS, `AuthGuard` + `StaffGuard`).

## Pregunta 7

Lo hacen los tags de RTK Query. `getClasses` declara `providesTags: ["Class"]` ("estos datos son de tipo Class"). `createClass` declara `invalidatesTags: ["Class"]`: al terminar, marca como viejos todos los datos con ese tag, y RTK Query vuelve a pedir solo `GET /classes` (de la tabla del panel y del horario). Por eso la clase nueva aparece sin recargar ni escribir código extra.

## Pregunta 8

Probé a abrir la web desde un origen que la API no permite (el mismo efecto que quitar `enableCors`). La línea importante de la consola:

`Access to fetch at 'https://api-fitval-victor.onrender.com/api/v1/plans' from origin 'http://localhost:4173' has been blocked by CORS policy: The 'Access-Control-Allow-Origin' header has a value 'http://localhost:5173' that is not equal to the supplied origin.`

Sí: la API recibió la petición y respondió (con `curl` la misma URL da `200`). Quien la bloquea es el **navegador**: lee la cabecera `Access-Control-Allow-Origin` y, si no coincide con el origen de la web, no deja que el JavaScript vea la respuesta. Con Postman (o curl) funciona porque no son un navegador: no aplican la política de mismo origen.

## Pregunta 9

El token lleva en la cabecera `{"alg":"HS256","typ":"JWT"}` y en los datos `{"sub":4,"iat":...,"exp":...}`: solo el id del usuario (`sub`), cuándo se creó y cuándo caduca (una hora después). **No** lleva el rol ni el correo. Por eso hace falta `GET /auth/me`: la web le pregunta a la API quién es ese id y qué rol tiene ahora (si el rol cambia en la base de datos, `/me` lo sabe al momento; un token con el rol dentro seguiría diciendo el antiguo hasta caducar).

## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Todas las páginas en rojo. En Red, `404` en todas: `Cannot GET /api/plans` | Mi API tiene versiones en la URL: todas las rutas son `/api/v1/...` | `VITE_API_URL=https://api-fitval-victor.onrender.com/api/v1` (`.env` y `.env.example`) | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Buscar `yoga` daba las 7 clases (`200`) | Mi API filtra con `?activity=` (`@Query('activity')`), no con `activity:contains` de json-server | `getClasses` en `api.ts` | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Entrar: "Error 404". En Red, `GET /api/v1/users?email=...` → `404` | Mi API no tiene `GET /users`: el login es `POST /auth/login` (devuelve `{ accessToken }`) y quién soy es `GET /auth/me` con `Authorization: Bearer` | `authService.ts` hace el `POST` y `getMe` pide `/auth/me` (`api.ts`). El `401` se traduce a "Correo o contraseña incorrectos." | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Crear cuenta: `404` en `POST /api/v1/users`; con la ruta buena, `400` `property role should not exist` | El registro es `POST /auth/register` y su `RegisterDto` solo acepta `email` y `password`: el rol lo decide la API | `register` en `api.ts`: URL nueva y body sin `role` | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Crear una clase: `400` `property trainerName should not exist` | `CreateClassDto` no tiene `trainerName`: la API saca el nombre del monitor con un JOIN a partir de `trainerId` | Quité `trainerName` de `CreateClassForm.tsx` y del tipo `NewGymClass` | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
| Nada fallaba, pero en Red los `id` son números (`"id": 4`) | json-server usaba textos; mi API devuelve los `SERIAL` de PostgreSQL | `id: number` en `types.ts` y `deleteClass` recibe un `number` | Con IA (Claude): le pasé la petición de Red y el código de la API; explicó la causa antes del cambio y lo comprobé en el navegador |
