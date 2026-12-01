# MAHARent · Contexto de la memoria (capítulos 1, 2 y 3)

> Archivo de contexto con todo lo realizado hasta el Sprint 3 (diciembre de 2026). Resume el capítulo 1 (introducción), el capítulo 2 (análisis del contexto y viabilidad, Sprint 2) y el capítulo 3 (producción multimedia e integración web, Sprint 3). Al final hay una lista de incoherencias y pendientes detectados entre capítulos.

---

## 0. Datos generales del proyecto

| Campo | Valor |
|---|---|
| Proyecto | **MAHARent** · Plataforma SaaS y Marketplace para la Gestión y Contratación de Flotas de Renting |
| Módulo | 0492 · Proyecto Intermodular · CFGS Desarrollo de Aplicaciones Web (DAW) |
| Centro | Campus Cámara Comercio Sevilla · Curso 2026-2027 (entrega de la memoria: febrero de 2027) |
| Equipo (Grupo 4) | Adrián López Atalaya · Álvaro Pérez Salvador · Hugo del Río Barranco · Manuel Parrilla Lahoz |
| Profesores | Willman Acosta Lugo (Product Owner en el Sprint 3) · Manuel Granados López |
| Metodología | Scrum, sprints de 2 semanas, seguimiento en GitHub Projects |
| Repositorio | `github.com/alvarops11/MAHARent` (frontend estático en `maharent/`, documentación en `docs/`) |
| Estilo de citas | IEEE |

**Idea en una frase:** una web híbrida que combina un panel SaaS B2B para que las pymes de renting gestionen su flota y un marketplace B2C donde cualquier cliente alquila por días, meses o años, con disponibilidad en tiempo real, visor 3D generado con IA y búsqueda en lenguaje natural.

---

## 1. Capítulo 1 · Introducción

### 1.1. Contexto
- El sector pasa de la propiedad (*ownership*) al pago por uso (*usership*); el renting en España supera el millón de unidades, impulsado por particulares, autónomos y pymes.
- Las pymes y concesionarios pequeños gestionan su flota con hojas de cálculo y llamadas: errores, vehículos parados y sin canal digital propio.

### 1.2. Problema detectado (benchmarking)
| Categoría | Ejemplos | Carencia |
|---|---|---|
| Agregadores de renting tradicional | Swipcar, Renting Finders | Contratos de 24–60 meses, sin disponibilidad real, contratación manual y sin pago en línea |
| Suscripción / micro-renting | Bipi, Revel | Flotas cerradas que excluyen a las pymes; permanencias de 12–36 meses |
| Comparadores *rent-a-car* | Rentalcars, Pepecar | Solo 1–15 días, caros para periodos largos, modelos «o similar» |

**Doble brecha:** falta de flexibilidad temporal para el cliente y falta de herramientas autónomas para que las pymes digitalicen su oferta.

### 1.3. Propuesta de solución: cinco ejes de valor (por prioridad)
1. Democratización B2B mediante SaaS (*Vendor Dashboard*).
2. Tarificación flexible con descuentos automáticos por tramos de duración.
3. Indicador dinámico de días restantes hasta la liberación del vehículo.
4. Búsqueda semántica (NLP) y asistente virtual con IA.
5. Visualización 3D en 360° generada con IA a partir de las fotos de la empresa.

### 1.4. Objetivos
- **General:** plataforma web integral, *mobile-first* y con API REST, que automatice la gestión de las empresas y simplifique la contratación.
- **Específicos:** (1) modelo de datos; (2) API REST modular con RBAC; (3) panel SaaS B2B; (4) marketplace B2C *mobile-first*; (5) indicador de liberación; (6) buscador NLP y asistente; (7) visor 3D en 360°; (8) ISO/IEC 25010 y RGPD de forma transversal.

### 1.5. Alcance del MVP (ámbito nacional, España)
- Autenticación y roles: administrador, empresa de renting y cliente final.
- Panel de empresa: catálogo, características, tarifas por tramos y disponibilidad.
- Marketplace nacional: catálogo *mobile-first*, NLP, asistente y visor 3D.
- Tramitación y seguimiento de solicitudes.

### 1.6. Exclusiones
- Sin pasarela de pago real: los estados de la solicitud se simulan.
- Sin telemetría IoT ni GPS.
- Sin *scoring* crediticio automático: lo hace manualmente la empresa.

