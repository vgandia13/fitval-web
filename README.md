# FitVal web

Web del gimnasio **FitVal** hecha con React + TypeScript (Vite): los socios ven los planes y el horario de clases, y el personal crea y borra clases.

Tecnologías: React 19, React Router, Redux Toolkit + RTK Query, React Hook Form + Zod, CSS Modules, Vitest + Testing Library.

## En internet

- **Web (Netlify):** https://fitval-web.netlify.app
- **API (Render):** https://api-fitval-victor.onrender.com/api/v1 ([Swagger](https://api-fitval-victor.onrender.com/docs))

La API está en el plan gratuito de Render: si lleva un rato sin usarse, la primera carga tarda hasta un minuto (la web avisa).

## Cómo arrancarla

```bash
npm install
cp .env.example .env   # VITE_API_URL: mi API de Render
npm run dev            # la web en http://localhost:5173
```

Otros comandos:

```bash
npm run lint      # oxlint
npm run build     # tipos + build de producción
npx vitest run    # tests
```

Si `db.json` se llena de pruebas, cópiale encima `db.initial.json`.

La versión con json-server está en la etiqueta [`v1-json-server`](../../tree/v1-json-server) (`npm run api` + `VITE_API_URL=http://localhost:3001`). Usuarios de prueba de esa versión: `staff@fitval.es` / `staff1234` (staff) y `lucia@gym.com` / `lucia1234` (socia).

## Capturas

### Planes
![Planes](docs/01_planes.png)

### Horario con `yoga`
![Horario con yoga](docs/03_clases_filtro.png)

### Detalle de una clase
![Detalle](docs/04_detalle.png)

### Login
![Login](docs/05_login.png)

### Registro
![Registro](docs/07_registro.png)

### Panel del personal
![Panel](docs/09_panel.png)
