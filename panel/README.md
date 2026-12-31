# Zonas privadas (Angular)

Panel de empresa (`/panel`) y zona del cliente (`/mi-cuenta`), hechos con **Angular 22** (MAN-07, #140). El resto de la web sigue en [`frontend/`](../frontend/README.md), en HTML y JavaScript.

**Estado:** están el control de acceso, la página inicial, «Mis vehículos» (con sus filtros, el formulario para crear y editar y el botón para publicar o retirar), «Solicitudes», «Contratos» y «Cancelaciones». Sustituye a `frontend/dashboard.html`, que se ha quitado.
 En la zona del cliente están el resumen, «Mis solicitudes» y «Mis rentings», donde se pide la cancelación anticipada.

**Decidido, sin hacer:**
- **Cancelar una solicitud pendiente:** el cliente puede (T-01 y T-10). Falta la ruta en la T-09.
- **Publicarlo en Vercel:** el panel compilado no va en Git, así que Vercel tiene que compilar esta carpeta y redirigir `/panel` y `/mi-cuenta`. Hasta entonces, no llevarlo a `main`.

**Pendiente de decidir en grupo:**
- **Solicitar un renting:** el botón de la ficha del vehículo es de demostración. El cliente indica la fecha y la duración (T-10). Falta acordar el precio si la duración no es la del anuncio.
- **Ver si la empresa ha aceptado una cancelación** (RF-20): la T-09 no tiene ruta. Al recargar «Mis rentings», no se sabe si ya se ha pedido.

**Probado solo con la API de ejemplo.** Falta la API real.

## Verlo en local

Hace falta Node 22.22.3, 24.15 o 26, o una versión posterior de esas ramas.

1. En `panel/`, `npm install` (solo la primera vez) y `npm run dev`. Compila el panel en `frontend/panel/` y lo repite al guardar cambios.
2. En `frontend/`, `npm run api:ejemplo`, o el backend real.
3. En `frontend/`, en otra terminal, `npm run serve`.
4. Abrir `http://localhost:8000/panel` (empresa) o `http://localhost:8000/mi-cuenta` (cliente). Las cuentas de ejemplo están en `frontend/scripts/api-ejemplo.mjs`.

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
| `sesion/solo-rol.guard.ts` | Guard: cada zona solo deja entrar a su rol |
| `marco/` | Lo común a todas las páginas: cabecera y menú lateral. Los enlaces de cada zona están en `zonas.ts` |
| `flota/flota.ts` | Servicio con los vehículos de la empresa |
| `flota/lista-vehiculos.*` | Página «Mis vehículos»: tabla, filtros y publicación |
| `flota/formulario-vehiculo.*` | Ventana para crear o editar un vehículo (formulario reactivo) |
| `solicitudes/` | Página «Solicitudes» y su servicio: aceptar, rechazar y crear el contrato, con confirmación |
| `contratos/` | Página «Contratos» y su servicio: condiciones y días transcurridos |
| `cancelaciones/` | Página «Cancelaciones» y su servicio: aceptar y rechazar, con confirmación |
| `cuenta/` | Zona del cliente: resumen, «Mis solicitudes», «Mis rentings» y su servicio |
| `comun/textos-renting.ts` | Textos que comparten las solicitudes y los contratos |
| `aviso/` | Aviso con el resultado de una acción, común a varias páginas |
| `inicio/` | Página inicial: cifras de la flota y lo que espera respuesta |
| `sin-conexion/` | Página que se ve si no responde la API |

**Para añadir una página:** se crea su componente, se pone su línea en los `children` de su zona en `app.routes.ts` y su enlace en `marco/zonas.ts`. El guard ya se aplica solo.

## Para conectar la API real

Cada servicio llama a `frontend/js/api/` y dice qué datos espera recibir. Los campos son los de la T-11 (#108). `frontend/scripts/api-ejemplo.mjs` ya responde así y sirve de modelo.

| Módulo de la API | Rutas en `frontend/js/api/` | Datos que espera la web (en `src/app/`) |
|---|---|---|
| Vehículos (ALV-03, #130) | `vehiculos.js` | `flota/flota.ts` |
| Solicitudes y contratos (ALV-04, #131) | `contratos.js` | `solicitudes/solicitudes.ts`, `contratos/contratos.ts` y `cuenta/cuenta.ts` |
| Cancelaciones (ALV-05, #132) | `renting.js` | `cancelaciones/cancelaciones.ts` y `cuenta/cuenta.ts` |

Si una operación choca con el estado actual, como aceptar una solicitud ya cancelada, la API tiene que responder 409: la página enseña el mensaje y vuelve a pedir la lista.

## Qué comparte con `frontend/`

- **Llamadas a la API y sesión:** `@web/` es un atajo a `frontend/js/`, definido en `tsconfig.json`.
- **Estilos, iconos y logotipo:** los de `frontend/css/` y `frontend/assets/`.

El guard evita enseñar páginas que no tocan, pero **no protege los datos**: los permisos los comprueba siempre la API.