---

## 2. Capítulo 2 · Análisis del contexto y viabilidad (Sprint 2)

### 2.1. Sector y perfiles de usuario
- **Sector:** alquiler por días, suscripción y renting. Oferentes mayoritariamente microempresas y pymes locales con flotas estimadas inferiores a 50 vehículos. Canal: escritorio para la gestión empresarial y móvil para el cliente final.
- **User Personas** (arquetipos a validar en el Sprint 3 con 5 entrevistas y una encuesta):
  - **«Laura», cliente final:** profesional desplazada; móvil; quiere precio y disponibilidad reales y pagar en pocos pasos → *mobile-first*, búsqueda en lenguaje natural, indicador de liberación.
  - **«Javier», gestor de flota de una pyme:** escritorio y tablet en la campa; quiere visibilidad y menos gestión manual → tablas con filtros, calendarios, subida de fotos guiada para el 3D, uso por teclado.
  - **Equipo de operaciones (administrador):** moderación, verificación de empresas y métricas → panel con RBAC y auditoría.

### 2.2. Análisis de la necesidad
- **As-Is:** mercado fragmentado por plazo; formularios de varios pasos, estudio de solvencia y presupuesto manual; las pymes dependen de agregadores cerrados.
- **Problemas:** fragmentación por plazo, falta de transparencia («o similar»), procesos manuales, errores en hojas de cálculo, barreras para las pymes y buscadores rígidos.
- **To-Be:** marketplace único con tarificación por tramos, indicador de liberación, visor 3D, búsqueda semántica, asistente con IA, contratación en línea con pago tramitado por bancos y panel SaaS para empresas.
- **Diagramas UML de actividad:** flujo actual (Figura 2.1) frente a flujo propuesto (Figura 2.2).

**Necesidades de alto nivel (Tabla 2.2):**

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

### 2.3. Estudio de soluciones existentes
- Seis competidores en tres categorías (los del apartado 1.2), analizados por UI/UX, funcionalidades y carencias.
- **Matriz comparativa (Tabla 2.3):** MAHARent es el único con marketplace B2B2C abierto a pymes, duración de días a años, indicador de liberación, visor 3D con IA, *chatbot* y buscador NLP, y PWA.
- **Modelo de precios para pymes:** Plan Básico gratuito (hasta 3 vehículos) y Plan Pro de 39 €/mes + 5 % de comisión por reserva.
- **Seis ejes diferenciadores:** público global sin restricciones de plazo, transparencia de ocupación, 3D con IA, búsqueda semántica y asistente, precios por tramos, y SaaS para pymes.

### 2.4. Partes interesadas
| Actor | Tipo | Poder | Interés | Estrategia |
|---|---|---|---|---|
| Equipo Scrum | Interno | Alto | Alto | Gestionar de cerca |
| Administradores | Interno | Medio | Alto | Gestionar de cerca |
| Empresas de renting (B2B) | Externo directo | Alto | Alto | Gestionar de cerca (entrevistas y piloto) |
| Clientes (B2C) | Externo directo | Medio | Alto | Mantener informados (encuestas y usabilidad) |
| Entidades bancarias | Externo indirecto | Alto | Bajo | Mantener satisfechas |
| Reguladores (AEPD, W3C, ISO) | Externo indirecto | Alto | Bajo | Mantener satisfechos |

Mapa de *stakeholders* según el modelo de Mendelow (Figura 2.3).

### 2.5. Viabilidad técnica
- **MVP viable** con 1.200 h de ingeniería y 0 € de coste de servidores durante el desarrollo (capas gratuitas).
- **Arquitectura:** *cloud-native*, cliente y servidor desacoplados con API REST *stateless*, siguiendo *The Twelve-Factor App*.
- **Stack (Tabla 2.5):**

| Capa | Tecnología | Despliegue |
|---|---|---|
| Frontend | HTML5, CSS3/SCSS, JavaScript ES6+ (React o JS Vanilla) | Vercel / Netlify |
| Backend | Node.js + Express, JWT | Render / Railway |
| Datos | MongoDB + Mongoose (modelo documental referenciado: Empresa, Vehículo, Reserva, Usuario) | MongoDB Atlas |
| Contenedores | Docker y Docker Compose | Cloud o Ubuntu Server 22.04 LTS |
| Versiones | Git y GitHub, GitFlow, CI/CD | GitHub |
| Pagos | Delegados en entidades bancarias (sin PCI-DSS) | Externo |

