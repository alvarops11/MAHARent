# LICENSES.md · Matriz de atribución, propiedad intelectual y gobernanza de recursos de MAHARent


## Introducción y marco de clasificación

Este documento inventaría, clasifica y establece el régimen jurídico de todos los activos de software, diseño, datos, modelos tridimensionales e infraestructura en la nube empleados en **MAHARent**. Su objetivo es garantizar el cumplimiento estricto de las licencias de terceros, proteger los activos intangibles generados por el equipo y delimitar la titularidad sobre los contenidos aportados por los usuarios.

Todos los recursos del ecosistema se agrupan en seis categorías legales:

| Categoría | Definición jurídica y técnica | Obligación de atribución y cumplimiento |
| :--- | :--- | :--- |
| **Producción propia** | Activos originales creados íntegramente por el equipo de desarrollo de MAHARent. | **No.** Se protege mediante aviso explícito de reserva de derechos (`© 2026`). |
| **Creative Commons** | Obras de terceros (imágenes, vídeos, mallas 3D) cedidas bajo licencias estándar CC. | **Condicional.** Obligatoria en modalidades `CC BY` (indicando autor, título, fuente, licencia y modificaciones). |
| **Dominio público / CC0** | Obras cuyos derechos patrimoniales han expirado (70 años *post mortem auctoris*, art. 26 TRLPI) o cuyo autor ha renunciado a ellos mediante `CC0-1.0`. | **No obligatoria.** Se documenta la fuente original en el inventario por trazabilidad y auditoría. |
| **Licencia de software** | Bibliotecas, frameworks, motores y utilidades de terceros (MIT, Apache-2.0, SSPL, LGPL, OFL, etc.). | **Sí.** Conservación de avisos de copyright, textos íntegros de licencia y ficheros `NOTICE` en el repositorio. |
| **Contenido de clientes** | Fotografías, logotipos, catálogos y modelos 3D derivados subidos por las empresas arrendadoras. | **Titularidad del cliente.** MAHARent opera bajo una licencia de uso no exclusiva vinculada a la suscripción. |
| **Licencia de servicio** | Plataformas SaaS, PaaS e IaaS regidas por contratos de adhesión (ToS) y no por licencias de código. | **Cumplimiento contractual.** Respeto a los límites de uso comercial, cuotas y acuerdos de tratamiento de datos (DPA). |

---

## 1. Titularidad de la producción propia y régimen de explotación

**Aviso legal de titularidad:**  
`© 2026 M. Parrilla Lahoz, Á. Pérez Salvador, H. del Rio Barranco y A. López Atalaya. Todos los derechos reservados.`

* **Obra en colaboración:** De conformidad con el **artículo 97 del Texto Refundido de la Ley de Propiedad Intelectual (TRLPI)** (Real Decreto Legislativo 1/1996), los cuatro integrantes del equipo ostentan la titularidad conjunta y en común sobre el programa de ordenador, incluyendo su código fuente, código objeto, documentación preparatoria y manuales de uso.
* **Modelo de distribución (SaaS):** MAHARent no distribuye copias de su código fuente ni de sus binarios a los usuarios finales. El sistema se explota bajo el modelo *Software as a Service* (SaaS), otorgando a los clientes B2B y usuarios B2C un derecho de acceso y uso remoto no exclusivo, intransferible y revocable, regulado por los Términos de Servicio.
* **Condición suspensiva académica (pendiente):** Queda pendiente formalizar por escrito con el tutor y la dirección del centro educativo la renuncia expresa a cualquier reclamación de titularidad patrimonial sobre el código fuente y los activos desarrollados en el marco del proyecto (según lo estipulado en el **apartado 7.1.1** de la memoria del proyecto).

---

## 2. Matriz integral de atribución

Para facilitar la trazabilidad en auditorías técnicas y legales, cada activo cuenta con un código único según su naturaleza:

* `PRO`: Producción propia
* `SW`: Software y bibliotecas de terceros
* `FNT`: Tipografías e iconografía de sistema
* `STD`: Estándares abiertos y protocolos
* `MOD`: Modelos 3D y activos espaciales
* `CLI`: Contenido generado por clientes (UGC B2B)
* `DEM`: Material multimedia y datos de demostración
* `SRV`: Servicios en la nube e infraestructura

