# Panel de empresa (Angular)

Panel privado de las empresas, hecho con **Angular 22** (MAN-07, #140). El resto de la web sigue en [`frontend/`](../frontend/README.md), en HTML y JavaScript.

**Estado:** solo está la página inicial, con el control de acceso, el nombre de la empresa y el cierre de sesión. La flota, las solicitudes, los contratos y las cancelaciones están pendientes. Mientras tanto se mantiene `frontend/dashboard.html`.

## Verlo en local

Hace falta Node 22.22.3, 24.15 o 26, o una versión posterior de esas ramas.

1. En `panel/`, `npm install` (solo la primera vez) y `npm run dev`. Compila el panel en `frontend/panel/` y lo repite al guardar cambios.
2. En `frontend/`, `npm run api:ejemplo`, o el backend real.
3. En `frontend/`, en otra terminal, `npm run serve`.
4. Abrir `http://localhost:8000/panel`.

No se usa `ng serve`: abre otra dirección (`localhost:4200`) y el backend solo acepta peticiones de `http://localhost:8000`.

## Comandos

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Compila y vuelve a compilar al guardar |
| `npm run build` | Compila la versión final, más pequeña |
| `npm test` | Pasa las pruebas |

## Archivos (en `src/app/`)

| Archivo | Para qué sirve |
|---|---|
| `app.ts` | Componente principal: el hueco donde se pinta cada página |
| `app.routes.ts` | Qué página se ve en cada dirección |
| `sesion/sesion.ts` | Servicio con los datos de la sesión |
| `sesion/solo-empresa.guard.ts` | Guard: solo deja entrar a una empresa |
| `cabecera/`, `inicio/`, `sin-conexion/` | Componentes que se ven en pantalla |

## Qué comparte con `frontend/`

- **Llamadas a la API y sesión:** `@web/` es un atajo a `frontend/js/`, definido en `tsconfig.json`.
- **Estilos, iconos y logotipo:** los de `frontend/css/` y `frontend/assets/`.

El guard evita enseñar páginas que no tocan, pero **no protege los datos**: los permisos los comprueba siempre la API.