- **Pagos delegados:** estados *Solicitado*, *Pendiente de aprobación bancaria*, *Confirmado* y *Rechazado*.
- **Hardware recomendado:** 6–8 núcleos, 16 GB de RAM y SSD de 512 GB; WebGL 2.0 en el cliente; modelos 3D de 5 MB como máximo.
- **Autoformación:** 44 h por persona (176 h en total): WebGL/glTF y backend son lo más costoso.
- **Métricas ISO/IEC 25010 (Tabla 2.6c):** cobertura ≥ 70 %, 0 errores críticos, disponibilidad ≥ 99,5 %, LCP < 2,5 s, API < 500 ms (p95) y accesibilidad Lighthouse ≥ 95.

### 2.6. Viabilidad económica
| Partida | Importe |
|---|---|
| Personal (1.200 h × 20 €/h) | 24.000 € |
| Fondo de caja inicial (mantenimiento 2.400 €, nube y software 970 €, hardware 600 €, costes indirectos 480 €) | 4.450 € |
| Contingencias (10 %) | 2.845 € |
| **Total** | **31.295 €** |

**ROI a 5 años:**

| Escenario | Equilibrio operativo | Recuperación de la inversión | ROI 5 años |
|---|---|---|---|
| Pesimista | No se alcanza | No se recupera | −201,7 % |
| Realista | Mes 21 | ≈ mes 64 | −15,4 % |
| Optimista | Mes 13 | ≈ mes 34 | +416,0 % |

Sostenible a medio plazo en el escenario realista; depende del ritmo de captación de pymes (riesgo RL-04).

### 2.7. Viabilidad legal y normativa
- **Protección de datos:** RGPD, LOPDGDD y LSSI-CE. Datos tratados (Tabla 2.8): identificativos, contacto, credenciales con *hash*, permiso de conducir (sin imagen), transacciones, conversaciones con el *chatbot* (30 días) y datos de empresa. Nunca datos de tarjeta.
- **Bases legales:** contrato (6.1.b), obligación legal (6.1.c) y consentimiento (6.1.a).
- **Privacidad desde el diseño:** RBAC con JWT, bcrypt, minimización, retención (6 años la contabilidad), HTTPS y cifrado en reposo en una región de la UE. Aviso de IA por el Reglamento (UE) 2024/1689, art. 50.
- **Licencias:** proyecto con licencia propietaria; dependencias MIT y Apache 2.0 compatibles; MongoDB con SSPL sin obligaciones si se usa internamente; evitar AGPL.
- **Accesibilidad:** Ley 11/2023, WCAG 2.2 AA y UNE-EN 301 549. Contraste medido (Tabla 2.9b): el ámbar `#F2A93B` no se usa como texto sobre fondos claros, solo como fondo con texto azul marino.

### 2.8. Riesgos iniciales (ISO 31000)
- **24 riesgos:** 1 crítico, 8 altos y 15 medios, en cinco categorías (técnicos, planificación, operativos, equipo y legales/comerciales). Severidad = probabilidad × impacto, con escalas de 1 a 3.
- **Crítico:** RT-06, las capas gratuitas fallan en la demo (Render se duerme a los 15 min; Atlas M0 de 512 MB) → despertar los servicios antes, exportar los datos, vídeo de respaldo y Docker Compose en local.
- **Altos:** RT-01 (curva de WebGL/glTF), RT-02 (visor lento en equipos antiguos), RT-04 (reservas solapadas), RP-01 (desvío de horas), RP-03 (exámenes), RO-04 (conciliación bancaria), RL-04 (captación lenta) y RL-05 (bajas).

---

## 3. Capítulo 3 · Producción multimedia e integración web (Sprint 3)

### 3.0. Planificación y gestión del sprint
- **Duración:** 13/11 – 27/11/2026 · 10 días hábiles · 30 h estimadas · equipo de 4 con 12–14 h cada uno · versión objetivo v0.3.0.
- **Ceremonias:** Sprint Planning (viernes de la semana 1), Daily de 10 min, Sprint Review (viernes de la semana 2) y Retrospectiva.
- **Definición de Hecho multimedia:** licencia verificada; formato moderno; dentro del presupuesto de peso; texto alternativo y uso con teclado; código validado y revisado.
- **Roles:**