*Nota: Los identificadores de licencia siguen el estándar internacional **SPDX** (System Package Data Exchange).*

### 2.1. Producción propia (`PRO`)

| ID | Recurso | Titular | Licencia (SPDX) | Atribución | Uso en MAHARent | Estado y acciones pendientes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PRO-01** | Código fuente del núcleo (HTML5, JS, Node.js/Express y hojas de estilo SCSS bajo metodología BEM) | Los cuatro autores | `LicenseRef-Proprietary` | No | Panel B2B, marketplace B2C y API REST | **Confirmado** |
| **PRO-02** | Diseño UX/UI: wireframes, prototipos interactivos, sistema de diseño y componentes | Los cuatro autores | `LicenseRef-Proprietary` | No | Todas las vistas de la aplicación | **Confirmado** |
| **PRO-03** | Iconografía vectorial e ilustraciones personalizadas dibujadas por el equipo | Los cuatro autores | `LicenseRef-Proprietary` | No | Interfaz de usuario | **Pendiente:** Auditar y separar los iconos propios de los extraídos de *Material Symbols* (`FNT-03`). |
| **PRO-04** | Identidad corporativa MAHARent: denominación verbal y logotipo | Los cuatro autores | `LicenseRef-Proprietary` | No | Web, documentos, comunicación y marca de agua | **Pendiente:** Verificar los términos de generación del boceto inicial en *Google Stitch* (`SRV-10`) y tramitar solicitud de marca en la **OEPM**. |
| **PRO-05** | Arquitectura de datos: esquemas de colecciones MongoDB, índices y reglas de negocio | Los cuatro autores | `LicenseRef-Proprietary` | No | Persistencia, motor de disponibilidad y gestión de reservas | **Confirmado** |
| **PRO-06** | Motor de búsqueda semántica, diccionario de sinónimos y algoritmos de tarificación dinámica | Los cuatro autores | `LicenseRef-Proprietary` | No | Buscador de vehículos y sugerencia de precios | **Confirmado** |
| **PRO-07** | Documentación técnica y de negocio (memoria, estudio de viabilidad, riesgos y licencias) | Los cuatro autores | `LicenseRef-Proprietary` | No | Evaluación académica y gobierno del proyecto | **Confirmado** |
| **PRO-08** | Textos legales y contractuales (Términos de Servicio, Política de Privacidad y Anexo de Encargo de Tratamiento) | Los cuatro autores | `LicenseRef-Proprietary` | No | Marco legal web y contratación B2B | **Pendiente:** Documentar si se parte de plantillas bajo licencia libre o redacción original. |

### 2.2. Software y bibliotecas de terceros (`SW`)

#### A. Backend, seguridad, persistencia y pruebas

| ID | Recurso | Titular orientativo | Licencia (SPDX) | Requisito de atribución | Uso en MAHARent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SW-01** | Node.js | Colaboradores de Node.js | `MIT` | Aviso de copyright y licencia | Entorno de ejecución del servidor |
| **SW-02** | Express | Colaboradores de Express | `MIT` | Aviso de copyright y licencia | Enrutamiento y middlewares de la API |
| **SW-05** | MongoDB (Atlas y Community) | MongoDB, Inc. | `SSPL-1.0` | Aviso de licencia (sin obligación de liberar código propio al no ofrecer DBaaS) | Base de datos documental y almacenamiento GridFS |
| **SW-06** | Mongoose | Colaboradores de Mongoose | `MIT` | Aviso de copyright y licencia | Modelado ODM y validación de esquemas |
| **SW-07** | MongoDB Node.js Driver | MongoDB, Inc. | `Apache-2.0` | `LICENSE` y `NOTICE` | Driver nativo de conexión (dependencia de Mongoose) |
| **SW-08** | jsonwebtoken | Auth0, Inc. y colaboradores | `MIT` | Aviso de copyright y licencia | Autenticación sin estado mediante tokens JWT |
| **SW-09** | bcrypt | Colaboradores de bcrypt | `MIT` | Aviso de copyright y licencia | Cifrado y hashing seguro de credenciales |
| **SW-10** | multer | Colaboradores de multer | `MIT` | Aviso de copyright y licencia | Gestión de subida de archivos `multipart/form-data` |
| **SW-11** | cors | Colaboradores de cors | `MIT` | Aviso de copyright y licencia | Control de políticas de origen cruzado (CORS) |
| **SW-12** | helmet | Colaboradores de helmet | `MIT` | Aviso de copyright y licencia | Endurecimiento de cabeceras de seguridad HTTP |
| **SW-13** | express-rate-limit | Colaboradores de express-rate-limit | `MIT` | Aviso de copyright y licencia | Mitigación de fuerza bruta y control de tasa en API |
| **SW-14** | morgan | Colaboradores de morgan | `MIT` | Aviso de copyright y licencia | Registro (*logging*) de peticiones HTTP y latencias |
| **SW-15** | Sentry SDK (Node.js y JS) | Functional Software, Inc. (Sentry) | `MIT` | Aviso de copyright y licencia | Telemetría y captura de errores en tiempo real |
| **SW-16** | Jest | Colaboradores de Jest | `MIT` | Aviso de copyright y licencia | Suite de pruebas unitarias y de integración |
| **SW-17** | Supertest | Colaboradores de Supertest | `MIT` | Aviso de copyright y licencia | Aserciones HTTP sobre endpoints de la API |

