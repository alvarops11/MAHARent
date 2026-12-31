# MAHARent

Frontend de renting de coches con **HTML5 semántico**, **SASS (arquitectura 7-1 simplificada)** y metodología **BEM**. Los estilos y las fuentes se sirven desde el propio proyecto.

## Páginas

| Página | Descripción |
|---|---|
| `index.html` | Inicio: hero, ecosistema y ofertas destacadas con filtro |
| `marketplace.html` | Listado de vehículos de la API, con filtros y vista cuadrícula/lista |
| `vehiculo.html` | Ficha de un vehículo de la API (`vehiculo?id=…`): galería, características, condiciones y visor 3D de ejemplo |
| `mi-perfil.html` | Datos del cliente: verlos y modificarlos |
| `perfil-empresa.html` | Datos de la empresa: verlos y modificarlos |
| `registro.html` | Alta de clientes y empresas con la API |
| `login.html` | Inicio de sesión con la API |
| `contacto.html` | Formulario de contacto |

El **panel de empresa** (`/panel`) y la **zona del cliente** (`/mi-cuenta`) están hechos con Angular en [`panel/`](../panel/README.md). Hay que compilarlos para verlos: sin `frontend/panel/`, los enlaces «Empresas» y «Mi cuenta» y el inicio de sesión de una empresa dan un error 404.

## Estructura

```
frontend/
├── *.html
├── css/            main.css (+ .map) generado por SASS
├── scss/
│   ├── main.scss   único punto de entrada (solo @use)
│   ├── abstracts/  variables, tokens tipográficos, breakpoints, funciones, mixins (_index.scss los reúne)
│   ├── base/       reset (Box Model), tipografía, iconos, utilidades
│   ├── layout/     grid (CSS Grid 4/8/12), header, navigation, sidebar, footer (Flexbox)
│   ├── components/ buttons, cards, badges, forms, tabs-toggles, tables, modals, avatar
│   └── pages/      un parcial por página
├── js/
│   ├── main.js     interacciones comunes
│   ├── sesion.js   entrar, salir y proteger las páginas privadas
│   ├── cabecera.js botones de la cabecera según haya sesión o no
│   ├── formularios.js  envío de formularios y errores de la API
│   ├── api/        llamadas a la API (el único fetch está en cliente.js)
│   ├── paginas/    un módulo por página que pinta los datos de la API
│   └── vendor/     código de otros, sin modificar: visor 3D model-viewer 4.0.0 y su licencia (Apache 2.0)
├── scripts/        build-icons.mjs (sprite de iconos) y api-ejemplo.mjs (API provisional)
├── svgo.config.js  configuración de SVGO (optimización de SVG)
└── assets/
    ├── img/        imágenes locales (brand, home, marketplace, dashboard, vehiculo)
    ├── fonts/      Plus Jakarta Sans y su licencia (SIL OFL 1.1)
    ├── icons/      sprite.svg (generado, no editar a mano)
    └── svg-src/    SVG originales sin optimizar (fuente de verdad de los iconos)
```

## Compilar

```bash
npm run sass         # compila scss/main.scss -> css/main.css (+ mapa)
npm run sass:watch   # recompila al guardar
npm run icons        # optimiza assets/svg-src/icons con SVGO y genera assets/icons/sprite.svg
npm run serve        # servidor local en http://localhost:8000
npm run api:ejemplo  # API provisional con vehículos inventados en http://localhost:3000
```

## Usar la web sin MongoDB

El marketplace, la ficha, el registro, el inicio de sesión y los perfiles llaman a la API. Mientras el backend no tenga esas rutas (ALV-01, #128; ALV-02, #129, y ALV-03, #130), se puede usar una API de ejemplo:

1. En una terminal, `npm run api:ejemplo`. El backend tiene que estar parado, porque usa el mismo puerto.
2. En otra, `npm run serve`.
3. Para ver también el panel de empresa y la zona del cliente, compilarlos antes: en `panel/`, `npm install` y `npm run build`.
4. Abrir `http://localhost:8000/marketplace`.

Para iniciar sesión hay dos cuentas de ejemplo, una de cliente y otra de empresa; sus datos están en `scripts/api-ejemplo.mjs`.

Los vehículos y las cuentas son **inventados** y solo sirven para desarrollar y probar. Las páginas no saben qué API les responde: cuando exista la real, se borran `scripts/api-ejemplo.mjs`, el comando `api:ejemplo` y este apartado, sin tocar nada más.

## Iconos SVG

Los iconos son SVG de **Material Symbols Outlined** (licencia Apache 2.0), descargados del repositorio oficial de Google y reunidos en un **sprite** (`assets/icons/sprite.svg`), en lugar de cargar la fuente de iconos desde Google Fonts.

```html
<svg class="icon icon--md" aria-hidden="true"><use href="assets/icons/sprite.svg#icon-mail"></use></svg>
```

- **Tamaño**: el icono mide `1em`, así que se controla con `font-size` (`icon--xs | sm | md | lg`).
- **Color**: `fill: currentColor`, hereda el `color` del texto.
- **Relleno**: `favorite`, `star` y `verified` tienen versión rellena; se activa con `.icon--filled` o con `--icon-fill: 1` en CSS.
- **Añadir un icono**: guarda su SVG en `assets/svg-src/icons/nombre.svg` (y `nombre-fill.svg` si necesita versión rellena) y ejecuta `npm run icons`. El id será `icon-nombre`.
- `business.svg` es una copia de `domain.svg`: en Material Symbols, `business` es un alias de ese icono.
- **Desde JavaScript**: `setIcon(elemento, 'visibility-off')` en `js/main.js`.
- El sprite se carga como archivo externo, así que las páginas deben abrirse desde un servidor con `npm run serve` (no con Live Server, porque no entiende las URLs sin `.html` y los enlaces internos darían 404). Abriendo el HTML con doble clic (`file://`), el navegador bloquea el sprite y los iconos no se ven.

También funciona **Live Sass** (`glenn2223.live-sass`) con la configuración de `.vscode/settings.json` abriendo la carpeta `frontend` como espacio de trabajo.

## Modelo 3D

La atribución del modelo incluido en `assets/3d/` está documentada en [`assets/3d/README.md`](assets/3d/README.md).

## Convenciones

- **BEM**: `bloque__elemento--modificador`, en minúsculas y con guiones simples (`vehicle-card__price--highlight`). Sin elementos anidados (`a__b__c`).
- **Mobile-First**: estilos base para móvil y ampliación con `@include respond-to('md' | 'lg' | 'xl')`.
- **Tokens**: colores, espaciado, radios y sombras en `abstracts/_variables.scss`; escala tipográfica en `_typography-tokens.scss`. No se usan colores sueltos en los parciales.
- **Layout**: CSS Grid para estructuras bidimensionales y Flexbox para alineaciones lineales.
- **Fuente**: Plus Jakarta Sans está en `assets/fonts/` y se declara en `scss/base/_fonts.scss`. No se pide a Google Fonts.

## Verificación

- `css/main.css` validado con el validador CSS del W3C: 0 errores (solo avisos por prefijos de navegador).
- Las 6 páginas validadas con el validador HTML del W3C (Nu): 0 errores y 0 avisos.
- Sin `style=""`, sin `<style>` ni `<script>` inline, un único `<main>` y un único `<h1>` por página.
- Probado en 375, 768 y 1440 px sin scroll horizontal.