| Persona | Rol en el sprint |
|---|---|
| Willman Acosta Lugo | Product Owner |
| Adrián López Atalaya | Scrum Master · Lead Dev |
| Hugo del Río Barranco | Multimedia y licencias |
| Manuel Parrilla Lahoz | UI/UX y accesibilidad |
| Álvaro Pérez Salvador | Interactividad y carga diferida |

- **RACI (Anexo I):** un único A y al menos un R por fila; el PO aprueba los entregables multimedia y el Scrum Master el tablero, las dailies y el SOW.
- **Hitos:** 3.1 inventario y licencias (viernes S1); 3.2 audio, vídeo y animaciones integrados (martes S2); 3.3 WCAG y Lighthouse ≥ 90 sin errores W3C (viernes S2); 3.4 demo, v0.3.0 y cierre del SOW (27/11).
- **Riesgos del sprint:** R-01 carga lenta por medios pesados (16, alto; presupuesto de 150 KB por imagen hero y 2 MB por vídeo), R-02 recursos sin licencia (10), R-03 códecs no compatibles (9), R-04 CLS (12) y R-05 repositorio con binarios pesados (12).
- **Seguimiento:** GitHub Projects con 6 columnas y WIP de 1 por persona; issues con etiquetas `media-bug`, `a11y`, `performance` y `blocked`. Desde el Sprint 4: ramas `develop` y `feature/*` con Pull Requests revisados.

### 3.1. Tareas del sprint (todas cerradas; sub-issues de la #78)

| Tarea | Issue | Horas | Qué se hizo |
|---|---|---|---|
| T-3.1 Inventario y licencias | #83 | 3 h | `LICENSES.md`: 6 categorías legales, códigos PRO/SW/FNT/STD/MOD/CLI/DEM/SRV, licencias SPDX y aviso público para `/licencias`. Pendiente: DEM-01 a DEM-03 y los términos de Google Stitch para el logo |
| T-3.2 Imágenes y vectores | #85 (#69, #70) | 4 h | Logo de PNG a SVG (recorte, ×5 Lanczos, 5 colores, vtracer y SVGO: de 65 a 33 KB). 96 iconos en un sprite SVG de 36 KB (−13 %). Fotos subidas → sharp → WebP en 2048/1600/400 px (calidad 90/80/75), sin EXIF ni GPS y con marca de agua en la copia pública |
| T-3.3 Audio, vídeo y póster | #87 (#71) | 4 h | Análisis MP4/WebM y MP3/OGG; flujo FFprobe → FFmpeg → póster; seguridad del flujo. Vídeo decorativo en la landing (`autoplay muted loop playsinline`, `preload="metadata"`). Pendiente: pasar el MP4 4K a 1080p en MP4 y WebM ≤ 2 MB |
| T-3.4 Animaciones | #86 | 3 h | Criterios: CSS para interacciones, SVG para iconos, Lottie para secuencias complejas y sprites para fotogramas; solo `transform` y `opacity`; `prefers-reduced-motion` |
| T-3.5 Maquetación adaptativa | #84 | 4 h | `loading="lazy"` en imágenes secundarias, LCP sin lazy, `width`/`height` y `aspect-ratio` (CLS = 0), mobile-first con Grid y Flexbox, probado a 375/768/1440 px |
| T-3.6 Entrega y caché | #82 | 4 h | `GET /api/imagenes/:id/:variante` desde GridFS; original solo para el trabajador 3D; `Cache-Control: public, max-age=31536000, immutable` + ETag/304 |
| T-3.7 Accesibilidad | #81 | 3 h | 36 imágenes con `alt` descriptivo, iconos con `aria-hidden`, `<button>` y `<dialog>` nativos, `:focus-visible` y `lang="es"`. Sin WebVTT: el vídeo es decorativo y no tiene audio |
| T-3.8 Auditoría | #80 | 3 h | Lighthouse móvil: inicio 97 / 100 / LCP 2,1 s / CLS 0; marketplace 96 / 100 / 2,3 s / 0. W3C: 0 errores en 6 páginas y en `main.css` (Nu Html Checker). Navegadores: Chromium, Gecko y WebKit |
| T-3.9 Review y retro | #79 | 2 h | Demo en el aula por áreas. Retro: funcionó el reparto por áreas y el control de pesos; a mejorar la dependencia entre exportación y maquetación y el CLS a última hora. Acciones: entregas desde el día 2, W3C y Lighthouse antes de cada PR, ramas y etiqueta v0.3.0 |