#### B. Frontend, estilos, visualización 3D y utilidades de datos

| ID | Recurso | Titular orientativo | Licencia (SPDX) | Requisito de atribución | Uso en MAHARent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SW-03** | Sass (Dart Sass) | Google LLC y colaboradores | `MIT` | Aviso de copyright y licencia | Compilación de arquitectura SCSS/BEM |
| **SW-04** | Tailwind CSS | Tailwind Labs, Inc. y colaboradores | `MIT` | Aviso de copyright y licencia | Clases de utilidad puntual y layout |
| **SW-23** | `<model-viewer>` | Google LLC | `Apache-2.0` | `LICENSE` y `NOTICE` | Componente web principal para renderizado 3D/AR |
| **SW-24** | three.js | Autores de three.js | `MIT` | Aviso de copyright y licencia | Motor WebGL de respaldo para escenas 3D avanzadas |
| **SW-25** | Fuse.js | Kiro Risk y colaboradores | `Apache-2.0` | `LICENSE` y `NOTICE` | Búsqueda difusa (*fuzzy search*) en catálogo |
| **SW-26** | PapaParse | Matt Holt y colaboradores | `MIT` | Aviso de copyright y licencia | Importación masiva de flotas vía CSV |
| **SW-27** | ExcelJS | Colaboradores de ExcelJS | `MIT` | Aviso de copyright y licencia | Lectura y exportación de hojas de cálculo XLSX |
| **SW-28** | jsPDF / React-PDF | Colaboradores de cada proyecto | `MIT` | Aviso de copyright y licencia | Generación dinámica de contratos y albaranes en PDF |

#### C. Procesamiento de imagen, IA 3D, infraestructura y herramientas de build

| ID | Recurso | Titular orientativo | Licencia (SPDX) | Requisito de atribución | Uso en MAHARent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SW-18** | Lighthouse CI | Google LLC y colaboradores | `Apache-2.0` | `LICENSE` y `NOTICE` | Auditoría automatizada de rendimiento y accesibilidad |
| **SW-19** | Nginx | Nginx, Inc. y colaboradores | `BSD-2-Clause` | Aviso de copyright y licencia | Proxy inverso y balanceo en entorno de desarrollo |
| **SW-20** | Docker Engine y Compose | Docker, Inc. y colaboradores | `Apache-2.0` | `LICENSE` y `NOTICE` | Contenedores del backend y entorno de desarrollo |
| **SW-21** | sharp | Lovell Fuller y colaboradores | `Apache-2.0` | `LICENSE` y `NOTICE` | Conversión de imágenes a WebP y AVIF, redimensionado y marca de agua |
| **SW-22** | libvips (empaquetada en sharp) | Colaboradores de libvips | `LGPL-3.0-or-later` | Aviso de licencia (enlazado dinámico sin modificar) | Motor nativo de procesamiento de imágenes |
| **SW-29** | Rembg | Daniel Gatis y colaboradores | `MIT` | Aviso de copyright y licencia | Eliminación de fondo en el trabajador 3D |
| **SW-30** | TripoSR | Tripo AI y Stability AI | `MIT` | Aviso de copyright y licencia | Conversión de fotos a 3D |
| **SW-31** | Pesos del modelo de segmentación (Rembg) | *Por confirmar (ej. U2-Net / IS-Net)* | *Por confirmar* | *Por confirmar* | Eliminación de fondo en el worker 3D |
| **SW-32** | SVGO | Colaboradores de SVGO | `MIT` | Aviso de copyright y licencia | *Build tool:* optimización de iconos y logotipos SVG (no se distribuye) |
| **SW-33** | vtracer | Colaboradores de vtracer | `MIT` | Aviso de copyright y licencia | *Build tool:* vectorización del logotipo (no se distribuye) |
| **SW-34** | Pillow | Colaboradores de Pillow | `HPND` | Aviso de copyright y licencia | *Build tool:* preparación de la imagen del logotipo (no se distribuye) |
| **SW-35** | FFmpeg | Proyecto FFmpeg | `LGPL-2.1-or-later` | Aviso de licencia (se usa como herramienta externa) | *Build tool:* compresión del vídeo y del audio (no se distribuye) |

