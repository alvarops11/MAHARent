# Panel de empresa (Angular)

Panel privado de las empresas, hecho con **Angular 22** (MAN-07, #140). El resto de la web sigue en [`frontend/`](../frontend/README.md), en HTML y JavaScript.

**Estado:** están el control de acceso, la página inicial, «Mis vehículos» (con sus filtros, el formulario para crear y editar y el botón para publicar o retirar), «Solicitudes», «Contratos» y «Cancelaciones». Las páginas del cliente están pendientes, y `frontend/dashboard.html` se mantiene hasta que este panel lo sustituya.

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
| `marco/` | Lo común a todas las páginas: cabecera y menú lateral |
| `flota/flota.ts` | Servicio con los vehículos de la empresa |
| `flota/lista-vehiculos.*` | Página «Mis vehículos»: tabla, filtros y publicación |
| `flota/formulario-vehiculo.*` | Ventana para crear o editar un vehículo (formulario reactivo) |
| `solicitudes/` | Página «Solicitudes» y su servicio: aceptar, rechazar y crear el contrato, con confirmación |
| `contratos/` | Página «Contratos» y su servicio: condiciones y días transcurridos |
| `cancelaciones/` | Página «Cancelaciones» y su servicio: aceptar y rechazar, con confirmación |
| `comun/textos-renting.ts` | Textos que comparten las solicitudes y los contratos |
| `aviso/` | Aviso con el resultado de una acción, común a varias páginas |
| `inicio/` | Página inicial: cifras de la flota y lo que espera respuesta |
| `sin-conexion/` | Página que se ve si no responde la API |

**Para añadir una página:** se crea su componente, se pone su línea en `children` de `app.routes.ts` y su enlace en `marco/marco.html`. El guard ya se aplica solo.

## Qué comparte con `frontend/`

- **Llamadas a la API y sesión:** `@web/` es un atajo a `frontend/js/`, definido en `tsconfig.json`.
- **Estilos, iconos y logotipo:** los de `frontend/css/` y `frontend/assets/`.

El guard evita enseñar páginas que no tocan, pero **no protege los datos**: los permisos los comprueba siempre la API.