### 3.2. Backend de imágenes (diseño de referencia, T-3.2 y T-3.6)
- `POST /api/vehiculos/:id/imagenes`: hasta 8 fotos por petición, 10 MB por foto y 12 por vehículo; multer en memoria; validación por contenido con sharp (JPEG, PNG, WebP, AVIF, GIF y TIFF; máximo 50 MP).
- Errores: 400 sin foto, 401 sin sesión, 403 vehículo de otra empresa, 413 tamaño o número, 415 formato y 422 imagen corrupta.
- Colección `imagenes`: vehiculoId, empresaId, orden, ids de GridFS de las 3 variantes, ancho, alto, bytes, hash SHA-256 y `estado3d` (no_aplica, pendiente, procesando, listo o error) para la cola de Rembg + TripoSR.

### 3.3. Plan de despliegue (presentación del Sprint 3)
- **CI/CD con GitHub Actions:** Build (`npm ci`, Sass y Docker) → Testing (Jest + Supertest contra MongoDB en contenedor, Lighthouse CI) → Delivery (merge a `main`) → Deploy (Vercel para el frontend, Render para la API).
- **Umbrales para fusionar un PR:** cobertura ≥ 70 %, LCP < 2,5 s, accesibilidad ≥ 95 y 0 errores críticos.
- **Monitorización:** Sentry, morgan, `/salud`, `limit_req` (Nginx) y `express-rate-limit`, helmet, certificados de la plataforma y Lighthouse CI.
- **Nginx frente a Render:** Nginx solo en desarrollo (docker-compose) y como plan B para un servidor Ubuntu; en Render no hay Nginx, así que la seguridad está también en Express.
- **RT-06 (latencia):** Render se duerme; alerta si el p95 supera 500 ms y objetivo de 200 ms en el catálogo con caché.

---

## 4. Incoherencias y pendientes detectados

| # | Dónde | Qué pasa | Propuesta |
|---|---|---|---|
| 1 | Cap. 1 (objetivo 1) frente a cap. 2 (2.5.3) | El cap. 1 habla de «modelo de datos relacional» y el cap. 2 elige MongoDB documental referenciado | Cambiar el cap. 1 a «modelo de datos documental referenciado» |
| 2 | Cap. 1, referencias | Aparece Supabase/PostgreSQL, que no se usa en el stack | Quitar esa referencia |
| 3 | Cap. 1 (alcance) frente a cap. 2 (2.2.3) | El cap. 1 simula los pagos; el cap. 2 habla de pago tramitado por entidades bancarias | Aclarar que en el MVP el flujo bancario se simula |
| 4 | Cap. 1 | El índice y el resumen ejecutivo están incompletos (`[ESPACIO RESUMEN]`, sin palabras clave) | Redactar al cerrar la memoria |
| 5 | Cap. 2 (2.1.2) | Las *personas* se validarían en el Sprint 3 con entrevistas | Indicar si se hicieron o moverlas al Sprint 4 |
| 6 | Cap. 3 (T-3.1) | Faltan la licencia de las fotos de demo, la imagen de la landing (enlazada desde diariomotor.com) y el vídeo | Completar DEM-01 a DEM-03 o sustituirlas por recursos propios o CC0 |
| 7 | Cap. 3 (T-3.3) | Vídeo de la landing en 4K de 22 MB y solo en MP4 | Exportar a 1080p en MP4 y WebM ≤ 2 MB |
| 8 | Cap. 3 | No hay rama `develop`, ni etiqueta v0.3.0, ni Pull Requests | Aplicarlo desde el Sprint 4 |
| 9 | Cap. 2 (2.7.2.2) frente a cap. 3 (`LICENSES.md`) | Dos inventarios de licencias con distinto nivel de detalle | Remitir desde el cap. 2 al `LICENSES.md` como inventario oficial |