> **Política de cumplimiento para `SW-31` (Modelos de IA descargables):**  
> Dado que *Rembg* descarga varios modelos y cada uno tiene su propia licencia, el equipo fijará uno concreto, lo anotará aquí y **rechazará estrictamente** los de licencia no comercial.

### 2.3. Tipografías, iconografía de sistema y estándares (`FNT`, `STD`)

| ID | Recurso | Titular | Licencia (SPDX) | Requisito de atribución | Uso en MAHARent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FNT-01** | Plus Jakarta Sans | Tokotype y colaboradores | `OFL-1.1` | Conservar aviso de copyright y licencia OFL junto a los archivos de fuente | Tipografía de encabezados y marca |
| **FNT-02** | Inter | Rasmus Andersson | `OFL-1.1` | Conservar aviso de copyright y licencia OFL junto a los archivos de fuente | Tipografía de cuerpo de texto y formularios |
| **FNT-03** | Material Symbols Outlined | Google LLC | `Apache-2.0` | `LICENSE` y `NOTICE` | Set de iconografía funcional de la interfaz |
| **STD-01** | Especificación glTF 2.0 | The Khronos Group Inc. | Estándar abierto, sin royalties | No obligatoria (se cita el estándar) | Formato de intercambio para modelos 3D |

### 2.4. Contenido de clientes, modelos 3D derivados y material de demo (`CLI`, `MOD`, `DEM`)

| ID | Recurso | Titular | Régimen / Licencia | Atribución | Uso en MAHARent | Estado y control |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CLI-01** | Fotos, logotipos y fichas de vehículos que suben las empresas | La empresa cliente | **Licencia del cliente a MAHARent:** no exclusiva, gratuita, mundial y limitada a la suscripción. | No | Fichas del marketplace, procesado a 3D y capturas promocionales | **Activo** (aplica desde el alta; consta en los términos de servicio) |
| **MOD-01** *(antes CLI-02)* | Mallas 3D generadas a partir de las fotos del cliente | La empresa cliente (obra derivada de sus fotos) | La misma licencia de **CLI-01**. MAHARent no reclama titularidad. | No | Visor 3D de sus vehículos | **Activo** |
| **DEM-01** | Fotos de vehículos de la demostración (27) | *Por confirmar* | *Por confirmar* (usar fotos propias o `CC0-1.0`) | Según la licencia | Marketplace y demo al profesor | **Pendiente:** Completar autor, fuente y licencia de cada foto. |
| **DEM-02** | Imagen destacada de la landing | *Por confirmar* | *Por confirmar* | Según la licencia | Cabecera visual de la landing | **Pendiente:** Completar autor, fuente y licencia. |
| **DEM-03** | Vídeo de la cabecera visual | *Por confirmar* | *Por confirmar* | Según la licencia | Cabecera visual (login o landing, por decidir) | **Pendiente:** Completar autor, fuente y licencia. |
| **DEM-04** | Datos de ejemplo (fichas, precios, empresas) | Los cuatro autores | `LicenseRef-Proprietary` | No | Demo al profesor | **Confirmado** (datos ficticios) |

