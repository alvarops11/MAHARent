# MAHARent · Sprint 4: Accesibilidad y Visibilidad

## Informe de auditoría de accesibilidad y SEO (comparativa antes y después)

> Mediciones propias del 15/12/2026 sobre tres versiones del repositorio, y del 16/12/2026 sobre el commit 2135c61 (correcciones de la US-4.2). Las cifras se pueden reproducir con el método del apartado 2.
> Lo que queda abierto está en el apartado 11 (pendientes).

---

## 1. Alcance

- **Módulo:** Diseño de Interfaces Web (0615). RA 5, criterios a) a h).
- **Historias de usuario del sprint:**

| US | Título | Responsable | Estado en GitHub (16/12) |
|---|---|---|---|
| US-4.1 (#117) | Semántica y estructura | Álvaro | Cerrada (documentación publicada como comentario) |
| US-4.2 (#118) | Contraste y percepción | Hugo | Cerrada (informe como comentario; correcciones en 2135c61) |
| US-4.3 (#119) | Operabilidad por teclado | Manuel | Cerrada |
| US-4.4 (#120) | SEO estructural | Manuel | Cerrada |
| US-4.5 (#121) | Informe de auditoría WCAG | Adrián | Cerrada (informe publicado como comentario) |

- **Vistas auditadas:** `index`, `marketplace`, `vehiculo`, `contacto`, `login` y `dashboard`.

### 1.1 Roles del equipo (apartado 3 del SOW)

| Rol del SOW | Miembro | Responsabilidad en el sprint 4 |
|---|---|---|
| Scrum Master / Lead Developer (rotativo) | Hugo | Tablero, Pull Requests, bloqueos, validación W3C |
| Especialista en Accesibilidad y SEO técnico | Manuel | WCAG, WAI-ARIA, contraste, metadatos, sitemap.xml y robots.txt |
| Diseñador UI/UX y Usabilidad | Álvaro | Arquitectura de la información, navegación y microinteracciones |
| Especialista en Rendimiento, QA y Despliegue | Adrián | Core Web Vitals, cross-browser y hosting |

---

## 2. Método de medición

Se han medido tres versiones del repositorio `alvarops11/MAHARent`, con las mismas herramientas y la misma configuración:

| Versión | Commit | Fecha | Qué representa |
|---|---|---|---|
| **Fin del sprint 2** | `7a3681c` | 28/10/2026 | Refactorización Sass 7-1 terminada |
| **Fin del sprint 3 («antes»)** | `e5750b0` | 01/12/2026 | Línea base al empezar el sprint 4 |
| **Sprint 4 («después»)** | `13635be` (main) | 15/12/2026 | Estado actual |

**Herramientas utilizadas:**
- Google Lighthouse 13.8.0, en modo escritorio, con Chrome for Testing 158.
- axe-core 4.14.1, con las reglas WCAG 2.0, 2.1 y 2.2 A y AA y las buenas prácticas.
- W3C Nu Html Checker (vnu 26.12.12), para el HTML y para `css/main.css`.
- Script de Playwright para comprobar el *reflow* a 640 px (equivale a un zoom del 200 %) y a 320 px.

**Limitaciones (importante para interpretar las cifras):**
1. El entorno de medición no tenía acceso a `cdn.tailwindcss.com`. Para que las páginas se vieran como en el navegador, se compiló un CSS equivalente con Tailwind 3.4 y la misma configuración (`js/tailwind.config.js`), y se sustituyó la etiqueta del CDN **solo en las copias medidas**. El repositorio no se ha tocado.
2. Las imágenes externas (Google, diariomotor, admagazine) y el visor 3D de `unpkg.com` no cargaron. Por eso **las cifras de rendimiento no se pueden comparar** y no se usan, y el error en consola de «Buenas prácticas» (96) se debe a este entorno.
3. Las herramientas automáticas detectan solo una parte de los problemas de accesibilidad. El teclado, el lector de pantalla y el orden del foco se verificaron a mano (apartado 5).

---

## 3. Resultados: evolución entre sprints

### 3.1 Google Lighthouse (escritorio)

| Vista | Accesibilidad S2 | S3 (antes) | S4 (13635be) | **S4 final (2135c61)** | SEO S2 | S3 (antes) | **S4 (después)** |
|---|---|---|---|---|---|---|---|
| index | 100 | 100 | 100 | **100** | 91 | 91 | **100** |
| marketplace | 97 | 97 | 94 | **100** | 91 | 91 | **100** |
| vehiculo | 100 | 100 | 100 | **100** | 91 | 91 | **100** |
| contacto | 100 | 100 | 100 | **100** | 91 | 91 | **100** |
| login | 100 | 100 | 100 | **100** | 91 | 91 | **69** (*) |
| dashboard | 100 | 100 | 100 | **100** | 91 | 91 | **69** (*) |

(*) La bajada es **intencionada**. `login` y `dashboard` llevan ahora `noindex` porque son vistas privadas que no deben aparecer en buscadores (decisión de la US-4.4). Lighthouse penaliza cualquier página que no sea indexable. Las cuatro vistas públicas pasan de 91 a 100.

**DoD:** Lighthouse ≥ 90 en accesibilidad en todas las vistas principales. ✅ Se cumple: 100 en las 6 vistas tras las correcciones de la US-4.2 (marketplace estaba en 94).

### 3.2 axe DevTools (axe-core 4.14.1)

| Vista | S2 | S3 (antes) | S4 (13635be) | **S4 final (2135c61)** |
|---|---|---|---|---|
| index, vehiculo, contacto, login | 0 | 0 | 0 | **0** |
| marketplace | 7 × `target-size` | 7 × `target-size` | 7 × `target-size` + 1 × `color-contrast` | **0** |
| dashboard | 1 × `label-content-name-mismatch` | 1 | 1 | **0** |

**DoD:** 0 errores críticos en WAVE y axe. ✅ axe: 0 incidencias en las 6 vistas tras 2135c61. WAVE: 0 errores según las capturas de la US-4.5 y de la US-4.2 (no se ha repetido sobre 2135c61; ver apartado 11).

### 3.3 Validación W3C

| Comprobación | S2 | S3 (antes) | **S4 (después)** |
|---|---|---|---|
| HTML: errores (6 vistas) | 0 | 0 | **0** |
| HTML: avisos | 1 | 1 (`aria-disabled` en `<span>`) | **3** (`article` sin encabezado en `dashboard`) |
| CSS `main.css`: errores | 0 | 0 | **0** |

**DoD:** validación W3C sin errores críticos. ✅ Se cumple.

### 3.4 SEO técnico (comprobación del DOM)

| Indicador | S3 (antes) | **S4 (después)** |
|---|---|---|
| `<title>` único | 6/6 | **6/6** |
| `<meta name="description">` | 0/6 | **6/6** |
| `canonical` | 0/6 | **6/6** |
| Open Graph (10 etiquetas) | 0/6 | **6/6** |
| `noindex` en vistas privadas | No | **Sí (login y dashboard)** |
| `<h1>` único y primero | 4/6 (login y dashboard empezaban por `h2`) | **6/6** |
| Enlaces internos con `.html` | 83 | **0** (URLs limpias, `vercel.json`) |
| `robots.txt` y `sitemap.xml` | No existen | **Existen** (4 URL públicas) |
| Enlace para saltar al contenido | 0/6 | **6/6** |

### 3.5 Zoom al 200 % y *reflow*

En las 6 vistas y en las tres versiones no aparece desplazamiento horizontal ni a 640 px (zoom del 200 %) ni a 320 px. ✅ Se cumplen WCAG 1.4.4 y 1.4.10.

---

## 4. Lectura de los resultados (para la presentación)

1. **La base accesible viene del sprint 2.** Las cifras de accesibilidad y el número de etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `aside` y `footer`) son iguales en S2, S3 y S4. La refactorización del sprint 2 (#55, #61 y #63 a #65) ya dejó el HTML semántico. Por eso la US-4.1 se ha centrado en **verificar y documentar** esa estructura en las seis vistas.
2. **La mejora medible del sprint 4 está en SEO y en lo que las herramientas automáticas no ven.** Lo automático: SEO de 91 a 100 en las vistas públicas, metadatos, URLs limpias, sitemap, robots y enlace para saltar al contenido. Lo manual: el teclado (foco, menú `⋮`, `Esc` y formularios) y el contraste del foco, de 2,56:1 a 10,08:1. Las herramientas automáticas no miden el teclado, y por eso se probó a mano.
3. **Dos arreglos han provocado efectos secundarios**, y conviene contarlo como aprendizaje:
   - Al quitar `aria-disabled` del `<span>` de la paginación (INC-05), axe deja de considerarlo un control desactivado. Entonces exige contraste a su texto (`#75777d` sobre blanco = **4,47:1**, por debajo de 4,5:1). Por eso marketplace baja de 97 a 94.
   - Al cambiar los `h2` de las notificaciones por `p` (INC-06), los tres `article` del dashboard se han quedado sin encabezado. Son 3 avisos del W3C, no errores.

---

## 5. Pruebas manuales

Se toman del trabajo de la US-4.3 (#119) y del informe de la US-4.5 (#121):

- **Teclado (TEC-15 a TEC-22):** recorrido completo con `Tab`, `Shift+Tab`, `Enter`, `Espacio` y `Esc`. El foco no queda atrapado en el menú `⋮` y vuelve a su botón al cerrarlo.
- **Lector de pantalla (LEC-01 a LEC-06):** comprobados en el árbol de accesibilidad de Chrome. La prueba con un lector real (NVDA) no se ha hecho (apartado 11). Se comprueban los nombres accesibles, los roles y estados como `aria-expanded` y `aria-current`, y los avisos `aria-live`.
- **Navegadores:** Chrome, Edge y Firefox en Windows 11, con la misma maquetación, foco y semántica. Faltan las capturas en al menos dos navegadores que pide la DoD (apartado 11).

---

## 6. Registro de incidencias

### 6.1 Resueltas en el sprint 4 (del informe de la US-4.5)

| ID | Incidencia | Criterio WCAG | Prioridad | Solución |
|---|---|---|---|---|
| INC-01 | Botón `⋮` sin `aria-expanded` ni `aria-controls` | 4.1.2 (A) | Alta | Atributos añadidos y sincronizados por JS |
| INC-02 | El menú `⋮` rompía el orden de tabulación y perdía el foco | 2.1.2 (A) / 2.4.3 (A) | Alta | Función `closeRowMenu` que devuelve el foco |
| INC-03 | `role="menu"` sin navegación con flechas | WAI-ARIA APG | Media | Botones nativos sin rol ARIA |
| INC-04 | Foco azul sobre fondo oscuro con 2,56:1 | 1.4.11 (AA) | Alta | Contorno ámbar `#ffb95f`, 10,08:1 |
| INC-05 | `aria-disabled` en un `<span>` (aviso del W3C) | Estándar W3C | Baja | Atributo retirado |
| INC-06 | `h2` antes del `h1` en login y dashboard | 1.3.1 (A) / SEO | Media | Cambio a `<p>`, con los estilos por clase |
| INC-07 | Sin metadatos SEO, URLs limpias, robots ni sitemap | SEO (US-4.4) | Media | `vercel.json`, metadatos, robots y sitemap |

### 6.2 Detectadas en la medición del 15/12 y resueltas en la US-4.2 (commit 2135c61, 16/12)

| ID | Incidencia | Vista | Criterio WCAG | Prioridad | Solución aplicada |
|---|---|---|---|---|---|
| INC-08 | Campos de formulario blanco sobre blanco, sin borde | contacto, login, marketplace | 1.4.11 (AA) | **Alta** | Borde de 1 px `$color-outline` (#75777d, 4,48:1) en el mixin `field-control` |
| INC-09 | Texto de ejemplo (`placeholder`) gris al 70 %, ≈ 2,6:1 | contacto, login, marketplace | 1.4.3 (AA) | Media | `$color-on-surface-variant` (#44474c, 9,33:1) |
| INC-10 | «Anterior» desactivado de la paginación con 4,47:1 | marketplace | 1.4.3 (AA) | Baja | `$color-on-surface-variant` (9,33:1); se distingue por no tener sombra |
| INC-11 | Casillas de filtro de 16 × 16 px | marketplace, login, contacto | 2.5.8 (AA, WCAG 2.2) | Media | Filas de 24 px (`min-height: 1.5rem`): cumple por la excepción de espaciado |
| INC-12 | Nombre accesible del botón de perfil distinto del texto visible | dashboard | 2.5.3 (A) | Media | Sin `aria-label`: el nombre es el texto visible |

### 6.3 Abiertas

| ID | Incidencia | Vista | Criterio | Prioridad | Corrección propuesta |
|---|---|---|---|---|---|
| INC-13 | Tres `article` de notificaciones sin encabezado | dashboard | Aviso del W3C | Baja | `aria-label` en cada `article` o un encabezado oculto |
| INC-14 | Imagen enlazada desde un dominio externo (diariomotor.com) | index, vehiculo | Licencias (sprint 3) y rendimiento | Media | Imagen propia o con licencia en `assets/` |
| INC-15 | Textos de 10 px en `$color-outline` (4,48:1): «Cuota reducida» (`.showcase__tag-label`) y la «o» del separador de login (`.divider__label`). axe los deja como «revisar a mano» y Lighthouse no los cuenta | index, login | 1.4.3 (AA) | Media | `$color-on-surface-variant` en `_home.scss` y `_forms.scss` |

---

## 7. US-4.2 Contraste y percepción

**Entregado por Hugo (#118, 15/12):** auditoría con WAVE y Lighthouse de 4 vistas, prueba de zoom al 200 % y revisión de los `alt`.

**Completado el 16/12 (commit 2135c61):**
- INC-08 a INC-12 corregidas (apartado 6.2). Resultado: Lighthouse accesibilidad 100 en las 6 vistas y 0 incidencias de axe.
- **Tabla de contraste de la paleta** (parejas principales en uso, medidas sobre el DOM real de las 6 vistas):

| Uso | Texto | Fondo | Ratio | Mínimo |
|---|---|---|---|---|
| Texto principal | #0B1C30 | #FFFFFF | 17,17:1 | 4,5:1 |
| Texto secundario y de ejemplo | #44474C | #FFFFFF | 9,33:1 | 4,5:1 |
| Enlaces y botón principal | #0051D5 | #FFFFFF | 6,69:1 | 4,5:1 |
| Texto del botón principal | #FFFFFF | #0051D5 | 6,69:1 | 4,5:1 |
| Botón de llamada a la acción | #2A1700 | #FFB95F | 10,12:1 | 4,5:1 |
| Texto sobre azul marino | #FFFFFF | #0E1C2F | 17,13:1 | 4,5:1 |
| Texto atenuado sobre azul marino | #77849C | #0E1C2F | 4,54:1 | 4,5:1 |
| Etiqueta azul (chip) | #003EA8 | #DBE1FF | 7,20:1 | 4,5:1 |
| Etiqueta ámbar (chip) | #653E00 | #FFDDB8 | 7,26:1 | 4,5:1 |
| Precio en ámbar (texto grande) | #B87500 | #FFFFFF | 3,76:1 | 3:1 |
| Borde de los campos (componente) | #75777D | #FFFFFF | 4,48:1 | 3:1 |
| Foco sobre fondo oscuro (componente) | #FFB95F | #0E1C2F | 10,08:1 | 3:1 |

- **Daltonismo (WCAG 1.4.1):** emulación de Chrome (protanopia, deuteranopia, tritanopia y acromatopsia) sobre la tabla del panel. Los estados se leen por su texto («Disponible», «En renting», «Publicado»), no solo por el color.
- Evidencias en `capturas/us-4-2/` y `metricas/pares-contraste.json`.

---

## 8. Comparativa con la competencia

Análisis de la accesibilidad de otras webs del sector (RA 5, criterio b). Se analizaron los tres competidores del benchmarking, solo en su página de inicio.

- **Cuándo:** el 15/12/2026, hacia las 14:36 (hora peninsular).
- **Herramientas:** PageSpeed Insights (Lighthouse de Google, en modo ordenador) y WAVE (WebAIM).

| Web | Lighthouse accesibilidad | Lighthouse SEO | Buenas prácticas | WAVE: errores / errores de contraste | WAVE AIM | Fallos principales |
|---|---|---|---|---|---|---|
| **MAHARent (S4, inicio)** | **100** | **100** | 96 (*) | **0 / 0** (informe de la US-4.5) | **9,8** | — |
| Swipcar (swipcar.com/es) | 93 | 100 | 100 | 4 / 4 | 7,4 | 4 botones vacíos, contraste muy bajo, áreas táctiles pequeñas, 53 textos alternativos redundantes |
| Renting Finders | 89 | 100 | 92 | 9 / 34 | 4,6 | 6 campos de formulario sin etiqueta, 3 enlaces vacíos, 34 fallos de contraste, áreas táctiles pequeñas |
| Bipi (bipicar.com) | 93 | 92 | 92 | 1 / 0 (**) | 9,8 (**) | Diálogos sin nombre accesible, contraste, 1 imagen sin `alt` |

(*) La cifra de MAHARent sale de la medición local del apartado 3, porque la web aún no está desplegada. El 96 en buenas prácticas se debe a las limitaciones de red del entorno de medición.
(**) WAVE mostró la página de Bipi en blanco: es una aplicación que se carga con JavaScript. Su resultado puede no estar completo.

**Conclusión:** en la portada, MAHARent supera en accesibilidad a los tres competidores. Los fallos más repetidos en el sector son tres: contraste insuficiente, controles sin nombre accesible y áreas táctiles pequeñas. Son justo los criterios que trabaja este sprint y que MAHARent ha corregido (INC-08 a INC-12).

Capturas en `capturas/competencia/`.

---

## 9. Cumplimiento de la DoD del sprint 4

| Criterio de la DoD | Estado | Evidencia |
|---|---|---|
| 1. W3C HTML y CSS sin errores críticos | ✅ | Apartado 3.3 |
| 2a. Lighthouse accesibilidad ≥ 90 | ✅ (100 en las 6 vistas) | Apartado 3.1 |
| 2b. 0 errores críticos en WAVE y axe | ✅ axe 0; WAVE 0 (US-4.5 y US-4.2) | Apartado 3.2 |
| 2c. Contraste verificado | ✅ Tabla de la paleta y daltonismo (queda INC-15) | Apartado 7 |
| 3. Teclado y lector de pantalla | ✅ teclado; ⚠️ lector solo con el árbol de accesibilidad | Apartado 5 |
| 4. SEO técnico | ✅ | Apartado 3.4 |
| 5. Informe en `/docs` con antes, después y 2 navegadores | ⚠️ Este documento; faltan las capturas de navegadores | Apartados 3 y 5 |

---

## 10. Archivos de evidencia

- Capturas de WAVE de la US-4.5: `docs/img/01_wave.png` a `05_wave.png`.
- Capturas de la US-4.2 (WAVE, Lighthouse y zoom): comentario de Hugo en la issue #118.
- Informes de Lighthouse (S2, S3, S4 y final), resultados de axe, tabla de parejas de color, capturas antes y después de INC-08 a INC-11 y emulación de daltonismo: carpeta compartida del equipo (`presentacion-diw-sprint4/`, subcarpetas `metricas/` y `capturas/`).

---

## 11. Pendientes (para el sprint 5 o antes de la review)

- [ ] INC-13, INC-14 e INC-15 (apartado 6.3).
- [ ] Prueba con un lector de pantalla real (NVDA) de LEC-01 a LEC-06.
- [ ] Capturas en al menos dos navegadores (DoD 5).
- [ ] Repetir WAVE sobre 2135c61 y guardar la captura.
- [ ] Subir al repositorio las capturas de evidencia (ahora en la carpeta compartida).
