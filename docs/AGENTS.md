# AGENTS.md · Contexto del proyecto MAHARent

> Documento de contexto para agentes de IA (Claude Code, Cursor, Copilot, asistentes de redacción…).
> Actualizado el **03/12/2026** con: memoria (capítulos 1 y 2), SOW y tareas del Sprint 3, plan de despliegue, historial completo de issues de GitHub (#1–#121) y estado del repositorio en `main` (commit `612144a`, 01/12/2026).
> Si algo de este documento contradice al repositorio o a una issue más reciente, **manda lo más reciente**, y hay que avisar de la contradicción.

**Cómo usar este paquete:**
- `AGENTS.md` (este archivo) es el **resumen**: reglas, estado y decisiones. Léelo entero al empezar.
- `contexto/` guarda **todo el trabajo entregado** palabra por palabra:
  - las 121 issues, una por archivo, con su descripción y todas las entregas;
  - los capítulos 1 y 2 de la memoria;
  - los PDF del equipo pasados a texto;
  - los documentos del Sprint 3.
  - **`contexto/INDICE.md`** lista cada archivo.
- **Regla:** para redactar o continuar una tarea, abre antes su archivo en `contexto/issues/` y los de las tareas de las que depende. No reescribas de memoria lo que ya está entregado: cítalo, amplíalo o corrígelo.

| Para… | Abre |
|---|---|
| Cualquier apartado de la memoria | `contexto/memoria/` |
| Perfiles, roles y permisos | `contexto/issues/sprint-4/091-*.md` |
| Requisitos funcionales | `contexto/issues/sprint-4/092-*.md` |
| Funcionalidades originales | `contexto/issues/sprint-1/006-*.md` |
| Pantallas | `contexto/issues/sprint-1/016-*.md` y wireframes en `013-*` |
| Benchmarking y público objetivo | `sprint-1/002-*`, `sprint-1/012-*` y `documentos-equipo/` |
| Identidad visual | `sprint-1/003-*` y `sprint-3/073-*` |
| Presupuesto y viabilidad económica (vigente) | `sprint-2/046-*` |
| Licencias | `sprint-2/047-*`, `sprint-3/068-*` y `sprint-3/083-*` |
| Riesgos | `sprint-2/048-*` |
| RGPD | `sprint-2/050-*` |
| Criterios WCAG 2.2 por pantalla | `sprint-2/051-*` |
| Métricas ISO/IEC 25010 (CAL-01 a CAL-15) | `sprint-2/052-*` |
| Stack técnico | `sprint-2/044-*` |
| Refactorización SASS/BEM | `sprint-2/056-*` y `sprint-2/060-*` a `066-*` |
| Multimedia (imágenes, SVG, vídeo, animaciones) | `sprint-3/069-*` a `072-*` y `sprint-3/081-*` a `087-*` |
| Auditoría | `sprint-3/080-*` |
| Plan de despliegue | `sprint-3/077-*` |
| Accesibilidad y SEO del Sprint 4 | `sprint-4/116-*` a `121-*` |

---

## 0. Reglas para el agente (leer primero)

1. **Idioma:** español de España, en todos los documentos, comentarios de código, commits y respuestas.
2. **No inventes:** cifras, fuentes, resultados de pruebas, nombres ni funcionalidades. Si un dato no está aquí ni en el repo, dilo y pregúntalo o márcalo como `[pendiente]`.
3. **Distingue siempre** entre lo **implementado** (existe en el repo y se puede demostrar), lo **diseñado o documentado** (existe en issues o en la memoria) y lo **planificado**. No presentes como hecho lo que solo está diseñado (ver §11).
4. **Fuentes de verdad, por prioridad:**
   1. el código en `main`;
   2. las issues cerradas del sprint en curso (Sprint 4: #91 y #92);
   3. la memoria (capítulo 2 > capítulo 1);
   4. los documentos de sprints anteriores;
   5. las issues antiguas de septiembre y octubre (algunas, como el presupuesto de la #36, están **superadas**; ver §14).
5. **Identificadores:** respeta las nomenclaturas existentes y continúa la numeración sin reutilizar números: `RF-XX`, `RNF-XX`, `RN-XX`, `HU-XX` (y `HU-0X.Y` por rol), `ROL-0X`, `PA-XX` (pruebas de acceso), `T-XX` (tareas del Sprint 4), `US-4.X`, `T-3.X`, `N-XX`, riesgos `RT/RP/RO/RE/RL-XX` y `R-0X`.
6. **Redacción de la memoria:** registro académico y claro; citas en **formato IEEE** con número entre corchetes `[n]`; tablas y figuras numeradas por capítulo («Tabla 2.3», «Figura 2.1») con título encima; frases cortas; sin emojis. Cada apartado empieza diciendo qué se hace y por qué.
7. **Código:** sigue las convenciones de §9 (HTML5 semántico, SASS 7-1, BEM, mobile-first, tokens, sin estilos en línea). Antes de dar algo por bueno: `npm run sass` sin errores, validación W3C con 0 errores y sin scroll horizontal a 375, 768 y 1440 px.
8. **Git:** no hagas commit directo a `main` si el equipo ya trabaja con `develop` (está previsto desde el Sprint 4; hoy solo existe `main`). Commits con prefijo: `feat:`, `fix:`, `docs:`, `refactor:`, `perf:`, `test:`, `chore:`. Nunca subas secretos: `.env` va en `.gitignore`.
9. **Accesibilidad no negociable:** WCAG 2.2 AA. El ámbar nunca va como texto sobre fondo claro (ver §8).
10. **Ante una incoherencia** (§14), no la resuelvas por tu cuenta en silencio: señálala y propón una opción.

---

## 1. Qué es MAHARent

**MAHARent** es una plataforma web híbrida para el renting de vehículos:
- un **panel SaaS B2B** (*Vendor Dashboard*) para que pymes y concesionarios gestionen su flota;
- un **Marketplace B2C** público donde los clientes encuentran vehículos por días, meses o años y solicitan el renting.

**Diferenciadores (por prioridad):**
1. SaaS para pymes.
2. Tarificación flexible con descuentos por tramos de duración.
3. Indicador de días hasta la liberación del vehículo.
4. Búsqueda semántica en lenguaje natural y asistente virtual con IA.
5. Visor 3D en 360° generado con IA a partir de fotos (Rembg + TripoSR).

**Flujo principal:** la empresa registra el vehículo → añade datos, fotos, precio y condiciones → lo publica → el cliente lo encuentra → consulta la ficha y el 3D → solicita el renting → la empresa acepta → se crea el contrato → renting activo, con seguimiento de los días.

**Exclusiones del MVP:** pasarela de pago real (los estados se simulan o se delegan en el banco), telemetría IoT/GPS y *scoring* crediticio automático.

### 1.1. Problema que resuelve (cap. 1 y benchmarking, #2, #7 y #41)
- **Cambio de modelo:** el sector pasa de la propiedad (*ownership*) al pago por uso (*usership*). El renting en España supera el millón de unidades, impulsado por particulares, autónomos y pymes.
- **Situación de las pymes:** muchas pymes y concesionarios pequeños gestionan su flota con hojas de cálculo, llamadas y correos. Eso provoca errores de fechas, solapamientos y coches parados (gastos fijos sin ingresos), y no tienen canal digital propio.

| Categoría de competidor | Ejemplos | Carencia |
|---|---|---|
| Agregadores de renting tradicional | Swipcar, Renting Finders | Contratos de 24–60 meses, sin disponibilidad real, contratación manual y sin pago en línea |
| Suscripción / micro-renting | Bipi, Revel | Flotas cerradas que excluyen a las pymes; permanencias de 12–36 meses |
| Comparadores *rent-a-car* | Rentalcars, Pepecar | Solo 1–15 días, caros para periodos largos, modelos «o similar» |

**Doble brecha:** al cliente le falta flexibilidad temporal y a las pymes les faltan herramientas propias para digitalizar su oferta. Según la matriz comparativa del cap. 2 (Tabla 2.3), MAHARent sería el único con marketplace B2B2C abierto a pymes, duración de días a años, indicador de liberación, 3D con IA, *chatbot* con búsqueda NLP y PWA.

### 1.2. Objetivos (cap. 1)
- **General:** una plataforma web integral, *mobile-first* y con API REST, que automatice la gestión de las empresas y simplifique la contratación.
- **Específicos:**
  1. Modelo de datos.
  2. API REST modular con RBAC.
  3. Panel SaaS B2B.
  4. Marketplace B2C *mobile-first*.
  5. Indicador de liberación.
  6. Buscador NLP y asistente.
  7. Visor 3D en 360°.
  8. Calidad ISO/IEC 25010 y RGPD de forma transversal.

**Alcance del MVP** (ámbito nacional, España):
- Autenticación y roles.
- Panel de empresa: catálogo, características, tarifas por tramos y disponibilidad.
- Marketplace: catálogo *mobile-first*, NLP, asistente y 3D.
- Tramitación y seguimiento de solicitudes.

### 1.3. Necesidades de alto nivel (cap. 2, Tabla 2.2)

| ID | Necesidad |
|---|---|
| N-01 | Catálogo unificado (días, suscripción y renting) |
| N-02 | Tarificación con descuentos por tramos |
| N-03 | Indicador de días hasta la liberación |
| N-04 | Búsqueda semántica y asistente conversacional |
| N-05 | Visor 3D generado a partir de imágenes |
| N-06 | Contratación en línea con pago delegado en bancos |
| N-07 | Panel SaaS: publicaciones, calendario y solicitudes |
| N-08 | Panel de administración con RBAC |
| N-09 | Diseño *responsive* y *mobile-first* |
| N-10 | RGPD/LOPDGDD y accesibilidad |
| N-11 | Disponibilidad ≥ 99,5 %; LCP < 2,5 s en móvil 4G; API < 500 ms (p95); visor 3D < 4 s |

**Situación actual y propuesta (diagramas UML de actividad, Figuras 2.1 y 2.2):**
- **Ahora (As-Is):** mercado fragmentado por plazo, formularios largos, estudio de solvencia y presupuesto manuales, y dependencia de agregadores cerrados.
- **Propuesta (To-Be):** marketplace único con precios por tramos, indicador de liberación, 3D, búsqueda semántica, asistente, contratación en línea y panel SaaS.

### 1.4. Partes interesadas (cap. 2, Mendelow)

| Actor | Poder / interés | Estrategia |
|---|---|---|
| Equipo Scrum | Alto / alto | Gestionar de cerca |
| Administradores | Medio / alto | Gestionar de cerca |
| Empresas de renting (B2B) | Alto / alto | Gestionar de cerca (entrevistas y piloto) |
| Clientes (B2C) | Medio / alto | Mantener informados (encuestas y usabilidad) |
| Entidades bancarias | Alto / bajo | Mantener satisfechas |
| Reguladores (AEPD, W3C, ISO) | Alto / bajo | Mantener satisfechos |

### 1.5. Modelo de negocio
- **Plan Básico:** gratuito, hasta 3 vehículos.
- **Plan Pro:** 39 €/mes + 5 % de comisión por reserva.
- **Seis ejes diferenciadores:** público sin restricciones de plazo, transparencia de ocupación, 3D con IA, búsqueda semántica y asistente, precios por tramos y SaaS para pymes.

---

## 2. Equipo y contexto académico

| Persona | GitHub | Rol en el Sprint 3 | Áreas habituales |
|---|---|---|---|
| Adrián López Atalaya | `adrianlopez25-cmyk` | Scrum Master · Lead Dev | Gestión, presupuesto, licencias, seguridad (Sprint 4: T-14 a T-20, US-4.x) |
| Hugo del Río Barranco | `hugodelriob` | Multimedia | Identidad visual, requisitos y datos (Sprint 4: T-02 a T-06, T-10 a T-13) |
| Manuel Parrilla Lahoz | `MparrillaL` | UI/UX y accesibilidad | Memoria, arquitectura SASS, logo e iconos SVG |
| Álvaro Pérez Salvador | `alvarops11` | Interactividad | Propietario del repo, funcionalidades, prototipo, arquitectura (Sprint 4: T-07 a T-09) |

- **Profesores:** Willman Acosta Lugo (Product Owner en el Sprint 3; el profesor tutor) y Manuel Granados López.
- **Centro:** Campus Cámara Comercio Sevilla · CFGS DAW · curso 2026-2027.
- **Módulos:** 0492 Proyecto Intermodular (planificación; RA1 y RA2 en el Sprint 4) y 0615 Diseño de Interfaces Web (DIW; RA3 en el Sprint 3). Marco normativo: RD 405/2023.
- **Clases:** martes de 12:00 a 12:55 y viernes de 13:00 a 14:55, más trabajo autónomo.
- **Entrega final de la memoria:** febrero de 2027.
- **Herramientas del equipo:** GitHub Projects (tablero), Google Chat, Canva (presentaciones de los sprints 1 y 2), Google Stitch (prototipo), Figma (manual de diseño) y VS Code.

---

## 3. Calendario real de sprints

| Sprint | Fechas | Contenido | Estado |
|---|---|---|---|
| 1 | 17/09 – 06/10/2026 | Benchmarking, identidad visual, funcionalidades, público objetivo, wireframes, prototipo en Google Stitch, presupuesto, cronograma, capítulo 1 de la memoria. Review el 06/10 | Cerrado |
| 2 | ~08/10 – 03/11/2026 | Capítulo 2 de la memoria (contexto y viabilidad) + refactorización del prototipo a HTML5 semántico + SASS/BEM (DIW, fases 1–6) | Cerrado |
| 3 | 13/11 – 27/11/2026 | Producción multimedia e integración web (T-3.1 a T-3.9) + planificación y gestión (SOW) + plan de despliegue. Defensa el 27/11 | Cerrado (épica #67/#78 cerrada el 01/12) |
| 4 | desde el 01/12/2026 | **Análisis de requisitos y diseño de la solución** (épica #89) + **Accesibilidad y visibilidad / SEO** (épica #116) | **En curso** |

El plan inicial de la issue #26 (6 sprints hasta el 09/02/2027, con JS y Web Animations en el Sprint 4, WCAG en el 5 y UX en el 6) **no coincide** con lo ejecutado. Usa esta tabla.

### 3.1. Backlog completado por sprint

**Sprint 1 · análisis y diseño (cap. 1 de la memoria)**

| Issue | Tarea | Quién |
|---|---|---|
| #2, #7 | Benchmarking y comparativa | Adrián |
| #3 | Identidad visual: paleta y logo | Hugo, Adrián |
| #4, #8, #9, #31 | Preparación de la memoria, contexto, problema y referencias | Manuel, Álvaro |
| #6 | Definición de funcionalidades | Álvaro |
| #12 | Público objetivo (B2B, B2C y B2B2C) | Adrián |
| #13, #14, #37 | Wireframes (login, landing, marketplace…), mockup y prototipo en Google Stitch, pantallas de usuario | Álvaro, Hugo |
| #16 | Estudio de las 20 pantallas | Álvaro |
| #15 | Presentación del Sprint 1 (Canva) | Álvaro y el equipo |
| #17, #22, #26, #27 | Cronograma, fases y Gantt | Manuel |
| #21, #23–#25, #36 | Presupuesto, recursos humanos, licencias y otros gastos; correcciones del tutor (costes primarios y ganancia por integrante) | Adrián |
| #32–#35 | Formato de la memoria, IEEE, interlineado y correcciones de la Sprint Review del 06/10 | — |

**Sprint 2 · viabilidad (cap. 2) + refactorización DIW**

| Issue | Tarea | Quién |
|---|---|---|
| #38–#42 | Sector y *target*, necesidad y propuesta de valor, tabla de competencia y redacción de 2.1–2.3 | Hugo, Manuel |
| #43–#45 | *Stakeholders*, viabilidad técnica y stack, y redacción de 2.4–2.5 | Manuel |
| #46–#49 | Presupuesto del MVP, licencias y propiedad intelectual, matriz de riesgos, y redacción de 2.6–2.8 | Adrián |
| #50–#53 | RGPD (*Privacy by Design*), WCAG 2.2, métricas ISO/IEC 25010 y redacción de 2.7.x | Álvaro |
| #56 | Plan de refactorización del prototipo de Stitch (6 fases, 5 + 1 páginas) | Manuel |
| #60 | Fase 1: estructura de carpetas y SASS | Manuel |
| #61 | Fase 2: HTML5 semántico, BEM y `contacto.html` | Álvaro |
| #63–#65 | Fases 3–5: tokens y reseteo, Grid/Flexbox responsive, componentes y mixins | Adrián |
| #66 | Fase 6: compilación y W3C | — |
| #74 | Coevaluación | Álvaro |

**Sprint 3 · multimedia + planificación (cap. 3)**

| Issue | Tarea | Quién |
|---|---|---|
| #68 / T-3.1 #83 | Auditoría legal y `LICENSES.md` (códigos PRO/SW/FNT/STD/MOD/CLI/DEM/SRV y SPDX) | Adrián, Manuel |
| #69 / T-3.2 #85 | Imágenes ráster: sharp → WebP en 3 variantes | Adrián |
| #70 / T-3.2 | Logo vectorizado (de 65 a 33 KB) y sprite de 96 iconos (36 KB, −13 %) | Manuel |
| #71 / T-3.3 #87 | Vídeo y audio: formatos, bitrate y flujo FFmpeg; vídeo decorativo en el login | Álvaro |
| #72 / T-3.4 #86 | Animaciones en JS (mouseover, `classList`) y criterios CSS/SVG/Lottie/sprites | Álvaro |
| #73 | Cotejo con el manual de diseño: 47/47 colores, 13/13 estilos y 11/11 espaciados; desviaciones D1–D5 | Manuel |
| T-3.5 #84 | Maquetación adaptativa y carga diferida (CLS 0) | Adrián |
| T-3.6 #82 | Entrega de medios, `Cache-Control` y ETag | Álvaro |
| T-3.7 #81 | Accesibilidad multimedia (36 `alt`, sin WebVTT justificado) | Manuel |
| T-3.8 #80 | Auditoría Lighthouse, W3C y navegadores | Álvaro |
| T-3.9 #79 | Review y retrospectiva | Adrián |
| #76 | Registro de impedimentos (logo, vídeo con derechos, fotos de clientes) | Adrián |
| #77 | Plan de despliegue | Adrián y el equipo |
| #75, #88 | Coevaluaciones | Álvaro, Adrián |

**Abiertas o obsoletas:** #1, #5, #10, #11, #19, #28 (Desarrollo de la interfaz), #29 (Desarrollo del proyecto intermodular), #30 (Despliegue web) y #54. Las tres últimas pueden reutilizarse como épicas futuras.

### 3.2. Planificación y gestión del Sprint 3 (cap. 3, SOW DAW_PISOW_Sprint03_G4)
- **Duración:** 13/11 – 27/11/2026, 10 días hábiles y 30 h estimadas. La versión objetivo v0.3.0 no llegó a etiquetarse.
- **Ceremonias:** Planning (viernes de la semana 1), Daily de 10 min, Review con Core Web Vitals reales y Retrospectiva.
- **Roles:**
  - PO: Willman Acosta Lugo.
  - SM y Lead Dev: Adrián.
  - Multimedia y licencias: Hugo.
  - UI/UX y accesibilidad: Manuel.
  - Interactividad y carga diferida: Álvaro.
- **RACI (Anexo I):** un único A y al menos un R por fila.
- **DoD:** licencia verificada · formatos modernos · pesos dentro del presupuesto · `alt`/subtítulos/teclado · validado y revisado en un PR a `develop`.
- **Hitos:**
  - 3.1: licencias e imágenes.
  - 3.2: audio, vídeo y animaciones.
  - 3.3: WCAG, rendimiento ≥ 90 y W3C.
  - 3.4: demo, v0.3.0 y cierre del SOW (27/11).
- **Seguimiento:** GitHub Projects con 6 columnas y WIP 1; etiquetas `media-bug`, `a11y`, `performance` y `blocked`.
- **Riesgos del sprint:**
  - R-01: medios pesados (16, alto).
  - R-02: recursos sin licencia (10).
  - R-03: códecs no compatibles (9).
  - R-04: CLS (12).
  - R-05: repositorio con binarios pesados (12).
- **Retrospectiva:**
  - Funcionó: el reparto por áreas y el control de pesos.
  - A mejorar: la dependencia entre exportación y maquetación, y el CLS que se arregló a última hora.
  - Acciones: entregas desde el día 2, W3C y Lighthouse antes de cada PR, ramas y etiqueta.

---

## 4. Glosario canónico

| Término | Significado en MAHARent |
|---|---|
| Marketplace | Catálogo público de vehículos publicados por las empresas |
| Panel de empresa / *Vendor Dashboard* | Zona privada SaaS de cada empresa |
| Empresa | Empresa de renting (pyme, concesionario o gestor de flotas) registrada y aprobada |
| Cliente | Persona física o autónomo registrado que solicita rentings |
| Invitado / Visitante | Usuario sin sesión (ROL-01) |
| Vehículo | Unidad de la flota de una empresa; puede estar publicado o no |
| Publicación | Vehículo visible en el Marketplace |
| Solicitud (de renting) | Petición del cliente sobre un vehículo; la gestiona la empresa |
| Contrato (de renting) | Se crea a partir de una solicitud aceptada; inmutable una vez firmado |
| Renting activo | Contrato en curso; se calculan los días transcurridos |
| Liberación | Momento en que un vehículo vuelve a estar disponible; el indicador muestra los días que faltan |
| Cancelación anticipada | Solicitud del cliente para terminar un contrato activo; la revisa la empresa |
| Trabajo 3D / cola 3D | Proceso automático de fotos → modelo 3D (Rembg + TripoSR); estados `no_aplica`, `pendiente`, `procesando`, `listo` y `error` |
| DoD | Definición de Hecho |
| SOW | *Statement of Work* del profesor para cada sprint |

---

## 5. Producto: funcionalidades y pantallas

### 5.1. Catálogo completo de funcionalidades

**Fuentes:** la issue #6 («Definición de funcionalidades», Álvaro, septiembre) es la base. La amplían el cap. 1 (precios por tramos, indicador de liberación), la T-01 (#91: favoritos, comparador, mensajes, valoraciones, CSV, invitaciones, suscripciones y RGPD) y la T-02 (#92: catálogo RF).

**Columnas:**
- **RF:** el requisito del catálogo de la T-02 que la cubre; «—» si todavía no tiene requisito.
- **Maqueta:** si ya hay pantalla estática en el repo.
- **Backend:** no hay nada implementado todavía en ninguna fila.

#### A. Autenticación y cuentas

| Funcionalidad | Detalle | RF | Maqueta |
|---|---|---|---|
| Registro de cliente | Datos personales y credenciales | RF-01 | — |
| Registro de empresa | Nombre comercial, logo, CIF y datos básicos; queda pendiente de aprobación por el administrador de la plataforma | RF-01 | — |
| Inicio y cierre de sesión | JWT; acceso según el rol | RF-02, RF-03 | `login.html` |
| Recuperar contraseña | Pantalla prevista en la #16 | — | — |
| Perfil (consultar y editar) | Datos personales o de la empresa, incluido el logo | RF-22, RF-23 | — |
| Configuración del cliente | Contraseña, notificaciones y preferencias (#16) | — | — |
| Derechos RGPD | Exportar y borrar los datos del cliente (T-01) | — | — |

#### B. Panel de empresa (SaaS)

| Funcionalidad | Detalle | RF | Maqueta |
|---|---|---|---|
| Dashboard | KPIs: vehículos, publicados, en renting y solicitudes | — | `dashboard.html` |
| Alta y edición de vehículos | Datos, descripción, fotos, precio mensual, disponibilidad y duración del renting | RF-09 | `dashboard.html` (tabla de flota) |
| Consulta de la flota | Listado con estado de cada vehículo | RF-12 | `dashboard.html` |
| Disponibilidad | Libre u ocupado; aceptar una solicitud bloquea las fechas | RF-13 | — |
| Precios por tramos | Descuento automático según la duración (eje 2 del cap. 1) | — | — |
| Publicar y retirar | Publicaciones activas y borradores | RF-10, RF-11 | `dashboard.html` (publicaciones) |
| Importación CSV/Excel | Con informe de errores (T-01) | — | — |
| Archivar un vehículo | No se borra si tiene un contrato activo (T-01) | — | — |
| Solicitudes recibidas | Aceptar o rechazar; datos del cliente visibles solo mientras la solicitud está activa | RF-15 | `dashboard.html` (solicitudes) |
| Contratos | Se crean desde una solicitud aceptada; estados borrador, enviado, firmado y finalizado; PDF; inmutables una vez firmados | RF-16, RF-17 | — |
| Rentings activos | Cliente, fecha de inicio, días transcurridos y estado | RF-18, RF-19 | — |
| Cancelación anticipada | La empresa acepta o rechaza la solicitud del cliente | RF-21 | — |
| Trabajadores | Invitar (caduca a las 72 h), asignar gestor de flota o comercial y desactivar | — | — |
| Registro de actividad | Auditoría de la empresa | — | — |
| Perfil público de la empresa | Logo, nombre, información y vehículos publicados (#16) | — | — |
| Suscripción | Plan, estado y facturación (Básico o Pro) | — | — |
| Solicitar la baja de la empresa | T-01 | — | — |

#### C. Marketplace (cliente y visitante)

| Funcionalidad | Detalle | RF | Maqueta |
|---|---|---|---|
| Catálogo | Solo vehículos publicados y disponibles: foto, precio mensual y empresa | RF-06 | `marketplace.html`, `index.html` (destacados) |
| Filtros y ordenación | Precio, disponibilidad, duración…; vista en cuadrícula o lista | RF-07 | `marketplace.html` |
| Ficha del vehículo | Galería, información, descripción, precio, disponibilidad, duración y condiciones | RF-08 | `vehiculo.html` |
| Indicador de liberación | Días que faltan para que un vehículo ocupado vuelva a estar libre (eje 3) | — | — |
| Solicitar renting | Solo un cliente con sesión; se asocia a cliente, vehículo y empresa | RF-14 | `vehiculo.html` (botón) |
| Mis solicitudes y mis rentings | Estado y duración; se puede cancelar mientras la solicitud no esté aceptada | RF-17, RF-19 | — |
| Cancelación anticipada | Solo con contrato activo | RF-20 | — |
| Favoritos | Vehículos guardados | — | `marketplace.html` (estado `.is-favorite`) |
| Comparador | T-01 | — | — |
| Mensajes con la empresa | T-01 | — | — |
| Valorar a la empresa | T-01 | — | — |
| Contacto | Formulario general | — | `contacto.html` |
| Pago | Delegado en el banco: estados *Solicitado*, *Pendiente de aprobación bancaria*, *Confirmado* y *Rechazado* (simulados en el MVP) | — | — |

#### D. Inteligencia artificial y 3D

| Funcionalidad | Detalle | RF | Maqueta |
|---|---|---|---|
| Buscador inteligente | Palabras clave y lenguaje natural sobre las descripciones («SUV económico», «coche familiar», «coche pequeño para ciudad», «vehículo automático») | — | — |
| Asistente virtual | Chat que responde sobre los vehículos, ayuda a definir la necesidad y recomienda; conversaciones guardadas 30 días y aviso de IA (art. 50) | — | — |
| Generación 3D | Fotos de la empresa → la empresa solicita el modelo → trabajo `pendiente` en la cola → Rembg + TripoSR → modelo asociado al vehículo; el administrador de la plataforma reintenta los fallidos | — | — |
| Visor 3D | `<model-viewer>` en la ficha, girando 360° (objetivo < 4 s, ≤ 5 MB) | — | `vehiculo.html` (con `car.glb` de demostración) |

#### E. Administración de la plataforma (ROL-06)

| Funcionalidad | Detalle | RF | Maqueta |
|---|---|---|---|
| Aprobar o rechazar altas de empresa | Con registro de auditoría | — | — |
| Suspender empresas y usuarios | Un usuario suspendido no puede escribir (403) | — | — |
| Retirar anuncios | Moderación; no edita vehículos, precios ni contratos | — | — |
| Listar empresas, usuarios y vehículos | Lectura de solicitudes y datos de clientes solo con motivo y auditoría | — | — |
| Catálogos y parámetros | Por ejemplo, la caducidad de las invitaciones | — | — |
| Crear administradores | Nunca dejar la plataforma sin ninguno (409); MFA obligatorio | — | — |
| Auditoría y métricas globales | | — | — |
| Gestionar suscripciones de empresas | | — | — |

**Lectura rápida:**
- La T-02 cubre bien el núcleo: cuentas, marketplace, flota, solicitudes, contratos, seguimiento y cancelación.
- Quedan **sin RF** la IA, el 3D, los precios por tramos, el indicador de liberación, la administración de la plataforma y los extras de la T-01. Son justo los diferenciadores del proyecto.
- La T-18 (MoSCoW) debe decidir cuáles entran en el MVP.

### 5.2. Pantallas previstas (issue #16)
- **Públicas:** landing, login (con recuperación), registro (cliente o empresa), marketplace, resultados y ficha del vehículo.
- **Empresa:** dashboard, mis vehículos, crear/editar vehículo, publicaciones (activas y borradores), solicitudes, rentings activos, perfil público, configuración (incluidos los usuarios de la empresa) y suscripción.
- **Cliente:** perfil, mis solicitudes, mis rentings, favoritos y configuración.

**Maquetadas hoy en el repo (estático):** `index`, `marketplace`, `vehiculo`, `dashboard`, `login` y `contacto`.

---

## 6. Perfiles, roles y permisos (T-01, #91, cerrada el 03/12)

El enunciado pide 4 perfiles; MAHARent los desarrolla en **7 roles**:

| Código | Rol | Ámbito | Alta |
|---|---|---|---|
| ROL-01 | Invitado | Solo contenido público | Sin cuenta |
| ROL-02 | Cliente | Sus propios datos | Autoservicio |
| ROL-03 | Administrador de empresa | Toda su empresa | Al aprobarse el alta de la empresa |
| ROL-04 | Gestor de flota | Flota de su empresa | Invitación (caduca a las 72 h) |
| ROL-05 | Comercial | Solicitudes y contratos de su empresa | Invitación |
| ROL-06 | Administrador de la plataforma | Toda la plataforma (modera, no edita) | Lo crea otro administrador; MFA obligatorio |
| ROL-07 | Administrador del servidor | Infraestructura (Vercel, Render, Atlas, secretos) | Fuera de la aplicación |

**Reglas transversales:**
- Se deniega por defecto y se aplica el mínimo privilegio.
- Separación de funciones: flota ≠ contratos y moderar ≠ editar.
- Aislamiento entre empresas: todo recurso lleva `empresaId` y se filtra siempre por él.
- El rol y la empresa salen siempre del JWT firmado (`sub`, `rol`, `empresaId`), nunca del cuerpo de la petición.
- Auditoría de las acciones sensibles (autor, fecha, recurso y motivo).
- Un usuario tiene un solo rol y pertenece a una sola empresa.

**Reglas por rol:**
- **Admin de plataforma:** modera, aprueba o rechaza altas, suspende y retira anuncios, pero no edita vehículos, precios ni contratos, y no puede suplantar a nadie.
- **Gestor de flota:** no ve datos de clientes, solicitudes ni contratos (minimización RGPD). Un vehículo con contrato activo no se borra, solo se archiva.
- **Comercial:** gestiona solicitudes y contratos y ve la flota en solo lectura. Un contrato firmado es inmutable; se corrige con un contrato rectificativo. Aceptar una solicitud bloquea las fechas del vehículo.
- **Admin de empresa:** no puede quitar al último administrador de la empresa (409) ni asignar roles de plataforma (403).
- **Cliente:** solo ve recursos con su `clienteId`; puede cancelar una solicitud mientras no esté aceptada (después, 409). Tiene favoritos, comparador, mensajes con empresas, valoraciones y exportación o borrado RGPD.

**Códigos HTTP:** 401 sin identificar o token caducado · 403 sin permiso, otra empresa o usuario suspendido · 409 conflicto de estado (contrato firmado, último administrador, solicitud ya aceptada) · un campo protegido enviado en el cuerpo (`rol`, `empresaId`, `estado`) se **ignora**.

**Pruebas de acceso:** de PA-01 a PA-15 (por ejemplo, PA-07: el gestor de la empresa A edita un vehículo de la empresa B → 403; PA-13: un cliente envía `rol:"admin"` → 200 con el rol sin cambios).

**Seguridad:** bcrypt para las contraseñas, JWT de corta duración con renovación controlada, `express-rate-limit` en el login y `helmet`.

---

## 7. Requisitos funcionales (T-02, #92, cerrada el 03/12) · ISO/IEC/IEEE 29148

Perfiles usados en este catálogo: **Visitante, Cliente, Empresa** (y «Sistema» en RF-18).

| Módulo | RF | Resumen |
|---|---|---|
| Autenticación | RF-01 Registro (cliente y empresa con nombre comercial, CIF y logo) · RF-02 Inicio de sesión · RF-03 Cierre de sesión | |
| Usuarios y empresas | RF-04 Cuentas de usuario · RF-05 Cuentas de empresa (solo ve lo suyo) | |
| Marketplace | RF-06 Catálogo (solo publicados y disponibles) · RF-07 Filtros (precio mensual, disponibilidad, duración) · RF-08 Ficha | |
| Publicación | RF-09 Crear vehículo · RF-10 Publicar · RF-11 Modificar y retirar | |
| Flota | RF-12 Consultar la flota · RF-13 Actualizar la disponibilidad | |
| Solicitudes y contratos | RF-14 Solicitar renting · RF-15 Aceptar o rechazar · RF-16 Crear contrato desde una solicitud aceptada · RF-17 Consultar contratos | |
| Seguimiento | RF-18 Días transcurridos desde el inicio (automático) · RF-19 Estado y duración | |
| Cancelación anticipada | RF-20 Solicitar (solo con contrato activo) · RF-21 Aceptar o rechazar (empresa) | |
| Perfiles | RF-22 Consultar perfil · RF-23 Modificar perfil | |

**Alcance:** sin pasarela de pago; cada empresa gestiona solo sus recursos; el contrato nace de una solicitud aceptada; los días se calculan con las fechas del contrato.

⚠️ El catálogo RF **no cubre** el administrador de la plataforma ni varias funciones de la T-01 y de la #6 (IA, 3D, favoritos, mensajes, valoraciones, importación CSV/Excel, suscripciones e invitaciones de trabajadores). Ver §14.

---

## 8. Identidad visual y diseño

**Paleta de marca (issue #3, cap. 2 Tabla 2.9b):**

| Color | Hex | Uso |
|---|---|---|
| Azul marino | `#0F3D5C` | Principal: títulos y máxima jerarquía |
| Azul medio | `#2E6E95` | Secundario: etiquetas y elementos de apoyo (4,7:1 sobre gris claro, justo) |
| Ámbar | `#F2A93B` | Acento: botones, precios y disponibilidad. **Solo como fondo, con texto azul marino encima** (1,7:1 como texto, no cumple) |
| Gris pizarra | `#4A5568` | Texto secundario e iconos |
| Gris claro | `#E8EBEF` | Fondos base |

- **Implementación:** los tokens están en `scss/abstracts/_variables.scss` y vienen del `DESIGN.md` de Google Stitch, que se contradice (en los tokens `primary` es `#000000` y en el texto es `#0B192C`; se toman los tokens).
- **Excepción justificada (D2 de la #73):** el precio de la ficha usa ámbar oscuro `#b87500` (3,76:1, válido para texto grande), en lugar de `#F59E0B` (2,15:1).
- **Tipografía:** Plus Jakarta Sans (OFL), con Inter como texto en documentos (FNT-02).
- **Logo:** `assets/img/brand/logo.svg` (vectorizado; 33 KB); el boceto inicial se hizo en Google Stitch.
- **Presentaciones del equipo:** fondo `#E7EAEE`, marino `#0E3D5B`, ámbar `#F1A83A`, títulos en League Spartan, círculo ámbar decorativo y pie con la silueta del coche del logo.

---

## 9. Repositorio y convenciones de código

**Repo:** `github.com/alvarops11/MAHARent` · rama única `main` · último commit `612144a` (01/12/2026, MparrillaL, «Add files via upload»; *force push*).

```
/
├── README.md                 descripción general
├── docs/                     memoria y documentos: Memoria_MAHARent (cap. 1), Capitulo2_MAHARent_memoria (.md/.pdf),
│                             BENCHMARKING.pdf, Estado del arte.pdf, Publico Objetivo.pdf, MAHARent_contexto_memoria.md
└── maharent/                 frontend estático
    ├── index.html, marketplace.html, vehiculo.html, dashboard.html, login.html, contacto.html
    ├── scss/main.scss        único punto de entrada (solo @use)
    │   ├── abstracts/        _variables, _typography-tokens, _breakpoints, _functions, _mixins, _index
    │   ├── base/             _reset, _typography, _icons, _utilities
    │   ├── layout/           _grid (4/8/12), _header, _navigation, _sidebar, _footer
    │   ├── components/       buttons, cards, badges, forms, tabs-toggles, tables, modals, avatar
    │   └── pages/            un parcial por página
    ├── css/main.css (+ .map) generado; no editar a mano
    ├── js/main.js            interacciones (createIcon, setIcon, galería, favoritos, menú, modales)
    ├── js/tailwind.config.js Tailwind por CDN (casi sin usar; container desactivado; tabla = data-table)
    ├── scripts/build-icons.mjs + svgo.config.js
    └── assets/  img/{brand,home,marketplace,dashboard,vehiculo} · icons/sprite.svg · svg-src/icons (99 SVG) · vid/Video-Login.mp4 · 3d/car.glb
```

**Scripts:** `npm run sass` · `npm run sass:watch` · `npm run icons` · `npm run serve` (http://127.0.0.1:8000; obligatorio para el sprite, que no funciona con `file://`). Dependencias de desarrollo: `sass` y `svgo`. También sirve Live Sass (`.vscode/settings.json`).

**Convenciones:**
- **BEM:** `bloque__elemento--modificador`, en minúsculas y con guiones; sin `a__b__c`. Estados con `.is-active` y `.is-favorite`.
- **Mobile-first:** `@include respond-to('md' | 'lg' | 'xl')`, con breakpoints alineados con Tailwind.
- **Tokens:** sin colores sueltos en los parciales.
- **Layout:** CSS Grid en 2D y Flexbox en 1D.
- **HTML:** sin `style=""`, `<style>` ni `<script>` en línea; un solo `<main>` y un solo `<h1>` por página; `lang="es"`.
- **Iconos:** `<svg class="icon icon--md" aria-hidden="true"><use href="assets/icons/sprite.svg#icon-NOMBRE"></use></svg>`. Tamaño con `font-size`, color con `currentColor` y relleno con `.icon--filled`. Para añadir uno: SVG en `assets/svg-src/icons/` y después `npm run icons`.
- **Imágenes:** `width` y `height` siempre (CLS), `loading="lazy"` fuera del primer pantallazo y nunca en la imagen LCP, y `alt` descriptivo («Cupra Formentor azul petróleo mate…»).
- **Accesibilidad:** `<button>` y `<dialog>` nativos, `aria-expanded`/`aria-controls`, `aria-pressed`, `:focus-visible` y Escape para cerrar.

**Estructura prevista del Sprint 4 (aún no existe):** `frontend/` y `backend/` con su propio `package.json` (plan de despliegue), `/docs/diagrams/` (diagramas UML exportados), `/database/schema.sql` o la definición de colecciones de MongoDB, y la rama `develop`.

---

## 10. Arquitectura y stack (decisión vigente: capítulo 2 + plan de despliegue)

| Capa | Tecnología | Despliegue |
|---|---|---|
| Frontend | HTML5 + SCSS (BEM) + JS vanilla (React opcional, no decidido) | Vercel (Hobby) |
| API | Node.js + Express, REST *stateless*, JWT, bcrypt, helmet, cors, express-rate-limit, morgan | Render (Docker) |
| Datos | **MongoDB + Mongoose**, modelo documental **referenciado** (`ObjectId` / `.populate()`) | MongoDB Atlas M0 (512 MB) |
| Ficheros | GridFS (bucket `imagenes`) | Atlas |
| Imágenes | multer (en memoria) + sharp → WebP | API |
| 3D | `<model-viewer>` (visor); Rembg + TripoSR (trabajador con cola) | PC con GPU o Hugging Face Spaces; fal.ai si se lanza |
| Contenedores | Docker + docker-compose (API, Mongo local y Nginx como proxy en desarrollo) | Ubuntu 22.04 como plan B |
| CI/CD | GitHub Actions: Build → Test (Jest + Supertest, Lighthouse CI) → Delivery → Deploy | |
| Observabilidad | Sentry, morgan, `/salud` | |

**Principios:** *The Twelve-Factor App*, secretos en `.env` (más `.env.example`), pagos delegados en entidades bancarias (estados *Solicitado*, *Pendiente de aprobación bancaria*, *Confirmado* y *Rechazado*; sin PCI-DSS), región UE, RBAC y *Privacy by Design*.

**Pipeline de imágenes (diseño de referencia):**
- `POST /api/vehiculos/:id/imagenes`: hasta 8 fotos por petición, 10 MB cada una y 12 por vehículo, con un máximo de 50 MP.
- Formatos admitidos: JPEG, PNG, WebP, AVIF, GIF (primer fotograma) y TIFF; nunca SVG.
- De cada foto salen tres variantes WebP: original de 2048 px (q90, solo para el 3D), pública de 1600 px (q80, con marca de agua al 20 % del ancho) y miniatura de 400 px (q75). Se eliminan EXIF y GPS.
- `GET /api/imagenes/:id/:variante` con `Cache-Control: public, max-age=31536000, immutable` y ETag/304. La variante original no se sirve en público.
- Colección `imagenes`: vehiculoId, empresaId, orden, ficheros{original, publica, miniatura}, ancho, alto, bytes, hash SHA-256, `estado3d` y creadaEn.
- Errores: 400, 401, 403, 413, 415 y 422 con mensaje para el usuario.

**Plan de despliegue (#77, presentación del equipo, noviembre de 2026):**
- **Ramas:**
  - `main` = producción; solo recibe PR desde `develop`.
  - `develop` = preproducción; solo recibe PR desde `feature/*`.
  - `feature/*` = una tarea de 1–2 días; la rama se borra al fusionar.
  - `main` y `develop` están protegidas: hacen falta un PR, una aprobación y el pipeline en verde.
- **Docker:** el docker-compose de desarrollo levanta la API, una MongoDB por desarrollador y Nginx. El Dockerfile del backend es el mismo que usa Render.
- **Nginx:** se usa solo en local y como plan B en Ubuntu.
  - Hace de proxy inverso, con certificado de pruebas, CORS por variable de entorno y caché larga de los WebP.
  - En producción no hace falta: Render ya da proxy, HTTPS y balanceo de carga.
  - La API no depende de Nginx: CORS, helmet y el límite de peticiones están también en Express.
- **CI/CD:** Build (`npm ci`, Sass, Docker) → Test (Jest + Supertest contra MongoDB en contenedor, Lighthouse CI) → Delivery (merge a `main`) → Deploy (Vercel y Render). Con un plan de pago, Rolling Update o Blue/Green.
- **Umbrales para fusionar un PR:** cobertura ≥ 70 %, LCP < 2,5 s, accesibilidad ≥ 95 y 0 errores críticos.
- **Escalado de pago:**
  - Vercel: plan de pago o Netlify.
  - Render: varias instancias, AWS ECS o DigitalOcean.
  - Atlas: Flex (5 GB) o M10 en red privada.
  - 3D: fal.ai.
  - Imágenes: almacenamiento de objetos.
- **Orden de desarrollo en 9 pasos:**
  1. Base: repo, ramas, Docker, pipeline y un despliegue vacío.
  2. Datos y acceso.
  3. Panel de empresa.
  4. Marketplace.
  5. Reservas.
  6. Imágenes.
  7. 3D.
  8. Precios.
  9. Calidad, seguridad y ensayo.

**Entidades de datos previstas (T-10):** Usuarios, Empresas, Vehículos, Contratos de renting, Solicitudes de cancelación y Publicaciones. Además aparecen en otros documentos: Solicitudes de renting, Imágenes, Trabajos 3D, Invitaciones, Auditoría, Mensajes, Favoritos, Valoraciones y Suscripciones.

---

## 11. Estado real (implementado frente a documentado)

| Área | Implementado y demostrable | Solo diseñado o documentado | Falta |
|---|---|---|---|
| Frontend | 6 páginas estáticas, SASS/BEM, responsive, sprite de 96 iconos (36 KB), logo SVG, 36 `alt`, teclado nativo, `prefers-reduced-motion`, W3C 0 errores | — | Enlace para saltar al contenido, botón de pausa del vídeo, SEO (metas, Open Graph, sitemap y robots: US-4.4) |
| Backend / API | — | Pipeline de imágenes, rutas, caché, roles y permisos (T-01) | Todo el backend; no hay carpeta `backend/` |
| Base de datos | — | Elección de MongoDB y entidades | Modelos conceptual, lógico y físico y diccionario (T-10 a T-13) |
| Multimedia | Vídeo MP4 (4K, 22 MB, sin audio), fotos JPG de 26–42 KB, 1 WebP, `car.glb` (21,7 MB, CC0) | Flujo FFmpeg MP4/WebM/MP3/OGG y póster; animaciones CSS/SVG/Lottie | WebM, AVIF, `.vtt`, comprimir el vídeo (≤ 2 MB) y el 3D (≤ 5 MB según RT-02) |
| Legal | — (`LICENSES.md` documentado en la #68/#83, pero no está en el repo) | Matriz de licencias completa | DEM-01 a DEM-03; imagen de la landing enlazada desde diariomotor.com (`index.html`) |
| Git | Rama `main` | Flujo `main`/`develop`/`feature/*` con PR revisados | Rama `develop`, PR y etiqueta v0.3.0 |
| Calidad | Lighthouse móvil en local (26/11): inicio 97/100/96/91, LCP 2,1 s, CLS 0; marketplace 96/100, LCP 2,3 s, CLS 0 | Lighthouse CI, Jest y Sentry | Pipeline de CI/CD |

---

## 12. Sprint 4 · trabajo pendiente (épicas #89 y #116)

Marco: RA1 (CE 1.f) y RA2 (CE 2.a, 2.d, 2.h, 2.i) del módulo 0492. **El SOW del Sprint 4 no está en este contexto**: pídelo antes de redactar entregables formales.

| Tarea | Issue | Responsable | Entregable | Notas clave de la issue |
|---|---|---|---|---|
| T-01 Perfiles | #91 | Adrián | ✅ Documento de perfiles y matriz de permisos | Ver §6 |
| T-02 RF | #92 | Álvaro / Hugo | ✅ Catálogo RF-01 a RF-23 | Ver §7 |
| T-03 RNF | #94 | Hugo | Catálogo de RNF por categoría con métrica, umbral y método de comprobación | Rendimiento, seguridad, usabilidad/accesibilidad, responsive, compatibilidad y mantenibilidad; móvil y escritorio |
| T-04 Reglas de negocio | #96 | Hugo | Documento RN-XX vinculado a los RF | Unicidad de cuentas, vehículo–empresa, estados de disponibilidad, estados y transiciones de contratos, duración, cancelación anticipada, control de acceso e historial |
| T-05 Historias de usuario | #101 | Hugo | HU-XX con Como/Quiero/Para, criterios, escenario de éxito y de error, y trazabilidad RF/RN/RNF | Criterios INVEST; Gherkin en los criterios (#99) |
| T-06 Casos de uso UML | #103 | Hugo | Diagrama en SVG/PNG en `/docs/diagrams/` | Actores: invitado, cliente, empresa y administrador |
| T-07 Arquitectura general | #95 | Álvaro | Diagrama de capas (presentación, aplicación, persistencia y ejecución) con comunicaciones y tecnologías | |
| T-08 Arquitectura software | #98 | Álvaro | Patrón justificado, organización del frontend y del backend, y módulos | Módulos: autenticación, usuarios y empresas, vehículos, marketplace, contratos, gestión de renting y administración; capas controladores → servicios → modelos → acceso a datos |
| T-09 Contratos de API | #100 | Álvaro | Convenciones REST/JSON, nombres y versionado, métodos, códigos y ≥ 2 diagramas de secuencia (autenticación y contrato de renting) | |
| T-10 Modelo conceptual | #106 | Hugo | Diagrama con entidades, atributos, relaciones y cardinalidades | |
| T-11 Modelo lógico | #108 | Hugo | Colecciones, campos, tipos, ids, referencias e integridad | Justificar qué va embebido y qué referenciado (MongoDB) |
| T-12 Modelo físico | #109 | Hugo | Colecciones, validadores (`$jsonSchema`) e índices (o `/database/schema.sql` si fuera SQL) | |
| T-13 Diccionario de datos | #110 | Hugo | Nombre, tipo, restricciones, valor por defecto y descripción de cada campo | |
| T-14 Autenticación y autorización | #112 | Adrián | Flujo de login, sesión/JWT, bcrypt o Argon2id, RBAC y **matriz de permisos** | Reutilizar §6 |
| T-15 Protección de datos | #113 | Adrián | Minimización, información sensible, conservación, `.env`, copias de seguridad y HTTPS | RGPD/LOPDGDD (cap. 2.7) |
| T-16 Validaciones y errores | #114 | Adrián | Validación en cliente y servidor, inyección, XSS/CSRF, *rate limit* y errores JSON centralizados | |
| T-17 Integraciones externas | #115 | Adrián | Correo, almacenamiento de imágenes, mapas…: protocolo, autenticación, límites y fallos; justificar las descartadas | |
| T-18 MoSCoW | #102 | Adrián | Clasificación Must/Should/Could/Won't de los RF y HU para el MVP | |
| T-19 Matriz de trazabilidad | #104 | Adrián | RF/RNF ↔ HU ↔ RN ↔ módulos ↔ datos ↔ pruebas | Bidireccional (#97) |
| T-20 Revisión y cierre | #107 | Adrián | Coherencia entre documentos, orden en el repo, PR a `develop` y versión del sprint | |
| US-4.1 Semántica | #117 | Adrián | Landmarks, un `<h1>`, jerarquía de encabezados y ARIA prudente | |
| US-4.2 Contraste | #118 | Adrián | 4,5:1 y 3:1, zoom al 200 % con unidades relativas; `alt=""` en lo decorativo | |
| US-4.3 Teclado | #119 | Adrián | Tab/Shift+Tab/Enter/Space/Esc, orden lógico, `:focus-visible`, **skip links**, `<label for>` y NVDA/VoiceOver | |
| US-4.4 SEO | #120 | Adrián | `title` y `meta description` únicos, Open Graph, jerarquía, `sitemap.xml` y `robots.txt` | |
| US-4.5 Auditoría WCAG | #121 | Adrián | Informe con WAVE, axe DevTools, Lighthouse y pruebas manuales | |

**Orden recomendado por dependencias:** T-03, T-04 → T-05, T-06 → T-07, T-08 → T-09 → T-10 → T-11 → T-12 → T-13 → T-14 a T-17 → T-18 → T-19 → T-20. Las US-4.x van en paralelo, sobre el frontend.

---

## 13. Datos de referencia

**Métricas y umbrales (cap. 2 ISO/IEC 25010 + plan de despliegue + SOW del Sprint 3):**
- Cobertura de pruebas ≥ 70 % · 0 errores críticos por versión · disponibilidad ≥ 99,5 %.
- LCP < 2,5 s en móvil 4G · API p95 < 500 ms (objetivo de 200 ms en el catálogo con caché) · visor 3D < 4 s.
- Lighthouse: rendimiento ≥ 90 y accesibilidad ≥ 95 (el SOW del Sprint 3 pedía 100) · CLS < 0,1.
- Presupuesto de peso: imagen hero ≤ 150 KB, vídeo en bucle ≤ 2 MB y modelo 3D ≤ 5 MB.

**Economía (cap. 2, vigente):**
- 1.200 h × 20 €/h = 24.000 €; fondo de caja de 4.450 € y contingencias de 2.845 €; **total 31.295 €**.
- ROI a 5 años: pesimista −201,7 %, realista −15,4 % (equilibrio en el mes 21, recuperación hacia el mes 64) y optimista +416 %.
- Planes: Básico gratuito (hasta 3 vehículos) y Pro de 39 €/mes + 5 % por reserva.

**Riesgos (cap. 2, ISO 31000, probabilidad × impacto en escalas 1–3):** 24 riesgos (1 crítico, 8 altos y 15 medios), en cinco categorías: técnicos (RT), planificación (RP), operativos (RO), equipo (RE) y legales/comerciales (RL).
- **Crítico, RT-06:** las capas gratuitas fallan en la demo (Render se duerme; Atlas M0 tiene 512 MB). Mitigación: despertar los servicios, exportar los datos, grabar un vídeo de respaldo y tener Docker Compose en local.
- **Altos:**
  - RT-01: curva de aprendizaje de WebGL/glTF.
  - RT-02: visor 3D lento en equipos antiguos.
  - RT-04: reservas solapadas.
  - RP-01: desvío de horas.
  - RP-03: exámenes.
  - RO-04: conciliación bancaria.
  - RL-04: captación lenta de pymes.
  - RL-05: bajas.
- **Sprint 3:** R-01 a R-05 (ver §3.2).

**Viabilidad técnica (cap. 2):**
- Hardware recomendado: 6–8 núcleos, 16 GB de RAM y SSD; WebGL 2.0 en el cliente.
- Autoformación: 44 h por persona (176 h en total); lo más costoso es WebGL/glTF y el backend.

**Métricas de calidad ISO/IEC 25010 (#52, Álvaro):** CAL-01 a CAL-15, cada una con característica, métrica, método y evidencia.
- **Adecuación funcional (CAL-01):** casos de prueba superados.
- **Rendimiento (CAL-02, CAL-03):** tiempo de respuesta y uso de recursos.
- **Compatibilidad (CAL-04):** flujos por navegador.
- **Capacidad de interacción (CAL-05, CAL-06):** tareas completadas y errores de uso.
- **Fiabilidad (CAL-07, CAL-08):** ejecuciones sin fallo y errores recuperados.
- **Seguridad (CAL-09, CAL-10):** casos de autorización y aislamiento entre empresas.
- **Mantenibilidad (CAL-11, CAL-12):** cobertura de pruebas e incidencias detectadas en revisión.
- **Flexibilidad (CAL-13, CAL-14):** vistas en los tamaños objetivo y despliegue en los entornos.
- **Seguridad operacional (CAL-15):** operaciones sensibles sin estados incoherentes.

La plantilla de seguimiento tiene los umbrales «pendientes de definir». **La T-03 (RNF) debe fijarlos**, partiendo de las cifras del cap. 2: cobertura ≥ 70 %, LCP < 2,5 s, API p95 < 500 ms, disponibilidad ≥ 99,5 % y Lighthouse de accesibilidad ≥ 95.

**Criterios WCAG 2.2 AA por pantalla (#51, Álvaro):**
- Están organizados según los 4 principios (perceptible, operable, comprensible y robusto) y se aplican a: marketplace, tarjetas y fichas, búsqueda y filtros, registro y login, solicitud de renting, cancelación anticipada, panel de empresa, mensajes de estado, diseño adaptable y controles interactivos.
- **Método:** revisión visual, pruebas con teclado, pruebas de formularios, herramientas automáticas y tecnologías de apoyo.
- **Regla de la #51:** mientras no se ejecuten las pruebas, se escribe «criterios definidos y evaluación pendiente», nunca «cumple».

**Licencias (`LICENSES.md`, #68/#83, Adrián):**
- PRO-01 a PRO-08: producción propia (código, UX/UI, iconos, marca, esquema de datos, reglas de búsqueda y precios, documentación y textos legales).
- SW-01 a SW-15: software de terceros.
- FNT-01 y FNT-02 (Plus Jakarta Sans e Inter, OFL-1.1) y FNT-03 (Material Symbols, Apache-2.0).
- STD-01: glTF 2.0.
- CLI-01 y CLI-02: fotos y mallas 3D de los clientes, con licencia no exclusiva que se revoca al dar de baja la cuenta.
- DEM-01 a DEM-03: material de la demostración.
- SRV-01 a SRV-05: servicios en la nube.

**Datos personales (cap. 2, Tabla 2.8):** identificativos, contacto, credenciales con *hash*, permiso de conducir (sin imagen), transacciones, conversaciones con el *chatbot* (30 días) y datos de empresa. **Nunca** datos de tarjeta. Cifrado en reposo en una región de la UE.

**Legal:**
- Licencia propietaria © 2026 de los cuatro autores (art. 97 TRLPI); las dependencias MIT, Apache-2.0, SSPL (Mongo en uso interno), OFL y LGPL (libvips) son compatibles.
- RGPD: bases 6.1.a, 6.1.b y 6.1.c; conversaciones del chatbot 30 días; contabilidad 6 años; aviso de IA (Reglamento de IA, art. 50).
- Accesibilidad: Ley 11/2023, WCAG 2.2 AA y UNE-EN 301 549.
- `car.glb`: SUV de Innerscene, CC0, recoloreado en azul MAHARent.

**Personas (cap. 2):** «Laura», cliente desplazada (móvil); «Javier», gestor de flota de una pyme (escritorio y tablet); equipo de operaciones (administrador).

**Público objetivo (#12):**
- B2B: pymes de renting local, concesionarios y compraventas, y gestores de flotas.
- B2C/B2B2C: jóvenes profesionales de 23–35 años, autónomos y pymes, y familias o personas en transición.

---

## 14. Incoherencias y deuda conocida (no resolver en silencio)

| # | Incoherencia | Qué hacer |
|---|---|---|
| 1 | **Presupuesto de la #36 (oct.)**: 1.050 h, React, Supabase/PostgreSQL, Stripe, OpenAI y Three.js | **Superado** por el cap. 2 (1.200 h, MongoDB, pago delegado y `<model-viewer>`). No usar la #36 |
| 2 | El cap. 1 dice «modelo de datos relacional» y sus referencias citan Supabase | Corregir a «documental referenciado (MongoDB)» |
| 3 | El cap. 1 simula los pagos y el cap. 2 los delega en bancos | Aclarar: en el MVP los estados bancarios se simulan |
| 4 | **Perfiles:** el enunciado tiene 4, la T-01 define 7 roles y el catálogo RF (T-02) usa 3 (Visitante, Cliente, Empresa), sin administrador | Alinear las HU, los casos de uso y la trazabilidad con los 7 roles, o justificar la simplificación; añadir RF de administración |
| 5 | Funciones de la #6 y la T-01 sin RF: buscador IA, asistente, 3D, favoritos, comparador, mensajes, valoraciones, CSV/Excel, invitaciones, suscripciones y RGPD (exportar/borrar) | Decidir en la T-18 (MoSCoW) qué entra en el MVP y crear sus RF, o marcarlas como *Won't* |
| 6 | La T-20 pide PR a `develop`, pero solo existe `main` (además, hubo *force push* el 01/12) | Crear `develop` y proteger las ramas antes de cerrar el Sprint 4 |
| 7 | `car.glb` pesa 21,7 MB (límite de 5 MB, RT-02) y el vídeo 22 MB en 4K (límite de 2 MB) | Comprimir (glTF Draco/meshopt; vídeo a 1080p en MP4 y WebM) |
| 8 | Imagen de la landing enlazada desde diariomotor.com y DEM-01 a DEM-03 sin licencia | Sustituir por recursos propios o CC0 y registrarlos |
| 9 | `LICENSES.md` documentado pero no subido al repo | Subirlo a la raíz |
| 10 | El documento de la T-3.9 afirma AVIF, WebM, WebVTT, LICENSES al 100 % y Lighthouse 94, que no existen | Usar las cifras de §11 |
| 11 | El SOW del Sprint 3 exige WebVTT; el equipo justificó no ponerlo (vídeo decorativo sin audio) | Mantener la justificación por escrito o añadir el `.vtt` |
| 12 | El plan de despliegue dice «despertar Render 24 h antes», pero Render se duerme a los 15 min | Peticiones periódicas a `/salud` o despertarla justo antes |
| 13 | Issues abiertas obsoletas o duplicadas: #1, #5, #10, #11, #19, #28, #29, #30 y #54 | Cerrarlas o reutilizarlas en GitHub |
| 14 | El `DESIGN.md` de Stitch tiene tokens contradictorios (`#000000` frente a `#0B192C`) | Los tokens de `_variables.scss` son la referencia |
| 15 | Tailwind por CDN sigue cargado sin apenas uso (dependencia externa en cada página) | Valorar quitarlo en las US-4.x |
| 16 | `LICENSES.md` (#68) sigue listando React, PostgreSQL y Supabase (SW-05, SW-06, SRV-02), three.js y Figma; no incluye MongoDB, Mongoose, sharp, multer, SVGO ni GridFS | Actualizarlo al stack vigente (MongoDB/Atlas con SSPL en uso interno, sharp Apache-2.0, SVGO MIT…) |
| 17 | El manual de diseño es el `DESIGN.md` de Google Stitch (#73), pero la #26 y el SOW hablan de Figma | Citar Stitch como herramienta real del prototipo |
| 18 | T-3.3, T-3.4, T-3.6 y T-3.8 están escritas como «procedimiento previsto» y avances incrementales, no como resultados | Para la memoria, usar los resultados medidos de §11; el resto es diseño |

---

## 15. Registro de decisiones

| Fecha | Decisión |
|---|---|
| 22/09 | Paleta marino, azul medio, ámbar, gris pizarra y gris claro, buscando seguridad y seriedad y diferenciarse de la competencia |
| 22/10 | Refactorización del prototipo de Stitch: `marketplace_1` y `marketplace_2` se fusionan en `marketplace.html` con estados `.is-active`/`.is-favorite`; los recursos externos se mantienen por ahora |
| oct. | Stack: MongoDB documental referenciado, Node/Express, Vercel + Render + Atlas y pagos delegados (cap. 2) |
| 15/11 | Ámbar oscuro `#b87500` para el precio de la ficha por contraste (D2) |
| nov. | Iconos: de la fuente Material Symbols a un sprite SVG local; logo vectorizado a mano (vtracer + SVGO) |
| nov. | Fotos de clientes → WebP en 3 variantes en el backend; las fotos de demo no se convierten en masa (pendiente del criterio del profesor, #76) |
| 26/11 | Sin WebVTT (vídeo decorativo sin audio); ramas y PR desde el Sprint 4; en las presentaciones solo se enseña lo demostrable |
| 26/11 | RACI ajustada al Anexo I: el PO es A en los entregables multimedia y el SM es A·R en el tablero |
| 01/12 | Los 4 perfiles se desarrollan en 7 roles; un usuario tiene un solo rol y una sola empresa; MFA para el administrador de la plataforma; las invitaciones caducan a las 72 h; el 3D lo ejecuta un proceso automático sin rol |

---

## 16. Documentación y entregables existentes

- **Memoria:** cap. 1 (introducción; el resumen ejecutivo y las palabras clave están pendientes) y cap. 2 (análisis del contexto y viabilidad, completo) en `docs/`. El cap. 3 es la planificación y gestión del Sprint 3. Los capítulos siguientes salen del Sprint 4 (requisitos y diseño).
- **Sprint 3:** documentos de recorte, escalado y exportación y de accesibilidad multimedia (`.md`), presentación del capítulo 3 de 15 diapositivas (https://claude.ai/artifact/9sikg85CX7F8eZUSrPpCs4), guía de preparación del capítulo 3 (https://claude.ai/artifact/4PWXn9gG1D4jvQKKEEMq2K), guía del plan de despliegue (https://claude.ai/artifact/HCZm9CpYqkdjp8jJaT6frZ) y redacción de las tareas T-3.1 a T-3.9 (https://claude.ai/artifact/AvwXxkvuD1w32aao5hi7pe).
- **Sprint 1:** presentación en Canva, prototipo en Google Stitch (proyecto 13651466865212183722) y wireframes en la #13.
- **Coevaluaciones:** Sprint 2 (#74): Manuel, Adrián y Álvaro al 100 % y Hugo al 95 %. Sprint 3 (#75 y #88).
- **Historial completo:** `ISSUES_MAHARENT.md` (121 issues, 120 comentarios, consultado el 03/12/2026). Está dividido issue a issue en `contexto/issues/`; el HTML pegado en GitHub se ha pasado a Markdown.
- **No incluido en el paquete:**
  - las imágenes de las issues (wireframes, capturas de Lighthouse, paleta): solo queda su URL de `github.com/user-attachments`;
  - los PDF adjuntos a las issues (presupuesto básico, funcionalidades);
  - la presentación de Canva del Sprint 1;
  - el SOW del Sprint 4.

---

## 17. Plantillas útiles

**Requisito funcional:**
```
#### RF-XX – Nombre
- **Descripción:** El sistema deberá…
- **Perfil responsable:** …
- **Criterio de verificación:** Al …, el sistema deberá … Si …, deberá …
```

**Historia de usuario (T-05):**
```
### HU-XX – Título
**Perfil:** ROL-0X …
**Como** …, **quiero** …, **para** …
**Criterios de aceptación (Gherkin)**
- Dado …, cuando …, entonces …
**Escenario de error:** Dado …, cuando …, entonces … (código HTTP)
**Trazabilidad:** RF-XX · RN-XX · RNF-XX
```

**Regla de negocio (T-04):**
```
#### RN-XX – Nombre
- **Descripción / condición:** …
- **Restricción:** el sistema impedirá … (respuesta 409/403)
- **Requisitos vinculados:** RF-XX
```

**Referencia IEEE:**
`[n] Autor/Organización, «Título», Publicación, fecha. [En línea]. Disponible en: URL. [Accedido: dd-mmm-aaaa].`