#### Reglas de tratamiento de `CLI-01` y `MOD-01`

1. **Validación y variantes:** Las fotos se validan por contenido, se limitan a **10 MB** y se convierten a **WebP** en tres variantes: original comprimido (`2048 px`), copia pública (`1600 px`) y miniatura (`400 px`).
2. **Marca de agua:** La copia pública lleva la marca de agua de MAHARent (`PRO-04`) en una esquina; el original comprimido, sin marca, solo lo usa el trabajador de conversión 3D.
3. **Privacidad y metadatos:** Se eliminan los metadatos de las imágenes, incluida la ubicación GPS, y se difuminan matrículas y rostros antes de publicar o procesar las imágenes.
4. **Integridad de derechos de terceros:** La marca de agua es siempre la de MAHARent: no se retiran ni se alteran marcas o información de derechos de terceros, y se pide al cliente otra foto.
5. **Revocación:** Al cancelar la cuenta o borrar un vehículo, la licencia se revoca y MAHARent elimina las imágenes y los modelos asociados.
6. **Subencargados:** Si se usa una API externa de conversión, ese proveedor consta como subencargado del tratamiento en los términos y en el encargo de tratamiento.

### 2.5. Servicios en la nube (`SRV`)

Estos servicios no aportan código con licencia, sino que se rigen por sus términos de uso.

| ID | Servicio | Uso en MAHARent | Condición relevante |
| :--- | :--- | :--- | :--- |
| **SRV-01** | **Vercel** | Hosting del frontend | El plan *Hobby* es solo para uso personal no comercial. |
| **SRV-02** | **MongoDB Atlas** | Base de datos y almacenamiento de ficheros | El plan gratuito *M0* ofrece 512 MB y no está pensado para producción. |
| **SRV-03** | **Render** | Hosting del backend | El plan gratuito no es para producción. |
| **SRV-04** | **GitHub** | Repositorio de código | Términos de servicio, plan gratuito. |
| **SRV-05** | **Figma** | Diseño UX/UI | Términos de servicio, plan gratuito. |
| **SRV-06** | **Hugging Face Spaces** | Trabajador de conversión 3D en las pruebas | Los *Spaces* gratuitos se duermen por inactividad. |
| **SRV-07** | **fal.ai** | Conversión 3D si se lanza | Términos del proveedor; su página no indica la licencia del modelo. |
| **SRV-08** | **Sentry** | Monitorización de errores | Plan gratuito con límites de uso. |
| **SRV-09** | **Docker Desktop** | Contenedores en los portátiles del equipo | Gratuito para educación y equipos pequeños; de pago en empresas grandes. |
| **SRV-10** | **Google Stitch** | Prototipo de la interfaz y manual de diseño (`DESIGN.md`) | **Por confirmar** los términos aplicables a los recursos generados y si el manual oficial es el de Stitch o el de Figma. |
| **SRV-11** | **GitHub Actions** | Pipeline automatizado de CI/CD (compilación, pruebas, auditoría y despliegue) | Sujeto a los Términos de Servicio de GitHub y cuota gratuita mensual de minutos de ejecución. |

---

## 3. Guía rápida de obligaciones por tipo de licencia

| Identificador SPDX | Qué hay que conservar o mostrar | Qué se puede hacer |
| :--- | :--- | :--- |
| **`MIT`** | Aviso de copyright y texto de la licencia. | Usar, copiar, modificar y comercializar. |
| **`Apache-2.0`** | `LICENSE`, fichero `NOTICE` y marcar los cambios si se modifica. | Usar y comercializar, con licencia de patentes. |
| **`SSPL-1.0`** | Aviso de licencia. | Usar MongoDB en la propia aplicación, también con fines comerciales; ofrecerlo como servicio a terceros obliga a publicar el código de ese servicio. |
| **`BSD-2-Clause`** | Aviso de copyright y texto de la licencia. | Usar, copiar, modificar y comercializar. |
| **`HPND`** | Aviso de copyright y texto de la licencia. | Usar, copiar, modificar y comercializar. |
| **`LGPL-3.0-or-later`** | Aviso de licencia y texto de la licencia. | Usar y comercializar sin modificar la biblioteca; si se modifica, hay que publicar los cambios de esa biblioteca. |
| **`OFL-1.1`** | Aviso de copyright y licencia con la fuente. | Usar y embeber en la web, también con fines comerciales; no se vende la fuente por sí sola. |
| **`CC BY 4.0`** | Título, autor, fuente, licencia y cambios realizados. | Usar y adaptar con fines comerciales. |
| **`CC0-1.0`** | Nada. | Usar sin restricciones. |

