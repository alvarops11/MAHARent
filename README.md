# MAHARent

Repositorio del proyecto MAHARent. La aplicación web se encuentra en [`frontend/`](frontend/README.md); la API, en [`backend/`](backend/); la documentación del proyecto y la memoria se encuentran en [`docs/`](docs/README.md).

## Contenido

- [`frontend/`](frontend/README.md): páginas web, estilos, recursos y comandos del frontend.
- [`panel/`](panel/README.md): panel de empresa y zona del cliente, hechos con Angular. Se compilan dentro de `frontend/`.
- [`backend/`](backend/): API REST con Node.js, Express y MongoDB.
- [`docs/`](docs/README.md): memoria del proyecto y documentación organizada por sprint.

## Arrancar el backend

Hace falta Node 22 o superior y MongoDB en `127.0.0.1:27017`.

```bash
cd backend
npm install
cp .env.example .env
```

Antes de arrancar, pon en `.env` una `JWT_SECRET` propia; el archivo explica cómo crearla. Después:

```bash
npm run dev
```

La API queda en `http://localhost:3000/api/v1/`.
