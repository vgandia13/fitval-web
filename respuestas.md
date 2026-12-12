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