---

## 4. Textos legales normalizados para publicación

### 4.1. Aviso público de software de terceros (Ruta `/licencias` y pie de página)

```markdown
## Atribución de software y recursos de terceros

MAHARent utiliza software y recursos de terceros con las siguientes licencias:

* **Licencia MIT:** Node.js, Express, Sass, Tailwind CSS, Mongoose, jsonwebtoken, bcrypt, multer, cors, helmet, express-rate-limit, morgan, Sentry, Jest, Supertest, three.js, PapaParse, ExcelJS, Rembg y TripoSR.
* **Licencia Apache 2.0:** Controlador de MongoDB para Node.js, sharp, `<model-viewer>`, Fuse.js, Lighthouse CI, Docker y Material Symbols.
* **Server Side Public License (SSPL) v1:** MongoDB.
* **Licencia BSD de 2 cláusulas:** Nginx.
* **Licencia LGPL 3.0 o posterior:** libvips (incluida en sharp).
* **SIL Open Font License 1.1:** Tipografías Plus Jakarta Sans e Inter.


# Recorte, escalado y exportación de recursos gráficos · MAHARent

En este documento explicamos cómo hemos preparado las imágenes, los gráficos vectoriales y el vídeo de MAHARent antes de usarlos en la web. En cada recurso hay tres pasos: lo **recortamos**, lo **escalamos** al tamaño que necesita y lo **exportamos** en el formato más adecuado.

Tareas relacionadas: #69 (imágenes ráster), #70 (SVG) y #71 (vídeo).

---

## 1. Resumen

| Recurso | Recorte | Escalado | Exportación |
|---|---|---|---|
| Fotos de vehículos | Rotación según EXIF y eliminación de metadatos | 3 tamaños: 2048, 1600 y 400 px, sin ampliar las fotos pequeñas | WebP (calidad 90, 80 y 75) |
| Logotipo | Eliminación del margen blanco | ×5 para vectorizar, luego escala libre con `viewBox` | SVG optimizado con SVGO (65 KB → 33 KB) |
| Iconos | Eliminación de `width`/`height`, metadatos y capas sobrantes | Con CSS (`1em` + `font-size`) | Un único sprite SVG (36 KB, ≈ 11 KB con gzip) |
| Vídeo de la landing | `object-fit: cover` adapta el encuadre al hueco | `width`/`height: 100%` | MP4 (H.264), sin sonido |

---

## 2. Imágenes ráster: fotos de vehículos (#69)

Cuando una empresa sube una foto, el backend la procesa con la librería **sharp** (Node.js) y nunca guarda el archivo tal como llega.

### Recorte y limpieza
- `rotate()` endereza la foto según la orientación que guarda la cámara, para que no salga tumbada.
- No se copian los metadatos (EXIF, GPS, modelo de cámara), así que la foto no revela dónde se hizo.

### Escalado
Cada foto genera **tres versiones**, siempre a partir del original:

| Variante | Uso | Tamaño máximo | Calidad WebP |
|---|---|---|---|
| `original` | Entrada para el modelo 3D (no se muestra) | 2048 px por el lado mayor | 90 |
| `publica` | Ficha y galería del vehículo, con marca de agua | 1600 px de ancho | 80 |
| `miniatura` | Listados y marketplace | 400 px de ancho | 75 |

- `withoutEnlargement: true`: una foto pequeña **no se amplía**, porque al ampliarla solo se vería borrosa.
- La marca de agua se escala al **20 % del ancho** de la foto, así queda proporcional en cualquier tamaño.

```js
sharp(buffer).rotate()
  .resize({ width: 1600, withoutEnlargement: true })
  .webp({ quality: 80 })
  .toBuffer();
```

### Exportación
- Todas las variantes se exportan en **WebP**: pesa menos que JPG y PNG con una calidad similar, y lo admiten todos los navegadores actuales.
- La imagen se comprime **una sola vez**: la marca de agua se añade antes de codificar y cada variante sale del original, nunca de otra ya comprimida. Así no se pierde calidad por recomprimir.
- En el HTML usamos `srcset` para que el navegador elija entre la miniatura y la pública según la pantalla, y `loading="lazy"` para que solo cargue las imágenes visibles.

**Ejemplo:** un JPEG de 4000 × 3000 px se convierte en tres WebP de 2048 × 1536, 1600 × 1200 y 400 × 300 px, todos sin metadatos.

---

## 3. Gráficos vectoriales: logotipo e iconos (#70)

### Logotipo: de PNG a SVG
El logo era un PNG de 512 × 226 px y se veía borroso en pantallas retina o al hacer zoom.

1. **Recorte:** quitamos el margen blanco sobrante con Pillow (Python).
2. **Escalado ×5** con interpolación Lanczos: con más píxeles, las curvas vectorizadas salen más suaves.
3. **Reducción a 5 colores** (los 4 de marca y el blanco): eliminamos los tonos intermedios del antialiasing. El primer intento sin este paso dio un SVG de 300 KB con más de 60 azules distintos.
4. **Vectorización** de cada color por separado con `vtracer`. El marco lo redibujamos a mano como un `<rect>`, porque vectorizado salía ondulado.
5. **Exportación** con SVGO: de 65 KB a **33 KB**.

```py
img = Image.open("logo.png").convert("RGB").crop((34, 37, 478, 189))
img = img.resize((img.width * 5, img.height * 5), Image.Resampling.LANCZOS)
```

### Iconos: de fuente externa a sprite SVG
- Sustituimos la fuente **Material Symbols** de Google Fonts por los SVG oficiales (licencia Apache 2.0): 96 iconos distintos, usados 250 veces en 6 páginas.
- **SVGO** elimina metadatos, comentarios, grupos innecesarios y los atributos `width`/`height`, y **conserva el `viewBox`**. Peso: de 41.718 a 36.356 bytes (−13 %).
- Un script (`npm run icons`) junta todos los iconos en un **único `sprite.svg`**, así la página hace una sola petición en lugar de 96.

### Escalado en los SVG
Un SVG no se escala cambiando sus píxeles: se escala con CSS, gracias al `viewBox`.

- Logo: `.header__logo` fija la altura y `width: auto` mantiene la proporción.
- Iconos: miden `1em × 1em`, así que su tamaño se controla con `font-size`, y `fill: currentColor` les da el color del texto.

---

## 4. Vídeo de la landing (#71)

- **Exportación:** MP4 con H.264, el formato más compatible entre navegadores y dispositivos.
- **Sin audio:** el vídeo se reproduce con `muted`, así que no hace falta pista de sonido, y quitarla reduce el peso.
- **Recorte y escalado en pantalla:**

```css
.hero__video {
  width: 100%;
  height: 100%;
  object-fit: cover; /* cubre el hueco sin deformar, recortando los bordes */
}
```

- `preload="metadata"`: al principio el navegador solo descarga la información del vídeo, no el vídeo entero.

---

## 5. Comprobaciones

- Fotos: pruebas con `node --test` que comprueban las medidas de las tres variantes, que no tengan EXIF y que las fotos pequeñas no se amplíen.
- Logo: nítido con el navegador al 300 %, solo usa los colores de marca y las letras con huecos (A, e, R…) se ven huecas.
- Iconos: revisados en las 6 páginas a 1440 px y 375 px, todos a su tamaño correcto y sin scroll horizontal.
- Vídeo: reproducción automática, adaptación responsive y comportamiento en distintos navegadores.

---

## 6. Conclusiones

- **Cada tipo de imagen tiene su formato:** WebP para fotografías, SVG para logos e iconos y MP4 para vídeo.
- **Nunca ampliamos un mapa de bits** para mostrarlo, porque solo se ve peor. Lo que tiene que verse grande y nítido se hace vectorial.
- **Se recorta y se limpia antes de exportar:** quitar márgenes, metadatos y colores sobrantes reduce mucho el peso (el logo pasó de 300 KB en el primer intento a 33 KB).
- **Se exporta una sola vez desde el original** para no perder calidad por recomprimir.


