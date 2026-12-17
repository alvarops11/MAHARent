# 4. ANÁLISIS DE REQUISITOS Y DISEÑO DE LA SOLUCIÓN

El presente capítulo recoge el trabajo del cuarto sprint del proyecto MAHARent, en el que el equipo pasa de la planificación a la ingeniería de la aplicación: primero fija con precisión qué debe hacer el sistema y bajo qué restricciones (apartado 4.1) y después define cómo lo hará (apartado 4.2). El apartado 4.3 resume la gestión del sprint. La estructura sigue el índice del *Statement of Work* del sprint 4, y cada apartado se corresponde con una o varias tareas de la épica #89, registradas en el tablero de GitHub Projects del equipo [1], [2].

## 4.1. Análisis de requisitos

En este apartado se fija qué tiene que hacer MAHARent y bajo qué restricciones, antes de diseñar cómo lo hará. El alcance es el **producto mínimo viable (MVP)**: un *marketplace* de renting con tres perfiles (invitado, cliente y empresa de renting). Lo que queda fuera del MVP (administración de la plataforma, trabajadores de empresa, 3D, asistente con IA, suscripciones, correo, mapas y PDF) se identifica como **ampliación** y no forma parte de los requisitos priorizados.

Todo lo que recoge este capítulo es **diseño**: ninguna de las piezas descritas está implementada todavía en el repositorio, salvo el frontend estático de los sprints 2 y 3. Cuando un elemento es una propuesta que el equipo aún debe confirmar, se indica expresamente.

### 4.1.1. Identificación de usuarios y perfiles

Los perfiles se definieron en la T-01 [2], que identifica siete roles. Para el MVP se agrupan en los tres perfiles que usan también la T-02 [3], la T-09 [10] y el diagrama de casos de uso [7]. Se emplea la nomenclatura del SOW (USR-XX para personas y SYS-XX para sistemas) con su equivalencia en la T-01.

**Tabla 4.1.** Perfiles y actores del MVP.

| ID | Perfil / actor | Tipo | Descripción y objetivos | Nivel de privilegios / alcance | Rol T-01 |
|---|---|---|---|---|---|
| USR-01 | Invitado (visitante) | Humano | Consulta el Marketplace y la ficha de los vehículos sin iniciar sesión; puede registrarse como cliente o como empresa | Solo lectura de recursos públicos (vehículos publicados) | ROL-01 |
| USR-02 | Cliente | Humano | Particular o profesional que solicita rentings, consulta sus contratos, pide cancelaciones anticipadas y gestiona su perfil | Lectura y escritura limitadas a sus propios recursos (`clienteId`) | ROL-02 |
| USR-03 | Empresa de renting | Humano | Registra y publica vehículos, gestiona su flota y su disponibilidad, acepta o rechaza solicitudes, formaliza contratos y resuelve cancelaciones | Lectura y escritura limitadas a los recursos de su empresa (`empresaId`) | ROL-03 |
| SYS-01 | Almacén de ficheros MinIO | Sistema | Guarda las fotografías de los vehículos y los logotipos de las empresas; la API es la única que accede a él | Acceso mediante clave de acceso y clave secreta (variables de entorno), sin acceso desde el navegador | — |

**Tabla 4.2.** Perfiles de la ampliación (fuera del MVP).

| ID | Perfil | Descripción | Rol T-01 |
|---|---|---|---|
| USR-04 | Gestor de flota | Trabajador de la empresa que gestiona vehículos y disponibilidad, sin acceso a clientes ni contratos | ROL-04 |
| USR-05 | Comercial | Trabajador de la empresa que gestiona solicitudes y contratos, sin editar vehículos | ROL-05 |
| USR-06 | Administrador de la plataforma | Aprueba altas de empresas, suspende cuentas y modera anuncios; con autenticación multifactor | ROL-06 |
| SYS-02 | Trabajador 3D | Proceso independiente que genera modelos 3D a partir de las fotos | — |

El administrador del servidor (ROL-07 de la T-01) no es un usuario de la aplicación: actúa sobre la infraestructura y no tiene permisos en la API. En el MVP, el administrador de la empresa (ROL-03) es la propia cuenta de empresa y el alta de empresa es directa, sin aprobación previa (T-08, D-12) [9].

### 4.1.2. Requisitos funcionales

El catálogo procede de la T-02 [3]: 23 requisitos agrupados en nueve módulos funcionales. Cada requisito es atómico, tiene un perfil responsable y un criterio de verificación.

**Tabla 4.3.** Requisitos funcionales del MVP.

| ID | Módulo | Descripción | Perfil(es) | Criterio de verificación |
|---|---|---|---|---|
| RF-01 | Autenticación | **Registro de cuentas.** El sistema deberá permitir el registro de nuevos clientes y empresas. Durante el registro se solicitarán los datos necesarios para crear la cuenta correspondiente. En el caso de las empresas, se incluirán el nombre comercial, CIF, logotipo y datos básicos de identificación. | USR-01 | Al introducir datos válidos y completar el registro, el sistema deberá crear la cuenta correspondiente. Si faltan campos obligatorios o se introducen datos no válidos, deberá impedir el registro e informar del error. |
| RF-02 | Autenticación | **Inicio de sesión.** El sistema deberá permitir a los clientes y empresas registrados iniciar sesión mediante sus credenciales. Tras una autenticación correcta, el sistema deberá identificar el perfil del usuario y proporcionar acceso a las funcionalidades correspondientes. | USR-02, USR-03 | Al introducir credenciales válidas, el usuario deberá acceder a su espacio correspondiente. Si las credenciales son incorrectas, el sistema deberá denegar el acceso. |
| RF-03 | Autenticación | **Cierre de sesión.** El sistema deberá permitir a los usuarios autenticados finalizar su sesión de forma segura, invalidando el acceso asociado a dicha sesión. | USR-02, USR-03 | Al ejecutar la acción de cierre de sesión, el usuario deberá dejar de tener acceso a las funcionalidades privadas y deberá ser redirigido a una zona pública o a la pantalla de inicio de sesión. |
| RF-04 | Gestión de usuarios y empresas | **Gestión de cuentas de usuario.** El sistema deberá permitir la creación y gestión de cuentas personales de clientes, almacenando sus datos identificativos y asociando cada cuenta con sus solicitudes y contratos de renting. | USR-02 | Al acceder a su cuenta, el cliente deberá poder consultar sus datos personales y comprobar que sus solicitudes y contratos están asociados correctamente a su usuario. |
| RF-05 | Gestión de usuarios y empresas | **Gestión de cuentas de empresa.** El sistema deberá permitir a las empresas registradas acceder a su espacio de gestión y mantener asociados sus datos identificativos con los vehículos, publicaciones, solicitudes y contratos que les correspondan. | USR-03 | Al acceder al panel de empresa, deberán mostrarse únicamente los vehículos, publicaciones, solicitudes y contratos asociados a dicha empresa. |
| RF-06 | Marketplace | **Consulta del catálogo de vehículos.** El sistema deberá mostrar un catálogo de vehículos publicados y disponibles para renting. Cada resultado deberá incluir información básica del vehículo, fotografías, precio mensual y empresa responsable de la publicación. | USR-01, USR-02 | Al acceder al Marketplace, deberán mostrarse los vehículos que tengan una publicación activa y disponibilidad para renting. Los vehículos no disponibles o sin publicar no deberán aparecer como disponibles. |
| RF-07 | Marketplace | **Filtrado de vehículos.** El sistema deberá permitir filtrar los vehículos del Marketplace mediante criterios relacionados con sus características y condiciones de renting, como el precio mensual, la disponibilidad y la duración del renting. | USR-01, USR-02 | Al aplicar uno o varios filtros, el sistema deberá mostrar únicamente los vehículos que cumplan los criterios seleccionados. Al eliminar los filtros, deberá recuperarse el catálogo correspondiente. |
| RF-08 | Marketplace | **Consulta de la ficha del vehículo.** El sistema deberá proporcionar una ficha individual para cada vehículo publicado, mostrando sus fotografías, información, descripción, precio mensual, disponibilidad y condiciones de renting. | USR-01, USR-02 | Al seleccionar un vehículo del catálogo, el sistema deberá mostrar su ficha con los datos correspondientes a dicho vehículo, sin mezclar información de otras publicaciones. |
| RF-09 | Publicación de vehículos | **Creación de vehículos.** El sistema deberá permitir a las empresas registrar nuevos vehículos dentro de su flota, introduciendo su información identificativa, descripción, fotografías, precio mensual, disponibilidad y duración del renting. | USR-03 | Al guardar un vehículo con los datos obligatorios correctamente cumplimentados, deberá quedar registrado y asociado a la empresa que lo ha creado. |
| RF-10 | Publicación de vehículos | **Publicación de vehículos en el Marketplace.** El sistema deberá permitir a las empresas publicar los vehículos registrados en su flota para que puedan ser consultados por los visitantes y clientes del Marketplace. | USR-03 | Cuando una empresa publique un vehículo correctamente registrado y disponible, este deberá aparecer en el Marketplace con su información correspondiente. |
| RF-11 | Publicación de vehículos | **Modificación y retirada de publicaciones.** El sistema deberá permitir a las empresas modificar la información de sus vehículos publicados y retirar sus publicaciones del Marketplace cuando lo consideren necesario. | USR-03 | Al modificar los datos de un vehículo, los cambios deberán reflejarse en su ficha. Al retirar una publicación, el vehículo deberá dejar de aparecer en el catálogo público. |
| RF-12 | Gestión de flotas | **Consulta de la flota de vehículos.** El sistema deberá proporcionar a cada empresa un listado de los vehículos registrados en su flota, permitiendo consultar su información y estado. | USR-03 | Al acceder al apartado de gestión de flotas, la empresa deberá visualizar todos los vehículos asociados a su cuenta, incluyendo su información y estado actual. |
| RF-13 | Gestión de flotas | **Actualización de la disponibilidad de los vehículos.** El sistema deberá permitir a las empresas actualizar la disponibilidad de sus vehículos para reflejar si pueden ofrecerse para un nuevo renting o si se encuentran ocupados. | USR-03 | Al modificar la disponibilidad de un vehículo, el nuevo estado deberá quedar registrado y reflejarse correctamente en el Marketplace cuando corresponda. |
| RF-14 | Gestión de solicitudes y contratos | **Solicitud de renting.** El sistema deberá permitir a los clientes registrados solicitar el renting de un vehículo publicado y disponible en el Marketplace. La solicitud deberá quedar asociada al cliente, al vehículo y a la empresa responsable. | USR-02 | Al enviar una solicitud válida, esta deberá quedar registrada y ser visible tanto para el cliente que la ha realizado como para la empresa responsable del vehículo. |
| RF-15 | Gestión de solicitudes y contratos | **Gestión de solicitudes de renting.** El sistema deberá permitir a las empresas consultar las solicitudes recibidas y gestionar su estado, pudiendo aceptarlas o rechazarlas. | USR-03 | Al modificar el estado de una solicitud, el cambio deberá quedar registrado y ser visible para el cliente correspondiente. Las solicitudes deberán estar asociadas a la empresa propietaria del vehículo solicitado. |
| RF-16 | Gestión de solicitudes y contratos | **Creación de contratos de renting.** El sistema deberá permitir registrar un contrato de renting a partir de una solicitud aceptada por la empresa. El contrato deberá quedar asociado al cliente, al vehículo y a la empresa, incluyendo las condiciones acordadas, la fecha de inicio, la duración y el estado del renting. | USR-03 | Al formalizar una solicitud aceptada, el sistema deberá crear un registro de contrato con sus datos correspondientes y establecer la relación entre el cliente, el vehículo y la empresa. |
| RF-17 | Gestión de solicitudes y contratos | **Consulta de contratos de renting.** El sistema deberá permitir a los clientes consultar sus contratos de renting y a las empresas consultar los contratos correspondientes a los vehículos de su flota. | USR-02, USR-03 | Cada perfil deberá visualizar únicamente los contratos asociados a su cuenta o empresa, mostrando la información y el estado de cada renting. |
| RF-18 | Seguimiento del renting | **Cálculo de los días de renting.** El sistema deberá calcular automáticamente los días transcurridos desde la fecha de inicio de cada renting activo hasta la fecha actual. | Sistema (consultan USR-02 y USR-03) | Al consultar un renting activo, el sistema deberá mostrar el número de días transcurridos, calculado a partir de su fecha de inicio y la fecha actual. |
| RF-19 | Seguimiento del renting | **Consulta del estado y duración del renting.** El sistema deberá permitir consultar el estado de cada renting y su duración, mostrando la información correspondiente tanto al cliente como a la empresa responsable. | USR-02, USR-03 | Al acceder a los detalles de un renting, deberán mostrarse su estado, fecha de inicio, duración acordada y días transcurridos, coincidiendo con los datos almacenados. |
| RF-20 | Cancelación anticipada | **Solicitud de cancelación anticipada.** El sistema deberá permitir a los clientes solicitar la cancelación anticipada de un contrato de renting que se encuentre activo. La solicitud deberá quedar asociada al contrato correspondiente. | USR-02 | Al solicitar la cancelación de un contrato activo, el sistema deberá registrar la petición y permitir que el cliente consulte su estado. No deberá permitirse solicitar la cancelación de un contrato que no esté activo. |
| RF-21 | Cancelación anticipada | **Gestión de solicitudes de cancelación.** El sistema deberá permitir a las empresas consultar y gestionar las solicitudes de cancelación anticipada recibidas, pudiendo aceptar o rechazar cada solicitud. | USR-03 | Al aceptar o rechazar una solicitud, el sistema deberá actualizar su estado y reflejar el resultado en la cuenta del cliente y en la gestión del contrato correspondiente. |
| RF-22 | Gestión de perfiles | **Consulta de información del perfil.** El sistema deberá permitir a los clientes y empresas consultar la información almacenada en sus perfiles. | USR-02, USR-03 | Al acceder al apartado de perfil, cada usuario deberá visualizar los datos asociados a su propia cuenta o empresa. |
| RF-23 | Gestión de perfiles | **Modificación de información del perfil.** El sistema deberá permitir a los clientes modificar sus datos personales y a las empresas modificar los datos básicos de su organización, incluyendo el nombre comercial, logotipo y demás información editable. | USR-02, USR-03 | Al modificar y guardar información válida, los nuevos datos deberán almacenarse y mostrarse correctamente al volver a consultar el perfil. |

La T-02 establece además dos límites de alcance que afectan a todo el catálogo: MAHARent **no incorpora pasarela de pago** ni gestiona transacciones bancarias, y cada empresa solo puede gestionar sus propios vehículos, solicitudes y contratos.

### 4.1.3. Requisitos no funcionales

Los atributos de calidad proceden de la T-03 [4]: 36 requisitos en seis categorías, cada uno con su umbral o condición medible y su método de comprobación.

**Tabla 4.4.** Requisitos no funcionales.

| ID | Categoría | Requisito y métrica o umbral | Método de comprobación |
|---|---|---|---|
| RNF-01 | Rendimiento | **Tiempo de carga inicial.** La página principal deberá cargar en menos de 3 segundos en condiciones de conexión habituales. | Lighthouse y herramientas de desarrollo del navegador. |
| RNF-02 | Rendimiento | **Tiempo de respuesta.** Las operaciones habituales de consulta deberán responder en menos de 2 segundos. | Medición de peticiones HTTP desde las herramientas de red. |
| RNF-03 | Rendimiento | **Carga de vehículos.** El catálogo deberá mostrar los primeros resultados en menos de 3 segundos. | Pruebas de carga y medición de tiempos de respuesta. |
| RNF-04 | Rendimiento | **Optimización de imágenes.** Las imágenes deberán estar optimizadas para reducir el consumo de ancho de banda sin perder calidad visual significativa. | Inspección del peso y formato de las imágenes y análisis con Lighthouse. |
| RNF-05 | Rendimiento | **Rendimiento visual.** La aplicación deberá alcanzar LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1. | Lighthouse y PageSpeed Insights. |
| RNF-06 | Seguridad | **Comunicaciones seguras.** Toda comunicación deberá realizarse mediante HTTPS utilizando TLS 1.2 o superior. | Comprobación del certificado SSL/TLS. |
| RNF-07 | Seguridad | **Almacenamiento de contraseñas.** Las contraseñas nunca deberán almacenarse en texto plano. Se utilizará un algoritmo seguro como bcrypt o Argon2. | Inspección de los datos almacenados en la base de datos. |
| RNF-08 | Seguridad | **Control de acceso.** Los usuarios únicamente podrán acceder a los recursos correspondientes a sus permisos y roles. | Pruebas con diferentes cuentas y roles. |
| RNF-09 | Seguridad | **Protección de datos.** Los datos personales y empresariales deberán estar protegidos frente a accesos no autorizados. | Pruebas de autorización y revisión de la API. |
| RNF-10 | Seguridad | **Validación de datos.** Los datos recibidos desde formularios y peticiones deberán validarse tanto en el cliente como en el servidor. | Pruebas con datos incorrectos, incompletos o maliciosos. |
| RNF-11 | Seguridad | **Gestión de sesiones.** Las sesiones deberán gestionarse de forma segura, estableciendo mecanismos de expiración y cierre de sesión. En el diseño se concreta con un JWT de acceso de 15 minutos y un token de renovación de 7 días (apartado 4.2.4.1). | Comprobación de cookies y expiración de sesiones. |
| RNF-12 | Seguridad | **Protección frente a vulnerabilidades.** La aplicación deberá prevenir vulnerabilidades habituales como XSS, inyección de consultas (NoSQL, al usar MongoDB) y CSRF cuando corresponda. | Análisis de seguridad y pruebas de penetración. |
| RNF-13 | Usabilidad y accesibilidad | **Facilidad de navegación.** Las funcionalidades principales deberán ser accesibles mediante una navegación clara e intuitiva. | Pruebas de usabilidad con usuarios. |
| RNF-14 | Usabilidad y accesibilidad | **Consistencia visual.** Los botones, formularios, menús y componentes deberán mantener una apariencia y comportamiento coherentes. | Revisión visual de las diferentes pantallas. |
| RNF-15 | Usabilidad y accesibilidad | **Accesibilidad web.** La aplicación deberá cumplir el nivel AA de las pautas WCAG 2.2. | WAVE, axe DevTools y Lighthouse. |
| RNF-16 | Usabilidad y accesibilidad | **Navegación mediante teclado.** Todas las funcionalidades principales deberán poder utilizarse sin necesidad de ratón. | Pruebas utilizando exclusivamente el teclado. |
| RNF-17 | Usabilidad y accesibilidad | **Contraste de colores.** El texto normal deberá alcanzar un contraste mínimo de 4,5:1 y el texto grande de 3:1. | Herramientas de análisis de contraste. |
| RNF-18 | Usabilidad y accesibilidad | **Formularios accesibles.** Los formularios deberán disponer de etiquetas identificativas y mensajes de error comprensibles. | Revisión de formularios y herramientas de accesibilidad. |
| RNF-19 | Usabilidad y accesibilidad | **Identificación de elementos.** Las imágenes informativas deberán disponer de textos alternativos y los elementos interactivos deberán tener nombres accesibles. | Inspección del HTML y análisis mediante axe DevTools. |
| RNF-20 | Diseño responsive | **Adaptación a dispositivos móviles.** La aplicación deberá funcionar correctamente en pantallas desde 360 píxeles de ancho. | Emulación y pruebas en dispositivos móviles reales. |
| RNF-21 | Diseño responsive | **Adaptación a tablets.** La interfaz deberá adaptarse a resoluciones comprendidas entre 768 y 1024 píxeles de ancho. | Pruebas en diferentes resoluciones. |
| RNF-22 | Diseño responsive | **Adaptación a escritorio.** La aplicación deberá visualizarse correctamente en resoluciones desde 1024 píxeles de ancho. | Pruebas en monitores y resoluciones de escritorio. |
| RNF-23 | Diseño responsive | **Ausencia de desplazamiento horizontal.** Las páginas deberán evitar el desplazamiento horizontal no justificado por componentes específicos. | Inspección visual y pruebas responsive. |
| RNF-24 | Diseño responsive | **Adaptación de componentes.** Los menús, formularios, tarjetas y listados de vehículos deberán reorganizarse según el tamaño de pantalla. | Comprobación en móviles, tablets y escritorio. |
| RNF-25 | Compatibilidad | **Compatibilidad con Google Chrome.** Funcionamiento correcto en las dos últimas versiones estables. | Pruebas funcionales y visuales en Chrome. |
| RNF-26 | Compatibilidad | **Compatibilidad con Mozilla Firefox.** Funcionamiento correcto en las dos últimas versiones estables. | Pruebas funcionales y visuales en Firefox. |
| RNF-27 | Compatibilidad | **Compatibilidad con Microsoft Edge.** Funcionamiento correcto en las dos últimas versiones estables. | Pruebas funcionales y visuales en Edge. |
| RNF-28 | Compatibilidad | **Compatibilidad con Safari.** Funcionamiento correcto en las dos últimas versiones estables. | Pruebas funcionales y visuales en Safari. |
| RNF-29 | Compatibilidad | **Compatibilidad entre navegadores.** Las funcionalidades principales deberán presentar un comportamiento equivalente en todos los navegadores contemplados. | Ejecución de pruebas funcionales en cada navegador. |
| RNF-30 | Mantenibilidad | **Organización del código.** El código deberá estar organizado en carpetas y módulos según sus responsabilidades. | Inspección de la estructura del proyecto. |
| RNF-31 | Mantenibilidad | **Legibilidad del código.** El código deberá seguir convenciones de nomenclatura y formato coherentes. | Revisión del código y análisis mediante herramientas de linting. |
| RNF-32 | Mantenibilidad | **Reutilización de componentes.** Los elementos comunes de la interfaz deberán desarrollarse como componentes reutilizables cuando sea posible. | Revisión de la estructura y los componentes implementados. |
| RNF-33 | Mantenibilidad | **Separación de responsabilidades.** La lógica de negocio, el acceso a datos y la presentación deberán mantenerse separados. | Inspección de la arquitectura y organización del código. |
| RNF-34 | Mantenibilidad | **Control de versiones.** El código fuente deberá mantenerse en un repositorio Git. | Comprobación del repositorio y del historial de commits. |
| RNF-35 | Mantenibilidad | **Documentación técnica.** Las partes principales del proyecto deberán disponer de documentación que facilite su comprensión y mantenimiento. | Revisión de la documentación del repositorio. |
| RNF-36 | Mantenibilidad | **Gestión de dependencias.** Las dependencias deberán estar declaradas y controladas mediante el gestor de paquetes correspondiente. | Inspección de los archivos de configuración y dependencias. |

La protección frente a la inyección de consultas en MongoDB (inyección NoSQL) se detalla en el apartado 4.2.4.3.

### 4.1.4. Reglas de negocio

Las reglas de negocio proceden de dos tareas. Las RN-01 a RN-09 son las de la T-05 [5], que ya usan las historias de usuario y la matriz de trazabilidad. La T-04 [6] añadió nuevas reglas con otra numeración; de ellas se incorporan solo las **compatibles** con las decisiones previas del equipo, renumeradas como RN-10 a RN-15 para no duplicar identificadores. No se incorporan las partes de la T-04 que contradicen el diseño ya cerrado: el estado «Pendiente» del contrato (en MAHARent, ese papel lo cumple la solicitud aceptada), los estados de vehículo «Reservado» y «En mantenimiento», y la modificación de contratos ya formalizados.

**Tabla 4.5.** Reglas de negocio.

| ID | Nombre | Descripción de la restricción o política | Requisitos asociados | Origen |
|---|---|---|---|---|
| RN-01 | Unicidad de cuenta | Las cuentas de usuario y empresa deberán ser únicas según los identificadores establecidos, como el correo electrónico y el CIF. | RF-01, RF-04, RF-05, RF-23 | T-05 |
| RN-02 | Acceso autenticado | El acceso a las funcionalidades privadas requerirá una sesión autenticada. | RF-02, RF-03, RF-14, RF-22, RF-23 | T-05 |
| RN-03 | Aislamiento por empresa | Cada empresa solo podrá gestionar sus propios datos, vehículos, publicaciones y solicitudes. | RF-04, RF-05, RF-09, RF-10, RF-11, RF-12, RF-15, RF-16, RF-17, RF-21 | T-05 |
| RN-04 | Visibilidad en el Marketplace | En el Marketplace solo se mostrarán como disponibles los vehículos publicados que cumplan las condiciones de disponibilidad. | RF-06, RF-07, RF-08, RF-10, RF-11, RF-13, RF-14 | T-05 |
| RN-05 | Vehículo con empresa responsable | Cada vehículo deberá estar asociado a una empresa responsable de su gestión. | RF-09, RF-10, RF-12, RF-13, RF-15, RF-16 | T-05 |
| RN-06 | Vínculos del contrato | Los contratos deberán estar vinculados a un cliente, una empresa y un vehículo. | RF-14, RF-15, RF-16, RF-17, RF-18, RF-19, RF-20, RF-21 | T-05 |
| RN-07 | Confidencialidad de los contratos | Los usuarios solo podrán consultar la información privada de los contratos en los que estén autorizados. | RF-17, RF-19, RF-20, RF-22, RF-23 | T-05 |
| RN-08 | Cálculo de la duración | La duración del renting se calculará a partir de las fechas registradas en el contrato. | RF-18, RF-19 | T-05 |
| RN-09 | Registro de la cancelación anticipada | La cancelación anticipada deberá solicitarse sobre un contrato válido y quedará registrada para su gestión por la empresa. | RF-20, RF-21 | T-05 |
| RN-10 | Condiciones para publicar | Solo se publican vehículos registrados en la flota de una empresa, con la información obligatoria completa y disponibles (`disponibilidad: disponible`). Los vehículos ocupados o no publicados no aparecen como disponibles en el Marketplace | RF-06, RF-09, RF-10 | T-04 (RN-06) |
| RN-11 | Transiciones del contrato | El contrato nace **activo** desde una solicitud aceptada. Un contrato activo pasa a **finalizado** al llegar a su fecha de fin, o a **cancelado** cuando la empresa acepta una cancelación anticipada. Un contrato finalizado o cancelado no vuelve a activo | RF-15, RF-16, RF-19, RF-21 | T-04 (RN-09), adaptada a los estados del equipo |
| RN-12 | Fin del cómputo de duración | Los días de renting se cuentan mientras el contrato está activo y se detienen al finalizar o cancelarse; el último valor se conserva para consultas posteriores | RF-18, RF-19 | T-04 (RN-12) |
| RN-13 | Efectos de la cancelación anticipada | La empresa responsable acepta o rechaza la solicitud. Mientras está pendiente, el contrato sigue activo. Si se acepta, el contrato pasa a cancelado y se detiene el cómputo; si se rechaza, sigue activo. El estado de la solicitud se gestiona aparte del contrato | RF-16, RF-19, RF-20, RF-21 | T-04 (RN-14) |
| RN-14 | Conservación del historial | Los contratos finalizados o cancelados se conservan seis años, solo con la información necesaria para acreditarlos y respetando la minimización de datos | RF-16, RF-17 | T-04 (RN-18) |
| RN-15 | Consulta del historial | Clientes y empresas consultan sus contratos anteriores, separados de los activos; cada uno solo ve los suyos y el historial no se modifica | RF-17, RF-19 | T-04 (RN-19) |

### 4.1.5. Historias de usuario y casos de uso

Las 23 historias de usuario proceden de la T-05 [5]; hay una por requisito funcional. Se redactan con la plantilla «Como… quiero… para…» y se comprueban con los criterios INVEST (Tabla 4.6). Sus dos escenarios (camino feliz y error) se expresan en formato **Gherkin** (*Dado / Cuando / Entonces*), el lenguaje del desarrollo guiado por el comportamiento (BDD) que permite que negocio, calidad y desarrollo compartan los mismos criterios de aceptación y, más adelante, automatizarlos como pruebas [22].

**Tabla 4.6.** Comprobación de los criterios INVEST.

| Criterio | Cómo lo cumplen las historias de MAHARent |
|---|---|
| Independiente | Cada historia representa una operación concreta que se puede desarrollar por separado |
| Negociable | Describen la necesidad y dejan abiertos los detalles de implementación |
| Valiosa | Todas aportan valor a un perfil: invitado, cliente o empresa |
| Estimable | Están delimitadas por un único requisito funcional |
| Pequeña | Cada una cabe holgadamente en un sprint |
| Comprobable | Cada una tiene dos escenarios verificables y un caso de prueba previsto (CP-XX) |

#### 4.1.5.1. Historias de usuario

**HU-01 — Registro de usuario** (Invitado; prioridad Must)

- **Descripción:** Como visitante, quiero registrarme como cliente, para poder acceder a las funcionalidades privadas de MAHARent.
- **Escenario 1 (camino feliz):** *Dado* que el visitante está en el formulario de registro de cliente, *cuando* introduce datos válidos y un correo que no está registrado, *entonces* se crea su cuenta de cliente.
- **Escenario 2 (error o borde):** *Dado* que el correo ya está registrado o algún dato no es válido, *cuando* envía el formulario, *entonces* se muestra el error en el campo afectado y no se crea la cuenta.
- **Requisitos vinculados:** RF-01, RF-04 · RN-01 · RNF-06, RNF-13.

**HU-02 — Inicio de sesión** (Cliente / Empresa; prioridad Must)

- **Descripción:** Como usuario registrado, quiero iniciar sesión, para acceder a las funcionalidades correspondientes a mi cuenta.
- **Escenario 1 (camino feliz):** *Dado* que el usuario tiene una cuenta registrada, *cuando* introduce su correo y su contraseña correctos, *entonces* accede al área de su perfil (cliente o empresa).
- **Escenario 2 (error o borde):** *Dado* que las credenciales son incorrectas, *cuando* intenta iniciar sesión, *entonces* se deniega el acceso con un mensaje genérico.
- **Requisitos vinculados:** RF-02 · RN-02 · RNF-06, RNF-07.

**HU-03 — Cierre de sesión** (Cliente / Empresa; prioridad Must)

- **Descripción:** Como usuario autenticado, quiero cerrar mi sesión, para evitar que otras personas accedan a mi cuenta.
- **Escenario 1 (camino feliz):** *Dado* que el usuario ha iniciado sesión, *cuando* pulsa «Cerrar sesión», *entonces* la sesión termina y vuelve a una página pública.
- **Escenario 2 (error o borde):** *Dado* que el usuario ha cerrado sesión, *cuando* intenta abrir una ruta privada, *entonces* el sistema le pide autenticarse.
- **Requisitos vinculados:** RF-03 · RN-02 · RNF-06.

**HU-04 — Gestión de cuenta de cliente** (Cliente; prioridad Should)

- **Descripción:** Como cliente, quiero disponer de una cuenta personal, para utilizar los servicios de MAHARent y gestionar mis operaciones.
- **Escenario 1 (camino feliz):** *Dado* que el cliente ha iniciado sesión, *cuando* abre su cuenta, *entonces* ve sus datos y sus solicitudes y contratos asociados.
- **Escenario 2 (error o borde):** *Dado* que el cliente intenta abrir una cuenta ajena o inexistente, *cuando* hace la petición, *entonces* el sistema deniega la operación.
- **Requisitos vinculados:** RF-04 · RN-01, RN-03 · RNF-06, RNF-30.

**HU-05 — Gestión de cuenta de empresa** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero disponer de una cuenta empresarial, para gestionar mis vehículos y operaciones dentro de MAHARent.
- **Escenario 1 (camino feliz):** *Dado* que una empresa no registrada está en el formulario de alta, *cuando* completa los datos obligatorios con un CIF y un correo no registrados, *entonces* se crea la cuenta y puede entrar en su espacio de gestión.
- **Escenario 2 (error o borde):** *Dado* que el CIF o el correo ya existen o los datos son incorrectos, *cuando* envía el formulario, *entonces* el sistema rechaza el registro e indica el motivo.
- **Requisitos vinculados:** RF-05 · RN-01, RN-03 · RNF-06, RNF-13.

**HU-06 — Consulta del catálogo de vehículos** (Invitado / Cliente; prioridad Must)

- **Descripción:** Como visitante o cliente, quiero consultar los vehículos publicados, para conocer las opciones de renting disponibles.
- **Escenario 1 (camino feliz):** *Dado* que hay vehículos publicados y disponibles, *cuando* el usuario abre el Marketplace, *entonces* ve el catálogo con la información principal de cada vehículo.
- **Escenario 2 (error o borde):** *Dado* que no hay vehículos publicados, *cuando* el usuario abre el Marketplace, *entonces* se muestra un mensaje de que no hay resultados.
- **Requisitos vinculados:** RF-06 · RN-04, RN-10 · RNF-01, RNF-13, RNF-20.

**HU-07 — Filtrado de vehículos** (Invitado / Cliente; prioridad Could)

- **Descripción:** Como usuario del Marketplace, quiero filtrar los vehículos, para encontrar aquellos que se ajusten a mis necesidades.
- **Escenario 1 (camino feliz):** *Dado* que el usuario está en el Marketplace, *cuando* aplica uno o varios filtros, *entonces* solo ve los vehículos que cumplen los criterios.
- **Escenario 2 (error o borde):** *Dado* que ningún vehículo cumple los filtros, *cuando* aplica los filtros, *entonces* se informa de que no hay resultados.
- **Requisitos vinculados:** RF-07 · RN-04 · RNF-01, RNF-13.

**HU-08 — Consulta de la ficha de vehículo** (Invitado / Cliente; prioridad Must)

- **Descripción:** Como usuario del Marketplace, quiero consultar la ficha de un vehículo, para conocer sus características y condiciones de renting.
- **Escenario 1 (camino feliz):** *Dado* que el usuario está en el catálogo, *cuando* selecciona un vehículo, *entonces* ve su ficha con datos, imágenes, descripción, precio y disponibilidad.
- **Escenario 2 (error o borde):** *Dado* que el vehículo no existe o se ha retirado, *cuando* intenta abrir su ficha, *entonces* se informa de que no está disponible.
- **Requisitos vinculados:** RF-08 · RN-04 · RNF-13, RNF-20.

**HU-09 — Creación de vehículos** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero registrar vehículos en mi flota, para poder gestionarlos y publicarlos en MAHARent.
- **Escenario 1 (camino feliz):** *Dado* que la empresa ha iniciado sesión y está en su flota, *cuando* guarda un vehículo con los datos obligatorios correctos, *entonces* el vehículo queda registrado en su flota.
- **Escenario 2 (error o borde):** *Dado* que faltan datos obligatorios o tienen valores incorrectos, *cuando* intenta guardar, *entonces* el sistema impide guardarlo y señala los campos.
- **Requisitos vinculados:** RF-09, RF-12 · RN-03, RN-05, RN-10 · RNF-13, RNF-30.

**HU-10 — Publicación de vehículos** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero publicar un vehículo de mi flota, para que los clientes puedan encontrarlo en el Marketplace.
- **Escenario 1 (camino feliz):** *Dado* que la empresa tiene un vehículo registrado y disponible, *cuando* lo publica, *entonces* aparece en el Marketplace.
- **Escenario 2 (error o borde):** *Dado* que el vehículo no cumple las condiciones o pertenece a otra empresa, *cuando* intenta publicarlo, *entonces* el sistema impide la publicación.
- **Requisitos vinculados:** RF-10 · RN-03, RN-04, RN-05, RN-10 · RNF-01, RNF-06.

**HU-11 — Modificación y retirada de publicaciones** (Empresa; prioridad Should)

- **Descripción:** Como empresa de renting, quiero modificar o retirar mis publicaciones, para mantener actualizada la oferta de vehículos.
- **Escenario 1 (camino feliz):** *Dado* que la empresa tiene un vehículo publicado, *cuando* modifica sus datos o retira la publicación, *entonces* el Marketplace refleja el cambio.
- **Escenario 2 (error o borde):** *Dado* que la publicación es ajena o no existe, *cuando* intenta modificarla, *entonces* la operación se rechaza.
- **Requisitos vinculados:** RF-11 · RN-03, RN-04 · RNF-06, RNF-30.

**HU-12 — Consulta de la flota** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero consultar los vehículos de mi flota, para conocer su estado y gestionar su información.
- **Escenario 1 (camino feliz):** *Dado* que la empresa ha iniciado sesión, *cuando* abre su flota, *entonces* ve solo sus vehículos con su estado.
- **Escenario 2 (error o borde):** *Dado* que la empresa no tiene vehículos, *cuando* abre su flota, *entonces* se muestra un estado vacío informativo.
- **Requisitos vinculados:** RF-12 · RN-03, RN-05 · RNF-06, RNF-13.

**HU-13 — Gestión de disponibilidad** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero gestionar la disponibilidad de mis vehículos, para evitar que se soliciten vehículos que no puedan contratarse.
- **Escenario 1 (camino feliz):** *Dado* que la empresa tiene un vehículo sin renting activo, *cuando* cambia su disponibilidad, *entonces* el Marketplace muestra el nuevo estado.
- **Escenario 2 (error o borde):** *Dado* que el vehículo tiene un renting activo, *cuando* intenta marcarlo como disponible, *entonces* el sistema rechaza el cambio.
- **Requisitos vinculados:** RF-13 · RN-04, RN-05 · RNF-01, RNF-06.

**HU-14 — Solicitud de renting** (Cliente; prioridad Must)

- **Descripción:** Como cliente, quiero solicitar el renting de un vehículo publicado, para iniciar el proceso de contratación.
- **Escenario 1 (camino feliz):** *Dado* que el cliente ha iniciado sesión y el vehículo está publicado y disponible, *cuando* solicita el renting, *entonces* la solicitud queda registrada y recibe confirmación.
- **Escenario 2 (error o borde):** *Dado* que el vehículo ya no está disponible o el usuario no tiene sesión, *cuando* envía la solicitud, *entonces* el sistema no la registra e informa del motivo.
- **Requisitos vinculados:** RF-14 · RN-02, RN-04, RN-06 · RNF-06, RNF-13.

**HU-15 — Gestión de solicitudes de renting** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero consultar y gestionar las solicitudes recibidas, para decidir cuáles pueden continuar el proceso de contratación.
- **Escenario 1 (camino feliz):** *Dado* que la empresa tiene solicitudes pendientes de sus vehículos, *cuando* acepta o rechaza una, *entonces* la solicitud cambia de estado y el cliente lo ve.
- **Escenario 2 (error o borde):** *Dado* que la solicitud es de otra empresa o no existe, *cuando* intenta gestionarla, *entonces* el sistema deniega la operación.
- **Requisitos vinculados:** RF-15 · RN-03, RN-05, RN-06, RN-11 · RNF-06, RNF-13.

**HU-16 — Creación de contratos de renting** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero generar un contrato a partir de una solicitud aceptada, para formalizar el renting del vehículo con el cliente.
- **Escenario 1 (camino feliz):** *Dado* que la empresa tiene una solicitud aceptada, *cuando* formaliza el contrato, *entonces* se registra el contrato vinculado al cliente, al vehículo y a la empresa.
- **Escenario 2 (error o borde):** *Dado* que la solicitud no está aceptada o el vehículo no cumple las condiciones, *cuando* intenta crear el contrato, *entonces* el sistema lo impide.
- **Requisitos vinculados:** RF-16 · RN-03, RN-05, RN-06, RN-11, RN-13, RN-14 · RNF-06, RNF-30.

**HU-17 — Consulta de contratos** (Cliente / Empresa; prioridad Must)

- **Descripción:** Como cliente o empresa, quiero consultar los contratos de renting relacionados con mi cuenta, para conocer sus condiciones y estado.
- **Escenario 1 (camino feliz):** *Dado* que el usuario tiene contratos asociados, *cuando* abre «Mis contratos», *entonces* ve solo los contratos en los que participa.
- **Escenario 2 (error o borde):** *Dado* que el usuario intenta abrir un contrato ajeno o inexistente, *cuando* hace la petición, *entonces* el sistema deniega el acceso.
- **Requisitos vinculados:** RF-17 · RN-03, RN-06, RN-07, RN-14, RN-15 · RNF-06, RNF-13.

**HU-18 — Cálculo de días de renting** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero que se calcule la duración de cada renting, para conocer cuántos días lleva contratado un vehículo.
- **Escenario 1 (camino feliz):** *Dado* que la empresa tiene un renting activo con fecha de inicio válida, *cuando* consulta el contrato, *entonces* ve los días transcurridos calculados correctamente.
- **Escenario 2 (error o borde):** *Dado* que el contrato no tiene una fecha válida, *cuando* consulta el contrato, *entonces* no se muestra un cálculo incorrecto y se señala la incidencia.
- **Requisitos vinculados:** RF-18 · RN-06, RN-08, RN-12 · RNF-01, RNF-30.

**HU-19 — Consulta del estado y duración del renting** (Cliente / Empresa; prioridad Must)

- **Descripción:** Como cliente o empresa, quiero consultar el estado y la duración de un renting, para conocer su situación actual.
- **Escenario 1 (camino feliz):** *Dado* que el usuario participa en un renting, *cuando* consulta su detalle, *entonces* ve el estado, la fecha de inicio, la duración y los días transcurridos.
- **Escenario 2 (error o borde):** *Dado* que el renting no existe o el usuario no tiene permiso, *cuando* intenta consultarlo, *entonces* el sistema deniega la consulta.
- **Requisitos vinculados:** RF-19 · RN-06, RN-07, RN-08, RN-11, RN-12, RN-13, RN-15 · RNF-01, RNF-06.

**HU-20 — Solicitud de cancelación anticipada** (Cliente; prioridad Must)

- **Descripción:** Como cliente, quiero solicitar la cancelación anticipada de mi renting, para comunicar a la empresa mi intención de finalizarlo antes de tiempo.
- **Escenario 1 (camino feliz):** *Dado* que el cliente tiene un contrato activo propio, *cuando* solicita la cancelación anticipada, *entonces* la solicitud queda registrada y recibe confirmación.
- **Escenario 2 (error o borde):** *Dado* que el contrato no está activo o no es suyo, *cuando* solicita la cancelación, *entonces* el sistema rechaza la solicitud.
- **Requisitos vinculados:** RF-20 · RN-06, RN-07, RN-09, RN-13 · RNF-06, RNF-13.

**HU-21 — Gestión de solicitudes de cancelación** (Empresa; prioridad Must)

- **Descripción:** Como empresa de renting, quiero consultar y gestionar las solicitudes de cancelación anticipada, para revisar las peticiones de mis clientes.
- **Escenario 1 (camino feliz):** *Dado* que la empresa tiene una solicitud de cancelación pendiente de un contrato suyo, *cuando* la acepta o la rechaza, *entonces* se registra la decisión y el cliente la ve.
- **Escenario 2 (error o borde):** *Dado* que la solicitud no existe o es de otra empresa, *cuando* intenta gestionarla, *entonces* el sistema lo impide.
- **Requisitos vinculados:** RF-21 · RN-03, RN-06, RN-09, RN-11, RN-13 · RNF-06, RNF-13.

**HU-22 — Consulta del perfil** (Cliente / Empresa; prioridad Should)

- **Descripción:** Como usuario registrado, quiero consultar los datos de mi perfil, para comprobar la información asociada a mi cuenta.
- **Escenario 1 (camino feliz):** *Dado* que el usuario ha iniciado sesión, *cuando* abre su perfil, *entonces* ve los datos de su cuenta o de su empresa.
- **Escenario 2 (error o borde):** *Dado* que no hay una sesión válida, *cuando* intenta abrir el perfil, *entonces* el sistema le pide iniciar sesión.
- **Requisitos vinculados:** RF-22 · RN-02, RN-07 · RNF-06, RNF-13.

**HU-23 — Modificación del perfil** (Cliente / Empresa; prioridad Should)

- **Descripción:** Como usuario registrado, quiero modificar los datos permitidos de mi perfil, para mantener actualizada mi información personal o empresarial.
- **Escenario 1 (camino feliz):** *Dado* que el usuario está en su perfil, *cuando* guarda cambios válidos, *entonces* los nuevos datos se guardan y se muestran.
- **Escenario 2 (error o borde):** *Dado* que los datos no son válidos o la cuenta es ajena, *cuando* intenta guardar, *entonces* el cambio se rechaza y se conserva lo escrito.
- **Requisitos vinculados:** RF-23 · RN-01, RN-02, RN-07 · RNF-06, RNF-13.

Como ejemplo de cómo se escribirían estos escenarios en un fichero `.feature` para automatizarlos, la HU-14 quedaría así:

```gherkin
# language: es
Característica: Solicitud de renting (HU-14)

  Escenario: El cliente solicita un vehículo disponible
    Dado que el cliente ha iniciado sesión
    Y el vehículo está publicado y disponible
    Cuando solicita el renting del vehículo
    Entonces la solicitud queda registrada en estado "pendiente"
    Y el cliente recibe la confirmación

  Escenario: El vehículo ya no está disponible
    Dado que el cliente ha iniciado sesión
    Y el vehículo está ocupado
    Cuando solicita el renting del vehículo
    Entonces la solicitud no se registra
    Y se muestra un mensaje que explica el motivo
```

#### 4.1.5.2. Diagrama UML de casos de uso

El diagrama de casos de uso de la T-06 [7] representa el MVP con tres actores (Invitado, Cliente y Empresa de renting) dentro del límite del sistema. Usa tres relaciones UML: «include» (calcular los días de renting forma parte siempre de consultar el estado del renting), «extend» (filtrar amplía consultar el catálogo; crear el contrato amplía gestionar las solicitudes) y generalización en el diagrama de la ampliación. Los diagramas están exportados en SVG y PNG con su `.drawio` editable.

![Figura 4.1. Diagrama UML de casos de uso del MVP](img/T-06-casos-de-uso-mvp.png)

**Figura 4.1.** Diagrama UML de casos de uso del MVP (T-06).

**Tabla 4.7.** Casos de uso por actor.

| Actor | Casos de uso (HU) |
|---|---|
| Invitado | Registrarse (HU-01, HU-05) · Consultar catálogo (HU-06) · Consultar ficha del vehículo (HU-08) |
| Cliente | Iniciar y cerrar sesión (HU-02, HU-03) · Consultar catálogo y ficha · Gestionar perfil (HU-04, HU-22, HU-23) · Solicitar renting (HU-14) · Consultar contratos (HU-17) · Consultar estado y duración del renting (HU-19) · Solicitar cancelación anticipada (HU-20) |
| Empresa de renting | Iniciar y cerrar sesión · Gestionar perfil de empresa (HU-05, HU-22, HU-23) · Registrar vehículo (HU-09) · Consultar flota (HU-12) · Actualizar disponibilidad (HU-13) · Publicar vehículo (HU-10) · Modificar o retirar publicación (HU-11) · Gestionar solicitudes de renting (HU-15) · Consultar contratos (HU-17) · Gestionar solicitudes de cancelación (HU-21) |
| Sin actor directo | Filtrar vehículos (HU-07, «extend») · Crear contrato (HU-16, «extend») · Calcular días de renting (HU-18, «include») |

El diagrama de la ampliación (trabajadores de empresa y administración de la plataforma) se incluye como anexo de la T-06 y no forma parte del MVP.

### 4.1.6. Priorización de requisitos (MoSCoW)

La priorización procede de la T-18 [8] y aplica la técnica MoSCoW. El criterio es si el MVP puede operar sin el requisito: lo imprescindible es *Must*; lo que mejora la experiencia sin impedir el funcionamiento básico, *Should*; y lo complementario, *Could*. El resultado es 18 *Must*, 4 *Should* y 1 *Could*.

**Tabla 4.8.** Priorización MoSCoW de requisitos e historias.

| RF / HU | Prioridad | Valor (1-5) | Esfuerzo (1-5) | Sprint objetivo | Justificación (T-18) |
|---|---|:-:|:-:|:-:|---|
| RF-01 / HU-01 | Must | — | — | — | Permite incorporar nuevos clientes y empresas a la plataforma. |
| RF-02 / HU-02 | Must | — | — | — | Garantiza el acceso autenticado y diferenciado según el perfil del usuario. |
| RF-03 / HU-03 | Must | — | — | — | Permite finalizar las sesiones de forma segura. |
| RF-04 / HU-04 | Should | — | — | — | Mejora la administración de la información personal y su consulta por parte de los clientes. |
| RF-05 / HU-05 | Must | — | — | — | Permite a las empresas acceder a su espacio de gestión y mantener asociados sus recursos. |
| RF-06 / HU-06 | Must | — | — | — | Constituye la funcionalidad principal del Marketplace. |
| RF-07 / HU-07 | Could | — | — | — | Facilita la búsqueda de vehículos mediante criterios específicos, aunque el catálogo puede consultarse sin disponer de filtros. |
| RF-08 / HU-08 | Must | — | — | — | Permite consultar las características y condiciones de cada vehículo antes de solicitar un renting. |
| RF-09 / HU-09 | Must | — | — | — | Permite incorporar vehículos a la flota de las empresas. |
| RF-10 / HU-10 | Must | — | — | — | Hace posible que las empresas ofrezcan sus vehículos a los clientes. |
| RF-11 / HU-11 | Should | — | — | — | Facilita el mantenimiento y la actualización de los vehículos publicados por las empresas. |
| RF-12 / HU-12 | Must | — | — | — | Permite a las empresas supervisar los vehículos registrados. |
| RF-13 / HU-13 | Must | — | — | — | Evita ofrecer vehículos que no estén disponibles para un nuevo renting. |
| RF-14 / HU-14 | Must | — | — | — | Permite a los clientes iniciar el proceso de contratación. |
| RF-15 / HU-15 | Must | — | — | — | Permite a las empresas aceptar o rechazar las solicitudes recibidas. |
| RF-16 / HU-16 | Must | — | — | — | Permite formalizar las solicitudes aceptadas y registrar las condiciones acordadas. |
| RF-17 / HU-17 | Must | — | — | — | Permite a clientes y empresas consultar los contratos asociados. |
| RF-18 / HU-18 | Must | — | — | — | Permite realizar el seguimiento temporal de los contratos activos. |
| RF-19 / HU-19 | Must | — | — | — | Permite conocer la situación actual de cada contrato. |
| RF-20 / HU-20 | Must | — | — | — | Permite a los clientes solicitar la finalización anticipada de un renting activo. |
| RF-21 / HU-21 | Must | — | — | — | Permite a las empresas resolver las solicitudes de cancelación recibidas. |
| RF-22 / HU-22 | Should | — | — | — | Mejora la accesibilidad a los datos personales y empresariales. |
| RF-23 / HU-23 | Should | — | — | — | Permite mantener actualizada la información de las cuentas sin necesidad de intervención externa. |

*Nota.* La T-18 no estima el valor de negocio, el esfuerzo ni el sprint objetivo que pide la plantilla del SOW. Esas tres columnas quedan **pendientes de estimar por el equipo** en la planificación del siguiente sprint, para no presentar valores que no se han acordado.

**Fuera de alcance en esta versión (*Won't have*).** Ningún RF-01 a RF-23 se clasifica como *Won't*, porque todos forman parte del catálogo acordado. Quedan expresamente fuera del ciclo actual, para evitar el crecimiento descontrolado del alcance (*scope creep*):

- Pasarela de pago, gestión de pagos de los contratos y suscripciones de las empresas (T-02, T-18 y T-17).
- Administración de la plataforma y trabajadores de empresa (gestor de flota y comercial) (T-08, D-12).
- Conversión de fotografías a modelos 3D y asistente virtual con IA (T-07 y capítulo 2).
- Correo transaccional, mapas de recogida y contratos en PDF (T-17).

### 4.1.7. Matriz de trazabilidad de requisitos

La matriz de la T-19 [11] relaciona cada requisito con su historia, su caso de uso, sus reglas, su diseño y su prueba. Aquí se presenta con las columnas de la plantilla del SOW y se completa con el **endpoint** de la T-09 [10] que implementará cada requisito y con las RN-10 a RN-15 incorporadas en el apartado 4.1.4. Las entidades son las colecciones del modelo lógico (apartado 4.2.3.2).

**Tabla 4.9.** Matriz de trazabilidad de los requisitos funcionales.

| ID Req. | Tipo | HU / CU | RN | Módulo | Entidad BD / Endpoint | Caso de prueba previsto |
|---|---|---|---|---|---|---|
| RF-01 | Funcional | HU-01 · Registrarse (Invitado) | RN-01 | `autenticacion` | `usuarios`, `empresas` · `POST /api/v1/auth/register/client` · `POST /api/v1/auth/register/company` | CP-01: Un visitante introduce datos válidos y se crea su cuenta; error: Correo ya registrado o dato inválido: se muestra el error y no se crea la cuenta |
| RF-02 | Funcional | HU-02 · Iniciar y cerrar sesión | RN-02 | `autenticacion` | `usuarios` · `POST /api/v1/auth/login` | CP-02: Credenciales correctas: el usuario entra en su área; error: Credenciales incorrectas: acceso denegado con mensaje |
| RF-03 | Funcional | HU-03 · Iniciar y cerrar sesión | RN-02 | `autenticacion` | `usuarios` (token de renovación) · `POST /api/v1/auth/logout` | CP-03: El usuario cierra sesión y vuelve a una página pública; error: Tras cerrar sesión, una ruta privada pide autenticación |
| RF-04 | Funcional | HU-04 (y HU-01) · Gestionar perfil (Cliente) | RN-01, RN-03 | `usuarios-empresas` | `usuarios` · `GET /api/v1/users/me` | CP-04: El cliente consulta la información de su cuenta; error: Acceso a una cuenta ajena o inexistente: denegado |
| RF-05 | Funcional | HU-05 · Registrarse · Gestionar perfil de empresa | RN-01, RN-03 | `usuarios-empresas` | `empresas` · `GET /api/v1/companies/me` | CP-05: La empresa se registra y accede a su espacio de gestión; error: CIF o correo ya registrados, o datos incorrectos: registro rechazado |
| RF-06 | Funcional | HU-06 · Consultar catálogo | RN-04, RN-10 | `marketplace` | `vehiculos` · `GET /api/v1/vehicles` | CP-06: El catálogo muestra solo vehículos publicados; error: Sin vehículos publicados: mensaje de que no hay resultados |
| RF-07 | Funcional | HU-07 · Filtrar vehículos («extend» de Consultar catálogo) | RN-04 | `marketplace` | `vehiculos` · `GET /api/v1/vehicles?precioMin=…&precioMax=…` | CP-07: Los filtros devuelven solo los vehículos que cumplen los criterios; error: Ningún vehículo cumple los filtros: mensaje sin resultados |
| RF-08 | Funcional | HU-08 · Consultar ficha del vehículo | RN-04 | `marketplace` | `vehiculos`, `empresas` · `GET /api/v1/vehicles/{vehicleId}` | CP-08: La ficha muestra datos, imágenes, descripción, precio y disponibilidad; error: Vehículo inexistente o retirado: aviso de que no está disponible |
| RF-09 | Funcional | HU-09 · Registrar vehículo | RN-03, RN-05, RN-10 | `vehiculos` | `vehiculos` (+ `imagenes` en MinIO) · `POST /api/v1/companies/me/vehicles` | CP-09: La empresa guarda un vehículo válido y aparece en su flota; error: Faltan datos obligatorios o son incorrectos: no se guarda |
| RF-10 | Funcional | HU-10 · Publicar vehículo | RN-03, RN-04, RN-05, RN-10 | `vehiculos` | `vehiculos.estadoPublicacion` · `POST /api/v1/companies/me/vehicles/{vehicleId}/publication` | CP-10: La empresa publica un vehículo válido y aparece en el Marketplace; error: Vehículo que no cumple las condiciones o es de otra empresa: no se publica |
| RF-11 | Funcional | HU-11 · Modificar o retirar publicación | RN-03, RN-04 | `vehiculos` | `vehiculos` · `PUT /api/v1/companies/me/vehicles/{vehicleId}` · `DELETE …/{vehicleId}/publication` | CP-11: La empresa modifica o retira una publicación propia y el Marketplace lo refleja; error: Publicación ajena o inexistente: operación rechazada |
| RF-12 | Funcional | HU-12 (y HU-09) · Consultar flota | RN-03, RN-05 | `vehiculos` | `vehiculos` · `GET /api/v1/companies/me/vehicles` | CP-12: La empresa ve solo los vehículos de su flota; error: Flota vacía: estado vacío informativo |
| RF-13 | Funcional | HU-13 · Actualizar disponibilidad | RN-04, RN-05 | `vehiculos` | `vehiculos.disponibilidad` · `PATCH /api/v1/companies/me/vehicles/{vehicleId}/availability` | CP-13: Se cambia la disponibilidad y el Marketplace muestra el nuevo estado; error: Disponibilidad incompatible con un renting activo: cambio rechazado |
| RF-14 | Funcional | HU-14 · Solicitar renting | RN-02, RN-04, RN-06 | `contratos` | `solicitudesRenting` · `POST /api/v1/renting-requests` | CP-14: Un cliente con sesión solicita un vehículo disponible y recibe confirmación; error: Vehículo no disponible o usuario sin sesión: no se registra |
| RF-15 | Funcional | HU-15 · Gestionar solicitudes de renting | RN-03, RN-05, RN-06, RN-11 | `contratos` | `solicitudesRenting` · `GET /api/v1/companies/me/renting-requests` · `PATCH …/{requestId}/status` | CP-15: La empresa consulta una solicitud y la acepta o rechaza; error: Solicitud ajena o inexistente: operación denegada |
| RF-16 | Funcional | HU-16 · Crear contrato («extend» de Gestionar solicitudes) | RN-03, RN-05, RN-06, RN-11, RN-13, RN-14 | `contratos` | `contratosRenting`, `solicitudesRenting`, `vehiculos` · `POST /api/v1/renting-contracts` | CP-16: Desde una solicitud aceptada se crea el contrato; error: Solicitud no aceptada o vehículo sin condiciones: no se crea |
| RF-17 | Funcional | HU-17 · Consultar contratos | RN-03, RN-06, RN-07, RN-14, RN-15 | `contratos` | `contratosRenting` · `GET /api/v1/users/me/renting-contracts` · `GET /api/v1/companies/me/renting-contracts` | CP-17: Cliente o empresa consultan sus contratos; error: Contrato ajeno o inexistente: acceso denegado |
| RF-18 | Funcional | HU-18 · Calcular días de renting («include» de Consultar estado y duración) | RN-06, RN-08, RN-12 | `contratos` | `contratosRenting` · `GET /api/v1/renting-contracts/{contractId}` | CP-18: Los días transcurridos de un renting activo son correctos; error: Contrato sin fecha válida: no se muestra un cálculo erróneo y se señala la incidencia |
| RF-19 | Funcional | HU-19 · Consultar estado y duración del renting | RN-06, RN-07, RN-08, RN-11, RN-12, RN-13, RN-15 | `contratos` | `contratosRenting` · `GET /api/v1/renting-contracts/{contractId}` | CP-19: Se muestran el estado y la duración actualizados; error: Renting inexistente o sin permiso: consulta denegada |
| RF-20 | Funcional | HU-20 · Solicitar cancelación anticipada | RN-06, RN-07, RN-09, RN-13 | `renting` | `solicitudesCancelacion` · `POST /api/v1/renting-contracts/{contractId}/cancellation-requests` | CP-20: El cliente solicita la cancelación de un contrato propio válido; error: Contrato que no admite cancelación o ajeno: solicitud rechazada |
| RF-21 | Funcional | HU-21 · Gestionar solicitudes de cancelación | RN-03, RN-06, RN-09, RN-11, RN-13 | `renting` | `solicitudesCancelacion`, `contratosRenting`, `vehiculos` · `GET /api/v1/companies/me/cancellation-requests` · `PATCH …/{requestId}/status` | CP-21: La empresa registra su decisión sobre una solicitud de cancelación; error: Solicitud inexistente o de otra empresa: no se puede gestionar |
| RF-22 | Funcional | HU-22 · Gestionar perfil · Gestionar perfil de empresa | RN-02, RN-07 | `usuarios-empresas` | `usuarios`, `empresas` · `GET /api/v1/users/me` · `GET /api/v1/companies/me` | CP-22: El usuario ve los datos de su perfil; error: Sin sesión válida: se pide iniciar sesión |
| RF-23 | Funcional | HU-23 · Gestionar perfil · Gestionar perfil de empresa | RN-01, RN-02, RN-07 | `usuarios-empresas` | `usuarios`, `empresas` · `PATCH /api/v1/users/me` · `PATCH /api/v1/companies/me` | CP-23: El usuario guarda cambios válidos en su perfil; error: Datos no válidos o cuenta ajena: cambio rechazado |

**Tabla 4.10.** Matriz de trazabilidad de los requisitos no funcionales.

| ID Req. | Tipo | Categoría | RF afectados | Componente o capa | Prueba prevista |
|---|---|---|---|---|---|
| RNF-01 | No funcional | Rendimiento | RF-06, 07, 10, 13, 18, 19 | Frontend | Lighthouse y herramientas del navegador |
| RNF-02 | No funcional | Rendimiento | Transversal | API (todos los módulos) | Medición de peticiones HTTP |
| RNF-03 | No funcional | Rendimiento | RF-06 | Marketplace | Pruebas de carga y medición de tiempos |
| RNF-04 | No funcional | Rendimiento | RF-08, RF-09 | Vehículos (imágenes) | Peso y formato de las imágenes; Lighthouse |
| RNF-05 | No funcional | Rendimiento | Transversal | Frontend | Lighthouse y PageSpeed Insights |
| RNF-06 | No funcional | Seguridad | Todos salvo RF-06, 07, 08, 09 y 18 | Nginx en local (certificado de pruebas); HTTPS de la plataforma en el despliegue previsto | Comprobación del certificado TLS |
| RNF-07 | No funcional | Seguridad | RF-02 | Autenticación (bcrypt) | Inspección de la base de datos |
| RNF-08 | No funcional | Seguridad | Transversal | `comun/`: `autenticar` y `autorizar` | Pruebas con distintas cuentas (CP-04, 09, 14, 17) |
| RNF-09 | No funcional | Seguridad | Transversal | `comun/` y servicios (filtro por `empresaId`) | Pruebas de autorización y revisión de la API |
| RNF-10 | No funcional | Seguridad | Transversal | `comun/`: `validar` (T-16) | Pruebas con datos incorrectos o maliciosos |
| RNF-11 | No funcional | Seguridad | Transversal (RF-02, RF-03) | Autenticación (JWT en cookie y token de renovación) | Cookies, caducidad del JWT y rotación del token de renovación |
| RNF-12 | No funcional | Seguridad | Transversal | `comun/`: `helmet`, `sanitizeFilter`, `Origin` (T-16) | Análisis de seguridad |
| RNF-13 | No funcional | Usabilidad y accesibilidad | RF-01, 05, 06, 07, 08, 09, 12, 14, 15, 17, 20, 21, 22, 23 | Frontend | Pruebas de usabilidad con usuarios |
| RNF-14 | No funcional | Usabilidad y accesibilidad | Transversal | Frontend (SASS 7-1 y BEM) | Revisión visual de las pantallas |
| RNF-15 | No funcional | Usabilidad y accesibilidad | Transversal | Frontend | WAVE, axe DevTools y Lighthouse |
| RNF-16 | No funcional | Usabilidad y accesibilidad | Transversal | Frontend | Pruebas solo con teclado |
| RNF-17 | No funcional | Usabilidad y accesibilidad | Transversal | Frontend | Herramientas de contraste |
| RNF-18 | No funcional | Usabilidad y accesibilidad | Transversal | Frontend | Revisión de formularios y herramientas de accesibilidad |
| RNF-19 | No funcional | Usabilidad y accesibilidad | Transversal | Frontend | Inspección del HTML y axe DevTools |
| RNF-20 | No funcional | Responsive | RF-06, RF-08 | Frontend | Emulación y móviles reales |
| RNF-21 | No funcional | Responsive | Transversal | Frontend | Pruebas en distintas resoluciones |
| RNF-22 | No funcional | Responsive | Transversal | Frontend | Pruebas en monitores de escritorio |
| RNF-23 | No funcional | Responsive | Transversal | Frontend | Inspección visual y pruebas responsive |
| RNF-24 | No funcional | Responsive | Transversal | Frontend | Comprobación en móvil, tablet y escritorio |
| RNF-25 | No funcional | Compatibilidad | Transversal | Frontend | Pruebas en Chrome |
| RNF-26 | No funcional | Compatibilidad | Transversal | Frontend | Pruebas en Firefox |
| RNF-27 | No funcional | Compatibilidad | Transversal | Frontend | Pruebas en Edge |
| RNF-28 | No funcional | Compatibilidad | Transversal | Frontend | Pruebas en Safari |
| RNF-29 | No funcional | Compatibilidad | Transversal | Frontend | Pruebas funcionales en cada navegador |
| RNF-30 | No funcional | Mantenibilidad | RF-04, 09, 11, 16, 18 | Toda la arquitectura (carpetas por módulo) | Inspección de la estructura |
| RNF-31 | No funcional | Mantenibilidad | Transversal | Todo el código | Revisión y *linting* |
| RNF-32 | No funcional | Mantenibilidad | Transversal | Frontend (componentes SASS) | Revisión de los componentes |
| RNF-33 | No funcional | Mantenibilidad | Transversal | Capas ruta → controlador → servicio → repositorio → modelo | Inspección de la arquitectura |
| RNF-34 | No funcional | Mantenibilidad | Transversal | Repositorio Git | Historial de commits |
| RNF-35 | No funcional | Mantenibilidad | Transversal | `docs/` | Revisión de la documentación |
| RNF-36 | No funcional | Mantenibilidad | Transversal | `package.json` de `frontend/` y `backend/` | Inspección de dependencias |

**Comprobación de cobertura.** Hacia delante, los 23 RF tienen historia, prioridad, caso de uso, al menos una regla, módulo, entidad, endpoint y caso de prueba, y los 36 RNF tienen componente y prueba. Hacia atrás, los seis módulos del backend, las seis colecciones y las quince reglas de negocio se usan en al menos un requisito. Los casos de uso de la ampliación no tienen RF porque están fuera del MVP.
## 4.2. Diseño de la solución

Una vez fijado el «qué», este apartado define el «cómo» técnico: la arquitectura general, la organización del software, la comunicación entre componentes, la base de datos, la seguridad y las integraciones. Las fuentes son las tareas T-07 a T-17 del sprint [12]-[20], con las decisiones de coherencia que el equipo tomó el 15/12/2026: autenticación con JWT en cookie (T-14), ficheros en MinIO, MVP de tres perfiles y modelo de datos de la T-10 y la T-11 como referencia.

### 4.2.1. Visión general de la arquitectura

MAHARent sigue una arquitectura **cliente-servidor desacoplada y modular** (T-07) [12]. El frontend es contenido estático que se ejecuta en el navegador; el backend expone una API REST; MongoDB guarda los datos y MinIO, los ficheros. La Figura 4.2 sigue los niveles de **contexto y contenedores del modelo C4** [23]: quién usa el sistema y qué piezas ejecutables lo forman.

```mermaid
flowchart TB
    subgraph Usuarios["Personas (contexto)"]
        I["Invitado<br/>USR-01"]
        C["Cliente<br/>USR-02"]
        E["Empresa de renting<br/>USR-03"]
    end
    subgraph MAHARent["Sistema MAHARent (contenedores)"]
        N["Nginx<br/>proxy inverso y HTTPS<br/>(demo local)"]
        FE["Frontend estático<br/>HTML5 · Sass · JavaScript"]
        API["API REST<br/>Node.js + Express<br/>/api/v1"]
        DB[("MongoDB<br/>6 colecciones")]
        S3[("MinIO<br/>bucket imagenes")]
    end
    I & C & E -->|"HTTPS"| N
    N -->|"páginas"| FE
    N -->|"/api/v1 · JSON · cookie JWT"| API
    API -->|"Mongoose"| DB
    API -->|"API S3"| S3
```

**Figura 4.2.** Vista de contexto y contenedores de MAHARent (MVP).

**Tabla 4.11.** Capas de la arquitectura.

| Capa | Componentes | Tecnologías | Entorno de la demo (local) | Despliegue previsto |
|---|---|---|---|---|
| Presentación (cliente) | Navegador web de escritorio y móvil (desde 360 px, RNF-20) con el frontend estático | HTML5 semántico, Sass 7-1 con BEM, JavaScript sin framework | Servido por Nginx | Vercel |
| Aplicación (servidor / API) | Proxy inverso y API REST organizada por módulos | Nginx; Node.js, Express, Mongoose, bcrypt, jsonwebtoken, helmet, cors, express-rate-limit, morgan, Multer y Sharp | Contenedores de Docker Compose | Render (contenedor Docker); la plataforma aporta el HTTPS |
| Persistencia | Base de datos documental y almacén de ficheros | MongoDB; MinIO (compatible con la API de Amazon S3) | Contenedores de MongoDB (como *replica set* de un nodo, para admitir transacciones) y MinIO | MongoDB Atlas; almacén compatible con S3 (a concretar) |
| Ejecución y despliegue | Contenedores, orquestación, integración continua y observabilidad | Docker, Docker Compose, GitHub Actions, morgan; Sentry en el despliegue previsto | `docker compose up` con API, MongoDB, MinIO y Nginx | Vercel + Render + Atlas |

La **defensa del proyecto se hará en local** con Docker Compose: no depende de capas gratuitas que se suspenden por inactividad ni de conexión a internet. El mismo `Dockerfile` del backend servirá para el despliegue previsto en Render, de modo que el entorno de desarrollo y el de ejecución se parezcan lo más posible (paridad *dev/prod* de *The Twelve-Factor App*) [24].

**Por qué esta arquitectura.** Separa la presentación, la lógica de negocio y los datos; permite desplegar y escalar el frontend y la API por separado; impide que el navegador acceda a la base de datos; y usa JavaScript en las dos partes, lo que reduce el número de tecnologías que el equipo tiene que dominar. No se plantea como microservicios: para un equipo de cuatro personas y un MVP, un único backend modular es más sencillo de desarrollar, probar y desplegar (T-07, apartado 9).

### 4.2.2. Arquitectura software

#### 4.2.2.1. Patrón arquitectónico: arquitectura en capas

El backend sigue una **arquitectura en capas** del tipo *Controller-Service-Repository*, organizada por módulos (T-08, D-01) [13]. Cada petición recorre las mismas capas, y cada capa solo llama a la de debajo:

```mermaid
flowchart TB
    R["Rutas<br/>URL + método → middlewares → controlador"]
    C["Controlador<br/>lee la petición validada y responde en HTTP"]
    S["Servicio<br/>reglas de negocio y propiedad del recurso"]
    P["Repositorio<br/>única capa que consulta la base de datos o MinIO"]
    M["Modelo<br/>esquema Mongoose de la colección"]
    D[("MongoDB")]
    ERR["manejadorErrores<br/>{ success: false, error }"]
    R --> C --> S --> P --> M --> D
    C -.-> ERR
    S -.-> ERR
    P -.-> ERR
```

**Figura 4.3.** Capas del backend y recorrido de una petición.

**Tabla 4.12.** Responsabilidades de cada capa, con el ejemplo de la aceptación de una solicitud de renting (RF-15).

| Capa | Responsabilidad | No hace | Ejemplo |
|---|---|---|---|
| Rutas | Asocia URL y método a un controlador y declara sus *middlewares* | Lógica | `PATCH /api/v1/companies/me/renting-requests/{requestId}/status` → `autenticar`, `autorizar('empresa')`, `validar(esquema)` |
| Controlador | Toma los datos validados, los parámetros y el usuario autenticado; llama al servicio y traduce el resultado a HTTP | Reglas de negocio ni consultas | Lee `requestId`, el nuevo estado y la `empresaId` del JWT; responde `200` con `{ success: true, data }` |
| Servicio | Aplica las reglas de negocio y la propiedad del recurso | HTTP ni Mongoose | Si la solicitud es de otra empresa, error 403; si ya estaba resuelta, 409 |
| Repositorio | Encapsula las consultas a MongoDB y el acceso a MinIO | Reglas de negocio | `buscarPorId(id)`, `actualizarEstado(id, estado)` |
| Modelo | Define el esquema de cada colección | Consultas fuera del repositorio | Esquema de `solicitudesRenting` |

**Por qué encaja con el equipo y el plazo.** Es el patrón más documentado para Express, lo que reduce la curva de aprendizaje; cada módulo es una carpeta independiente que se puede repartir por persona sin pisarse; y la estructura repetida en todos los módulos hace el código predecible para quien lo revisa. Se valoraron MVC con vistas en el servidor (no encaja con un frontend estático que consume JSON) y un monolito sin capas (mezclaría reglas de negocio y consultas).

**Cómo garantiza la separación de responsabilidades.** La lógica de negocio vive solo en los servicios, que no conocen ni HTTP ni la base de datos. Si mañana cambiara MongoDB por otro motor, solo cambiarían repositorios y modelos; si cambiara el formato de la API, solo rutas y controladores. Además, un módulo solo usa el **servicio** de otro, nunca su repositorio ni su modelo (D-11), de modo que cada módulo es el único dueño de sus datos.

#### 4.2.2.2. Componentes y módulos

El backend tiene seis módulos (Tabla 4.13); cada uno contiene sus rutas, esquemas de validación, controlador, servicio, repositorio y modelo. Lo transversal (configuración, *middlewares*, errores y acceso a MinIO) va en `comun/`.

```text
backend/
├── Dockerfile
├── .env.example
└── src/
    ├── app.js                 monta middlewares y rutas bajo /api/v1/
    ├── servidor.js
    ├── comun/
    │   ├── config/            variables de entorno y conexión a MongoDB
    │   ├── middlewares/       comprobarOrigen, autenticar, autorizar, validar, manejadorErrores
    │   ├── errores/           ErrorApi y sus clases (NoEncontrado, SinPermiso, Conflicto…)
    │   └── almacenamiento/    guardar, obtener y borrar ficheros en MinIO (D-15)
    └── modulos/
        ├── autenticacion/
        ├── usuarios-empresas/
        ├── vehiculos/         incluye publicación e imágenes
        ├── marketplace/
        ├── contratos/         incluye solicitudes de renting y seguimiento
        └── renting/           cancelación anticipada
```

**Tabla 4.13.** Componentes y módulos del frontend y del backend.

| Capa | Componente / módulo | Responsabilidad principal | RF | Dependencias internas |
|---|---|---|---|---|
| Frontend | Cliente de la API (`js/api/cliente.js`) | Única función que llama a `/api/v1/` con `fetch`, envía la cookie (`credentials: 'include'`) y traduce las respuestas y los errores | — | API REST |
| Frontend | Servicios por módulo (`js/api/vehiculos.js`, `js/api/contratos.js`…) | Una función por operación de la API (por ejemplo, `listarVehiculos(filtros)`) | Todos | Cliente de la API |
| Frontend | Páginas y vistas | Pintan los datos con `textContent` y validan los formularios para la experiencia de usuario; nunca llaman a `fetch` directamente | Todos | Servicios por módulo |
| Backend | `comun/` | Configuración, *middlewares* de seguridad y validación, errores y almacenamiento de ficheros | — | — |
| Backend | `autenticacion` | Registro de clientes y empresas, inicio y cierre de sesión, renovación del JWT | RF-01 a RF-03 | `usuarios-empresas` |
| Backend | `usuarios-empresas` | Perfil del usuario y datos de su empresa | RF-04, RF-05, RF-22, RF-23 | `comun/almacenamiento` (logo) |
| Backend | `vehiculos` | Alta y edición de vehículos, publicación y retirada, flota, disponibilidad e imágenes | RF-09 a RF-13 | `comun/almacenamiento` |
| Backend | `marketplace` | Catálogo público, filtros y ficha | RF-06 a RF-08 | `vehiculos` |
| Backend | `contratos` | Solicitudes de renting, aceptación o rechazo, creación y consulta de contratos y seguimiento (días, estado y duración) | RF-14 a RF-19 | `vehiculos`, `usuarios-empresas` |
| Backend | `renting` | Solicitud y resolución de la cancelación anticipada | RF-20, RF-21 | `contratos` |

```mermaid
flowchart LR
    MK["marketplace"] -->|"lee publicados y disponibles"| VE["vehiculos"]
    CO["contratos"] -->|"disponibilidad"| VE
    CO -->|"datos de cliente y empresa"| UE["usuarios-empresas"]
    RE["renting"] -->|"contrato activo y su estado"| CO
    AU["autenticacion"] --> UE
```

**Figura 4.4.** Dependencias entre módulos del backend (A → B: A usa el servicio de B).

No hay dependencias circulares. Para conseguirlo, el seguimiento del renting (RF-18 y RF-19) se queda en `contratos`, que sirve el contrato y su seguimiento en la misma ruta, y `renting` se limita a la cancelación (D-14). Los módulos de administración y de trabajadores de empresa están previstos como ampliación: el *middleware* `autorizar(...roles)` ya admite varios roles, así que añadirlos no obliga a cambiar las capas (D-12).

#### 4.2.2.3. Comunicación entre componentes

**Protocolos y formatos.** El frontend y la API se comunican por **HTTPS** con una API **REST** que intercambia **JSON** (`Content-Type: application/json; charset=utf-8`), salvo la subida de imágenes, que usa `multipart/form-data` (T-09) [14]. La API no guarda estado de sesión: cada petición lleva su JWT en una cookie (apartado 4.2.4.1).

**Convenciones de rutas y verbos.** Todas las rutas cuelgan de `/api/v1/` para poder publicar una versión 2 sin romper los clientes existentes. Los recursos se nombran en inglés, en plural y con guiones (`/renting-requests`), y los recursos propios del usuario autenticado cuelgan de `/me` (`/companies/me/vehicles`), de modo que el identificador de la empresa sale siempre del token y nunca de la URL. Los campos del JSON van en camelCase y en español (`precioMensual`).

**Tabla 4.14.** Uso de los verbos HTTP.

| Verbo | Uso | Ejemplo en MAHARent |
|---|---|---|
| `GET` | Consultar; nunca modifica datos | `GET /api/v1/vehicles` |
| `POST` | Crear un recurso o iniciar una operación | `POST /api/v1/renting-requests` |
| `PUT` | Sustituir un recurso completo | `PUT /api/v1/companies/me/vehicles/{vehicleId}` |
| `PATCH` | Modificar parte de un recurso | `PATCH …/vehicles/{vehicleId}/availability` |
| `DELETE` | Eliminar o retirar | `DELETE …/vehicles/{vehicleId}/publication` |

**Respuestas.** Una respuesta correcta es `{ "success": true, "data": … }`; un error, `{ "success": false, "error": { "code", "message", "details" } }` (apartado 4.2.4.3). Los códigos de estado son los de la Tabla 4.15 (T-09 y T-16) [14], [20].

**Tabla 4.15.** Códigos de estado HTTP de la API.

| Código | `error.code` | Cuándo se usa |
|---|---|---|
| 200 OK | — | Consulta o modificación correcta |
| 201 Created | — | Recurso creado (cuenta, vehículo, solicitud, contrato) |
| 204 No Content | — | Operación correcta sin cuerpo de respuesta |
| 400 Bad Request | `INVALID_BODY` | JSON mal escrito o campo que no cumple el esquema (tipo, obligatorio, formato, longitud o rango) |
| 401 Unauthorized | `UNAUTHENTICATED` | Sin JWT válido, token caducado o credenciales incorrectas |
| 403 Forbidden | `FORBIDDEN` | Autenticado sin permiso, recurso de otra empresa o cabecera `Origin` no permitida |
| 404 Not Found | `NOT_FOUND` | Recurso o ruta inexistente |
| 409 Conflict | `CONFLICT` | Conflicto con el estado del recurso: solicitud ya resuelta, segundo contrato activo para el mismo vehículo, más de 12 fotos |
| 415 Unsupported Media Type | `UNSUPPORTED_MEDIA_TYPE` | Fichero que no es una imagen admitida o cuerpo que no es JSON |
| 422 Unprocessable Content | `UNPROCESSABLE_CONTENT` | Datos bien formados que incumplen una regla (fecha de fin anterior a la de inicio, foto de más de 10 MB) |
| 429 Too Many Requests | `TOO_MANY_REQUESTS` | Demasiados intentos de inicio de sesión |
| 500 Internal Server Error | `INTERNAL_ERROR` | Error no controlado, sin detalles internos |
| 503 Service Unavailable | `SERVICE_UNAVAILABLE` | La base de datos no responde |

**Flujo petición-respuesta.** Los dos flujos críticos del MVP son el inicio de sesión y la formalización de un contrato. El primero se basa en el diagrama de la T-14 [17], limitado a los perfiles del MVP; el segundo, en el de la T-09 [14], con las capas de la T-08 y la transacción de la T-11.

```mermaid
sequenceDiagram
    actor U as Usuario (cliente o empresa)
    participant F as Frontend
    participant A as API (autenticacion)
    participant DB as MongoDB
    U->>F: Introduce correo y contraseña
    F->>F: Valida formato (experiencia de usuario)
    F->>A: POST /api/v1/auth/login (HTTPS, JSON)
    A->>A: rate limit (5 intentos / 15 min) y validar(esquema)
    A->>DB: Busca la cuenta por email
    DB-->>A: Cuenta con contrasenaHash, rol y empresaId
    A->>A: bcrypt.compare()
    alt Credenciales incorrectas
        A-->>F: 401 UNAUTHENTICATED (mensaje genérico)
        F-->>U: «Correo o contraseña incorrectos»
    else Credenciales correctas
        A->>A: Firma JWT de acceso (15 min: sub, rol, empresaId)
        A->>DB: Guarda el hash del token de renovación (7 días)
        A-->>F: 200 OK + cookies HttpOnly, Secure, SameSite
        F-->>U: Redirige a su área (cliente o empresa)
    end
```

**Figura 4.5.** Diagrama de secuencia del inicio de sesión (RF-02).

```mermaid
sequenceDiagram
    actor E as Empresa
    participant F as Frontend
    participant A as API (contratos)
    participant V as Servicio de vehículos
    participant DB as MongoDB
    E->>F: Pulsa «Formalizar contrato» en una solicitud aceptada
    F->>A: POST /api/v1/renting-contracts (solicitud aceptada) + cookie JWT
    A->>A: autenticar → autorizar('empresa') → validar(esquema)
    A->>DB: Busca la solicitud
    DB-->>A: Solicitud
    alt No existe, es de otra empresa o no está aceptada
        A-->>F: 404 / 403 / 409 con { success: false, error }
    else Solicitud válida
        A->>DB: Inicia transacción
        A->>DB: Crea el contrato (estado activo, copia de condiciones e instantánea del vehículo)
        A->>V: Marcar el vehículo como ocupado
        V->>DB: vehiculos.disponibilidad = "ocupado"
        alt El índice único detecta otro contrato activo del vehículo
            DB-->>A: Clave duplicada
            A->>DB: Deshace la transacción
            A-->>F: 409 CONFLICT
        else Todo correcto
            A->>DB: Confirma la transacción
            A-->>F: 201 Created + contrato
            F-->>E: Muestra el contrato creado
        end
    end
```

**Figura 4.6.** Diagrama de secuencia de la creación de un contrato de renting (RF-16).

La transacción garantiza que no quede un contrato creado con el vehículo todavía disponible, o al revés: o se aplican los dos cambios o ninguno.

### 4.2.3. Diseño de la base de datos

El modelo de datos se desarrolla en cuatro niveles coherentes entre sí: conceptual (T-10) [15], lógico (T-11) [16], físico (T-12) [18] y diccionario de datos (T-13) [19]. Los modelos conceptual y lógico son la **referencia** del capítulo; el modelo físico y el diccionario se elaboraron en paralelo a partir de un árbol anterior, por lo que se presentan como **modelo físico de partida** y se indican sus diferencias en el apartado 4.2.3.3.

**¿Por qué MongoDB y no una base de datos relacional?** El SOW toma como referencia un esquema relacional normalizado, pero el equipo eligió en el capítulo 2 una base de datos **documental** (MongoDB con Mongoose). Los motivos son tres: la API intercambia JSON y Node.js trabaja con objetos JavaScript, así que el documento se guarda casi igual que viaja; las características de los vehículos varían y un documento las admite sin cambiar el esquema; y el equipo usa un único lenguaje en todo el proyecto. A cambio, MongoDB no tiene claves foráneas ni restricciones `CHECK` como un SGBD relacional, y esa integridad se resuelve en tres niveles (apartado 4.2.3.2). Por eso, en lugar de un esquema en 3FN con PK y FK, se documenta el diseño de colecciones y documentos y su justificación, como admite el propio SOW para bases de datos NoSQL.

#### 4.2.3.1. Modelo conceptual

El modelo conceptual (T-10) usa la notación UML de clases y tiene **seis entidades**: Usuario, Empresa, Vehículo, Solicitud de renting, Contrato de renting y Solicitud de cancelación.

![Figura 4.7. Modelo conceptual de datos](img/T-10-modelo-conceptual.png)

**Figura 4.7.** Modelo conceptual de datos del MVP (T-10).

**Tabla 4.16.** Relaciones y cardinalidades.

| Relación | Cardinalidad | Lectura |
|---|---|---|
| Usuario *representa* Empresa | 0..1 — 1 | Un usuario representa como mucho a una empresa (un cliente, a ninguna); toda empresa tiene una cuenta |
| Empresa *tiene* Vehículo | 1 — 0..N | Cada vehículo pertenece a una sola empresa (RN-05) |
| Usuario *realiza* Solicitud de renting | 1 — 0..N | Solo los usuarios con rol `cliente` |
| Solicitud de renting *se solicita en* Vehículo | 0..N — 1 | Varios clientes pueden pedir el mismo vehículo |
| Empresa *recibe* Solicitud de renting | 1 — 0..N | Redundante a propósito, para que la empresa liste sus solicitudes (RF-14) |
| Solicitud de renting *origina* Contrato | 1 — 0..1 | Solo la solicitud aceptada da lugar a un contrato (RF-16) |
| Usuario *es titular de* Contrato | 1 — 0..N | El cliente del contrato (RN-06) |
| Vehículo *se alquila en* Contrato | 1 — 0..N | A lo largo del tiempo, pero con un solo contrato activo a la vez |
| Empresa *formaliza* Contrato | 1 — 0..N | Redundante a propósito (RN-06) |
| Contrato *recibe* Solicitud de cancelación | 1 — 0..N | Se puede volver a pedir tras un rechazo; queda el historial |

Decisiones principales del modelo conceptual:

- **La publicación es un estado del vehículo, no una entidad.** El vehículo tiene dos estados independientes: `estadoPublicacion` (¿lo ve el público?) y `disponibilidad` (¿se puede alquilar ahora?). Un vehículo puede estar publicado y ocupado a la vez.
- **Usuario y Empresa son entidades distintas.** Quien inicia sesión es siempre un usuario; el usuario con rol `empresa` representa a una empresa. Así, cuando se añadan los trabajadores de la ampliación, la relación pasa a 1:N sin rediseñar el modelo.
- **Estados del contrato:** `activo`, `finalizado` y `cancelado` (RN-11).
- **Atributos derivados** (`/fechaFin` y `/diasTranscurridos`): se calculan a partir de las fechas del contrato y no se guardan (RN-08).

#### 4.2.3.2. Modelo lógico

El modelo lógico (T-11) traduce las entidades a **seis colecciones** de MongoDB con un modelo **documental referenciado**: cada entidad tiene su colección y se enlaza con las demás por su identificador (`ObjectId`); solo se incrusta (*embebe*) lo que pertenece a un único documento padre, es pequeño y se lee siempre con él.

![Figura 4.8. Modelo lógico de datos en MongoDB](img/T-11-arbol-modelo-logico.png)

**Figura 4.8.** Modelo lógico de datos: colecciones, subdocumentos y referencias (T-11).

**Tabla 4.17.** Colecciones del modelo lógico.

| Colección | Entidad | Referencias | Datos incrustados |
|---|---|---|---|
| `usuarios` | Usuario | `empresaId` → `empresas` (solo rol `empresa`) | — |
| `empresas` | Empresa | — | — |
| `vehiculos` | Vehículo | `empresaId` → `empresas` | Array `imagenes` (máximo 12) |
| `solicitudesRenting` | Solicitud de renting | `clienteId`, `vehiculoId`, `empresaId` | — |
| `contratosRenting` | Contrato de renting | `solicitudId` (única), `clienteId`, `vehiculoId`, `empresaId` | Instantánea `vehiculo` (matrícula, marca, modelo y año) |
| `solicitudesCancelacion` | Solicitud de cancelación | `contratoId`, `clienteId`, `empresaId` | — |

**Embebido o referenciado.** Se referencia lo que se consulta por separado o crece sin límite: la flota de una empresa, las solicitudes y los contratos. Se incrustan dos cosas: los **datos de las imágenes** dentro del vehículo (son pocos datos, como mucho 12 y siempre se leen con el vehículo; el fichero en sí está en MinIO) y una **instantánea del vehículo en el contrato**, porque la empresa puede editar el vehículo (RF-11) pero el contrato debe conservar lo pactado durante seis años (RN-14). Por el mismo motivo, el contrato copia `fechaInicio`, `duracionMeses` y `precioMensual`.

**Integridad en tres niveles.** Como MongoDB no comprueba que un `vehiculoId` exista, la integridad se reparte así:

1. **Base de datos (índices).** Únicos en `usuarios.email`, `empresas.cif`, `vehiculos.matricula` y `contratosRenting.solicitudId`, y dos **índices únicos parciales**: un solo contrato `activo` por vehículo y una sola cancelación `pendiente` por contrato. Un índice único parcial solo se aplica a los documentos que cumplen una condición: admite muchos contratos finalizados del mismo coche, pero solo uno activo, y lo garantiza aunque lleguen dos peticiones a la vez (condición de carrera).
2. **Validación del esquema.** Tipos, campos obligatorios y valores permitidos de cada estado, con los esquemas de Mongoose y validadores `$jsonSchema` en la base de datos. Los campos protegidos (`rol`, `empresaId`, `estado`) nunca se aceptan del cuerpo de la petición.
3. **Servicio con transacciones.** Que cada referencia exista y pertenezca a quien opera, que las transiciones de estado sean válidas (RN-11) y que las operaciones que tocan varios documentos (crear contrato, aceptar cancelación, registrar empresa) se apliquen todas o ninguna. Equivale a la política `ON DELETE RESTRICT` de un modelo relacional: un vehículo con contratos no se borra, se archiva (`estadoPublicacion: archivado`).

**Coherencia entre MongoDB y MinIO.** Al ser dos sistemas, no comparten transacción. Al subir una foto, primero se guarda el fichero y después se añade al array; si esto último falla, se borra el fichero. Al borrar, primero se quita del array y después el fichero; si falla, queda un objeto huérfano que no rompe nada y se puede limpiar después (propuesta de la T-11).

#### 4.2.3.3. Modelo físico

**Tabla 4.18.** Decisiones del modelo físico.

| Aspecto | Decisión |
|---|---|
| SGBD y versión | MongoDB 6.0 o superior (T-12), con Mongoose como ODM |
| Entorno | Contenedor de MongoDB en Docker Compose para la demo, arrancado como *replica set* de un nodo para admitir transacciones; MongoDB Atlas en el despliegue previsto (ya funciona como *replica set*) |
| Codificación | UTF-8 (BSON almacena las cadenas en UTF-8) |
| Identificadores | `_id` de tipo `ObjectId` generado por MongoDB; viaja en la API como texto de 24 caracteres hexadecimales |
| Validadores | `$jsonSchema` con `validationLevel: "strict"` y `validationAction: "error"` en cada colección (T-12): la base de datos rechaza cualquier documento que no cumpla, venga o no de la aplicación |
| Fechas | `Date` (UTC) y campos de auditoría `creadoEn` y `actualizadoEn` |
| Importes | `Number` en euros (T-12, decisión 8) |
| Ficheros | Fuera de MongoDB, en el bucket `imagenes` de MinIO; en MongoDB solo se guarda la **clave** del objeto (por ejemplo, `vehiculos/{vehiculoId}/{imagenId}/publica.webp`), nunca la URL, que depende del entorno |

**Tabla 4.19.** Índices previstos (orientativos según la T-11; los definitivos se fijan al reescribir el script).

| Colección | Índice | Tipo | Finalidad |
|---|---|---|---|
| `usuarios` | `{ email: 1 }` | Único | RN-01 y búsqueda en el inicio de sesión |
| `empresas` | `{ cif: 1 }` | Único | RN-01 |
| `vehiculos` | `{ matricula: 1 }` | Único | Identificación del vehículo |
| `vehiculos` | `{ estadoPublicacion: 1, disponibilidad: 1, precioMensual: 1 }` | Compuesto | Catálogo y filtros (RF-06, RF-07) |
| `vehiculos` | `{ empresaId: 1 }` | Simple | Flota de la empresa (RF-12) |
| `vehiculos` | `{ "imagenes._id": 1 }` | Simple | Servir una imagen por su id |
| `solicitudesRenting` | `{ clienteId: 1 }` y `{ empresaId: 1, estado: 1 }` | Simple y compuesto | Solicitudes del cliente y de la empresa (RF-14, RF-15) |
| `contratosRenting` | `{ solicitudId: 1 }` | Único | Una solicitud, como mucho un contrato |
| `contratosRenting` | `{ vehiculoId: 1 }` con `estado: "activo"` | Único parcial | Un solo contrato activo por vehículo |
| `contratosRenting` | `{ clienteId: 1, estado: 1 }` y `{ empresaId: 1, estado: 1 }` | Compuesto | Contratos activos e historial (RF-17, RN-15) |
| `solicitudesCancelacion` | `{ contratoId: 1 }` con `estado: "pendiente"` | Único parcial | Una sola cancelación pendiente por contrato |
| `solicitudesCancelacion` | `{ empresaId: 1, estado: 1 }` | Compuesto | Cancelaciones de la empresa (RF-21) |

**Relación con la T-12 y la T-13.** El modelo físico de la T-12 se probó con 61 documentos simulados y define 7 colecciones con 25 índices y validadores estrictos. Es anterior a la versión final de la T-11, por lo que se toma como **modelo de partida** y se ajusta a la referencia en estos puntos:

**Tabla 4.20.** Diferencias entre el modelo físico de partida (T-12/T-13) y el modelo de referencia (T-11).

| Aspecto | T-12 / T-13 | Modelo de referencia (T-11) |
|---|---|---|
| Colecciones | 7, con `suscripciones` | 6; las suscripciones quedan fuera del MVP |
| Nombres | `solicitudes`, `contratos`, `cancelaciones` | `solicitudesRenting`, `contratosRenting`, `solicitudesCancelacion` |
| Estados del vehículo | `estado`, `publicado` (Boolean) y disponibilidad `disponible`, `reservado`, `en_renting` | `estadoPublicacion` (`borrador`, `publicado`, `retirado`, `archivado`) y `disponibilidad` (`disponible`, `ocupado`) |
| Roles | Cinco valores (con trabajadores de empresa) | `cliente` y `empresa`; los trabajadores son ampliación |
| Campos de oferta | `fianza`, `kmIncluidosAnio`, `combustible`, número de contrato… | Solo los campos que piden los RF y la T-09; el resto, ampliación |
| Imágenes | Array dentro del vehículo | Igual (array `imagenes`), con claves de MinIO |

El script de creación de la estructura (validadores e índices) se reescribirá a partir de las tablas 4.18, 4.19 y 4.21 cuando el equipo confirme el modelo de referencia. *[Nota para el equipo: el script inicial de la T-12 se retiró del repositorio el 16/12; confirmar esta frase antes de entregar.]*

#### 4.2.3.4. Diccionario de datos

Las tablas siguen la plantilla del SOW. En todas las colecciones existen además `_id` (`ObjectId`, autogenerado), `creadoEn` y `actualizadoEn` (`Date`, la fecha y hora UTC de creación y de la última modificación). Los campos marcados con \* son propuestas de la T-10 y la T-11 pendientes de confirmar por el equipo.

**Tabla 4.21a.** Colección `usuarios`.

| Campo | Tipo | Restricciones | Valor por defecto | Descripción funcional |
|---|---|---|---|---|
| `email` | String | Obligatorio, único, minúsculas, formato de correo | — | Correo de acceso (RN-01) |
| `contrasenaHash` | String | Obligatorio | — | Resumen bcrypt de la contraseña; nunca la contraseña en claro (RNF-07) |
| `rol` | String | Obligatorio, `enum: cliente, empresa` | — (lo fija el servidor según el registro) | Perfil de autorización |
| `empresaId` | ObjectId → `empresas` | Obligatorio solo si `rol` = `empresa` | `null` | Empresa a la que representa |
| `nombre`, `apellidos`, `telefono` \* | String | Opcionales, longitud máxima | — | Datos personales del cliente |

**Tabla 4.21b.** Colección `empresas`.

| Campo | Tipo | Restricciones | Valor por defecto | Descripción funcional |
|---|---|---|---|---|
| `nombreComercial` | String | Obligatorio | — | Nombre que aparece en el Marketplace (RF-01) |
| `cif` | String | Obligatorio, único | — | Identificador fiscal (RN-01) |
| `logo` \* | String | Clave de objeto en MinIO | `null` | Logotipo de la empresa |
| `telefono`, `direccion` \* | String | Opcionales | — | Datos básicos de contacto |

**Tabla 4.21c.** Colección `vehiculos`.

| Campo | Tipo | Restricciones | Valor por defecto | Descripción funcional |
|---|---|---|---|---|
| `empresaId` | ObjectId → `empresas` | Obligatorio; sale del token, nunca del cuerpo | — | Empresa propietaria (RN-05) |
| `matricula` \* | String | Obligatorio, único | — | Identifica el vehículo |
| `marca`, `modelo` | String | Obligatorios | — | Datos identificativos |
| `anio` | Number (entero) | Obligatorio | — | Año del vehículo |
| `descripcion` | String | Obligatorio, longitud máxima | — | Texto libre (RF-09) |
| `precioMensual` | Number | Obligatorio | — | Precio del renting al mes, en euros |
| `duracionRenting` | Number (entero) | Obligatorio, en meses | — | Duración que ofrece la empresa |
| `disponibilidad` | String | `enum: disponible, ocupado` | `disponible` | ¿Se puede alquilar ahora? (RF-13) |
| `estadoPublicacion` | String | `enum: borrador, publicado, retirado, archivado` | `borrador` | ¿Lo ve el público? (RF-10, RF-11) |
| `imagenes` | Array de subdocumentos | Máximo 12 elementos | `[]` | Datos de cada fotografía (Tabla 4.21d) |

**Tabla 4.21d.** Subdocumento `vehiculos.imagenes[]`.

| Campo | Tipo | Restricciones | Valor por defecto | Descripción funcional |
|---|---|---|---|---|
| `_id` | ObjectId | Autogenerado | — | Identifica la foto en la ruta `GET /api/v1/images/{imageId}/{variant}` |
| `orden` | Number | Obligatorio | — | Posición en la galería; la primera es la portada |
| `ficheros.original`, `ficheros.publica`, `ficheros.miniatura` | String | Obligatorios | — | Claves en MinIO de las tres variantes WebP |
| `ancho`, `alto`, `bytes` | Number | Obligatorios | — | Tamaño de la variante pública |
| `hash` | String | Obligatorio | — | SHA-256 del original, para detectar fotos repetidas |
| `creadaEn` | Date | Obligatorio | Fecha de subida | Fecha de subida |

**Tabla 4.21e.** Colección `solicitudesRenting`.

| Campo | Tipo | Restricciones | Valor por defecto | Descripción funcional |
|---|---|---|---|---|
| `clienteId` | ObjectId → `usuarios` | Obligatorio; usuario con rol `cliente` | — | Quien solicita |
| `vehiculoId` | ObjectId → `vehiculos` | Obligatorio | — | Vehículo solicitado |
| `empresaId` | ObjectId → `empresas` | Obligatorio; copiado del vehículo | — | Empresa que recibe la solicitud |
| `estado` | String | `enum: pendiente, aceptada, rechazada, cancelada` | `pendiente` | Situación de la solicitud (RF-15) |
| `fechaInicioDeseada` \* | Date | Obligatorio | — | Inicio que pide el cliente |
| `duracionMeses` \* | Number (entero) | Obligatorio | — | Duración que pide el cliente |

**Tabla 4.21f.** Colección `contratosRenting`.

| Campo | Tipo | Restricciones | Valor por defecto | Descripción funcional |
|---|---|---|---|---|
| `solicitudId` | ObjectId → `solicitudesRenting` | Obligatorio, único | — | Solicitud aceptada que lo origina |
| `clienteId`, `vehiculoId`, `empresaId` | ObjectId | Obligatorios | — | Partes del contrato (RN-06) |
| `vehiculo` | Subdocumento | Obligatorio | Copia al crear | Instantánea: `matricula`, `marca`, `modelo`, `anio` |
| `fechaInicio` | Date | Obligatorio | Copiada de la solicitud | Inicio del renting |
| `duracionMeses` | Number (entero) | Obligatorio | Copiada de la solicitud | Duración acordada |
| `precioMensual` | Number | Obligatorio | Copiado del vehículo | Precio acordado; no cambia aunque la empresa edite el vehículo |
| `estado` | String | `enum: activo, finalizado, cancelado`; índice único parcial con `vehiculoId` | `activo` | Situación del contrato (RN-11) |
| `fechaCierre` | Date o null | — | `null` | Fin real: al finalizar, `fechaInicio` + `duracionMeses`; al cancelar, la fecha de resolución (RN-12) |

**Tabla 4.21g.** Colección `solicitudesCancelacion`.

| Campo | Tipo | Restricciones | Valor por defecto | Descripción funcional |
|---|---|---|---|---|
| `contratoId` | ObjectId → `contratosRenting` | Obligatorio; único parcial mientras está `pendiente` | — | Contrato que se quiere cancelar |
| `clienteId`, `empresaId` | ObjectId | Obligatorios; copiados del contrato | — | Para listar y comprobar la propiedad (RN-07) |
| `estado` | String | `enum: pendiente, aceptada, rechazada` | `pendiente` | Situación de la solicitud (RN-13) |
| `motivo` \* | String o null | Opcional, longitud máxima | `null` | Texto opcional del cliente |
| `fechaResolucion` | Date o null | — | `null` | Cuándo la empresa la aceptó o rechazó |

### 4.2.4. Diseño de seguridad

#### 4.2.4.1. Autenticación y autorización

**Mecanismo de autenticación.** MAHARent usa **JWT (JSON Web Token)** [25] en una **cookie** con los atributos `HttpOnly`, `Secure` y `SameSite`, según el diseño de la T-14 [17]. Un JWT es un texto firmado por el servidor que contiene quién es el usuario; como va firmado, el servidor puede comprobar que nadie lo ha modificado sin consultar la base de datos en cada petición, lo que mantiene la API sin estado. Ir en una cookie `HttpOnly` impide que un script del navegador lo lea, de modo que un ataque XSS no puede robarlo.

| Elemento | Diseño |
|---|---|
| Credenciales | Correo y contraseña. El rol y la empresa salen siempre de la base de datos, nunca de lo que envía el cliente |
| JWT de acceso | Firmado con `JWT_SECRET`; contiene `sub` (id de la cuenta), `rol`, `empresaId`, `iat`, `exp`, `jti`, `iss` y `aud`. Nunca contraseñas ni datos sensibles. Duración objetivo: **15 minutos** |
| Token de renovación | Aleatorio, en otra cookie segura, con duración máxima de **7 días**. El servidor solo guarda su *hash*. Cada renovación (`POST /api/v1/auth/refresh`) lo **rota**: el anterior deja de valer, y si alguien reutiliza uno ya rotado se revocan todas las sesiones de esa cuenta |
| Cierre de sesión | `POST /api/v1/auth/logout` invalida el token de renovación y borra las cookies; el JWT emitido caduca en minutos |
| Revocación | Al cerrar sesión, cambiar la contraseña o detectar la reutilización de un token de renovación |

**Almacenamiento de credenciales.** Las contraseñas se guardan con **bcrypt**, una función de *hash* adaptativa que incluye su propia sal y un factor de coste configurable (RNF-07). Nunca se guardan en texto plano ni con cifrado reversible, ni aparecen en registros, respuestas o mensajes de error. Se comparan con `bcrypt.compare()`.

**Control de acceso basado en roles (RBAC).** La autorización combina **rol** y **propiedad del recurso**, con denegación por defecto. Se aplica en tres puntos del backend: el *middleware* `autenticar` exige un JWT válido (401), `autorizar(...roles)` comprueba el rol (403) y el **servicio** comprueba que el recurso pertenece al cliente o a la empresa del token (403 o 404). Las restricciones del frontend (ocultar un botón) son solo de experiencia de usuario: la comprobación real está siempre en el servidor.

**Tabla 4.22.** Matriz de permisos del MVP.

| Recurso y acción | USR-01 Invitado | USR-02 Cliente | USR-03 Empresa |
|---|:-:|:-:|:-:|
| Consultar Marketplace y fichas públicas | Sí | Sí | Sí |
| Registrarse como cliente o como empresa | Sí | — | — |
| Iniciar y cerrar sesión | — | Sí | Sí |
| Consultar y modificar el perfil propio | — | Propio | Propio y de su empresa |
| Registrar, modificar y publicar o retirar vehículos | — | — | Su empresa |
| Consultar la flota y cambiar la disponibilidad | — | — | Su empresa |
| Crear solicitudes de renting | — | Sí | — |
| Consultar solicitudes de renting | — | Propias | Su empresa |
| Aceptar o rechazar solicitudes de renting | — | — | Su empresa |
| Crear contratos desde una solicitud aceptada | — | — | Su empresa |
| Consultar contratos, estado y duración | — | Propios | Su empresa |
| Solicitar cancelación anticipada | — | Contratos propios activos | — |
| Resolver cancelaciones anticipadas | — | — | Su empresa |

«Propio» y «Su empresa» significan que el permiso se limita a los registros con el `clienteId` o la `empresaId` del token: tener el rol correcto no da acceso a datos ajenos. La matriz completa de la T-14, con los siete roles de la ampliación (gestor de flota, comercial y administradores) y la autenticación multifactor del administrador de la plataforma, queda como diseño de la ampliación.

#### 4.2.4.2. Protección de datos

**Cumplimiento normativo (RGPD y LOPDGDD).** El tratamiento de datos sigue el Reglamento (UE) 2016/679 [26] y la Ley Orgánica 3/2018 [27], con la base del capítulo 2 y la T-15:

- **Minimización.** Solo se recogen los datos que piden los requisitos: correo, contraseña (como *hash*) y datos de contacto del cliente; nombre comercial, CIF y contacto de la empresa. MAHARent **no guarda datos de tarjetas** ni gestiona pagos.
- **Acceso limitado.** Cada perfil solo ve sus datos (Tabla 4.22). La empresa ve de un cliente solo lo necesario para gestionar su solicitud o su contrato.
- **Retención y borrado.** Los contratos finalizados y cancelados se conservan seis años para poder acreditarlos (RN-14). Al dar de baja una cuenta, los datos personales que no haga falta conservar se anonimizan. No se usan índices TTL (que borran documentos automáticamente) hasta concretar cómo se minimizan los datos al terminar ese plazo.
- **Registros.** Nunca se registran contraseñas, tokens, cookies ni datos personales del cuerpo de las peticiones.

**Cifrado y gestión de secretos.** Todo el tráfico va por HTTPS con TLS 1.2 o superior (RNF-06): en la demo local, Nginx con el certificado de pruebas; en el despliegue previsto, el que aportan las plataformas. Las credenciales siguen el principio de configuración por entorno de *The Twelve-Factor App* [24]: el fichero `.env` **nunca se sube al repositorio** (está en `.gitignore`) y solo se versiona un `.env.example` con los nombres de las variables y valores ficticios.

**Tabla 4.23.** Variables de entorno previstas en `.env.example`.

| Variable | Uso | Origen |
|---|---|---|
| `PORT` | Puerto de la API | T-08 |
| `MONGODB_URI` \* | Cadena de conexión a MongoDB (local o Atlas) | T-15 |
| `JWT_SECRET` | Clave de firma del JWT | T-15 y T-14 |
| `FRONTEND_URL` | Origen permitido en CORS y en la comprobación de `Origin` | T-16 |
| `MINIO_ENDPOINT`, `MINIO_ACCESS_KEY`, `MINIO_SECRET_KEY`, `MINIO_BUCKET` | Conexión con MinIO | T-08 (D-15) |

\* El nombre de la variable es una propuesta.

**Copias de seguridad.** La T-15 prevé copias diarias conservadas 30 días y mensuales conservadas 12 meses en MongoDB Atlas, y la restauración desde la última copia válida en caso de pérdida. La disponibilidad de copias automáticas depende del plan de Atlas que se contrate y queda **por confirmar**; para la demo local, la base de datos se puede volcar y restaurar con las herramientas `mongodump` y `mongorestore`. Las fotografías de MinIO necesitan su propia copia, que se definirá junto con el entorno de despliegue.

#### 4.2.4.3. Gestión de errores y validaciones

**Validación en doble capa** (T-16) [20]:

- **Cliente.** Los formularios se validan con los atributos de HTML5 (`required`, `type="email"`, `minlength`) y JavaScript, para avisar al usuario antes de enviar. Es solo experiencia de usuario: cualquiera puede saltársela.
- **Servidor (obligatoria).** El *middleware* `validar(esquema)`, con express-validator, comprueba tipos, obligatoriedad, formatos, longitudes y rangos, y deja pasar solo los campos permitidos (400). Las reglas de negocio se comprueban en el servicio: dato bien formado que incumple una regla, 422; choque con el estado del recurso, 409.

**Mitigación de vulnerabilidades comunes (OWASP)** [28], [29]:

| Riesgo | Ejemplo en MAHARent | Medidas |
|---|---|---|
| Inyección NoSQL | Enviar `{"email": {"$ne": null}}` en el login para que la consulta encuentre «cualquier usuario» | Tipos validados (un objeto en `email` se rechaza con 400); `sanitizeFilter` de Mongoose activado de forma global [30]; solo los repositorios montan consultas y nunca se usa `$where` |
| XSS | Una empresa escribe código en la descripción de un vehículo | Los datos se pintan con `textContent`, nunca con `innerHTML`; política de seguridad de contenidos (CSP) en las páginas; `helmet` en la API |
| CSRF | Una web maliciosa hace que el navegador envíe una petición con la cookie del usuario | Cookie `SameSite=Lax`; comprobación de la cabecera `Origin` en `POST`, `PUT`, `PATCH` y `DELETE` (403 si no es `FRONTEND_URL`); las peticiones `GET` nunca modifican datos; CORS solo para el origen del frontend |
| Fuerza bruta | Probar contraseñas en el login | `express-rate-limit`: 5 intentos por IP cada 15 minutos (429 con `Retry-After`), con `trust proxy` activado detrás de Nginx |

**Formato homogéneo de errores.** Todas las respuestas de error tienen la misma forma (T-09 y T-16), con un código fijo para el programa, un mensaje en español para la persona y, en los errores de validación, el campo afectado:

```json
{
  "success": false,
  "error": {
    "code": "INVALID_BODY",
    "message": "Revisa los campos marcados.",
    "details": [
      { "field": "email", "message": "El correo no es válido." }
    ]
  }
}
```

Un único *middleware* final, `manejadorErrores`, convierte cualquier error en este formato. Los errores no previstos se responden como 500 `INTERNAL_ERROR` **sin traza ni detalles internos**, y se registran en el servidor: con `morgan` y la consola en la demo local y, en el despliegue previsto, también en Sentry. El SOW propone añadir una marca de tiempo al error; el formato de la T-09 no la incluye y la fecha ya queda en el registro del servidor, por lo que añadirla queda como decisión del equipo.

### 4.2.5. Diseño de integraciones y APIs externas

**El MVP no consume servicios de terceros.** La única integración es **MinIO**, un almacén de objetos de código abierto compatible con la API de Amazon S3 que se levanta como un contenedor más de Docker Compose [31]. Se eligió frente a GridFS (ficheros dentro de MongoDB) y Cloudinary (servicio externo) porque la demo se hace en local, funciona sin internet ni cuentas externas y, al hablar el protocolo S3, permite pasar a un servicio compatible en la nube cambiando solo la configuración (D-15). La propuesta de la T-17 [21] analiza además los servicios de la ampliación.

**Tabla 4.24.** Integraciones.

| Servicio | Propósito | Protocolo y autenticación | Límites / cuotas | Gestión de fallos | Estado |
|---|---|---|---|---|---|
| MinIO | Guardar las fotos de los vehículos (tres variantes WebP) y los logotipos | API S3 sobre HTTP dentro de la red de Docker; clave de acceso y clave secreta en `.env` | Sin cuota externa; la aplicación limita a 12 fotos por vehículo, 10 MB por foto y formatos de imagen admitidos | Si falla la subida, no se añade la foto y se informa del error; si falla el borrado del fichero, queda un objeto huérfano que se limpia después; el navegador nunca accede a MinIO directamente | MVP, diseñado |
| Resend | Correo transaccional | API REST por HTTPS desde el backend; clave API privada en variables de entorno | Límites del plan contratado (por comprobar antes de producción) | Registrar el fallo y reintento controlado; sin reintentos repetidos si se alcanza el límite | Ampliación |
| OpenStreetMap + Leaflet | Mapa de puntos de recogida y entrega | Teselas por HTTPS, sin clave; sujeto a la política de uso de OSM | Capacidad limitada de los servidores públicos de teselas | Mensaje informativo y dirección en texto; el resto de la página sigue funcionando | Ampliación |
| Puppeteer | Generar el contrato en PDF | Librería en el servidor | Memoria y tiempo de generación por comprobar | No generar con datos incompletos; registrar y reintentar sin duplicar documentos | Ampliación |
| Stripe | Cobro de suscripciones de las empresas | Por definir | Tarifas y condiciones del proveedor | Pagos rechazados, renovaciones fallidas y discrepancias de estado, por diseñar | Ampliación a largo plazo |
| Sentry | Registro de errores en el despliegue previsto | HTTPS | Por comprobar | Los errores siguen en el registro del servidor | Despliegue previsto |

## 4.3. Gestión operativa del sprint 4

### 4.3.1. Cadencia y organización

El sprint 4 se desarrolló del **01/12/2026 al 17/12/2026**, con la defensa el jueves 17/12/2026, siguiendo la dinámica Scrum de los sprints anteriores [1]. El trabajo se articuló sobre las sesiones presenciales de 2.º DAW de los martes (12:00 a 12:55) y los viernes (13:00 a 14:55); el martes 08/12/2026 fue festivo (Día de la Inmaculada). La épica del sprint (#89) se dividió en seis fases y veinte tareas, registradas como *issues* en el tablero de GitHub Projects del equipo [2]:

**Tabla 4.25.** Fases y tareas del sprint 4.

| Fase | Tareas | Apartado de este capítulo |
|---|---|---|
| 1. Análisis de requisitos | T-01 perfiles, T-02 RF, T-03 RNF, T-04 RN | 4.1.1 a 4.1.4 |
| 2. Historias de usuario y casos de uso | T-05 historias de usuario, T-06 diagrama de casos de uso | 4.1.5 |
| 3. Diseño de arquitectura | T-07 arquitectura general, T-08 arquitectura software y módulos, T-09 comunicación y contratos de API | 4.2.1 y 4.2.2 |
| 4. Diseño de la base de datos | T-10 conceptual, T-11 lógico, T-12 físico, T-13 diccionario de datos | 4.2.3 |
| 5. Seguridad e integraciones | T-14 autenticación y autorización, T-15 protección de datos, T-16 validaciones y errores, T-17 integraciones | 4.2.4 y 4.2.5 |
| 6. Priorización, trazabilidad y cierre | T-18 MoSCoW, T-19 matriz de trazabilidad, T-20 revisión e integración | 4.1.6, 4.1.7 y 4.3 |

Durante el sprint, las tareas se desarrollaron en paralelo y aparecieron diferencias entre ellas (por ejemplo, sesión en el servidor frente a JWT, o tres formas distintas de guardar las imágenes). El equipo las resolvió en una revisión de coherencia el 15/12/2026, cuyas decisiones aplica este capítulo: JWT en cookie según la T-14, MinIO para los ficheros, MVP de tres perfiles sin invitaciones, modelo de datos de la T-10 y la T-11 como referencia y la palabra «diseñado», no «implementado», para todo lo que aún no existe en el código.

### 4.3.2. Roles del sprint

**Tabla 4.26.** Roles del equipo en el sprint 4.

| Rol del SOW | Responsable | Tareas asignadas en GitHub |
|---|---|---|
| Product Owner (PO) | Álvaro | T-02, T-03, T-07, T-09 y T-18; T-14 con Adrián |
| Scrum Master (SM) | Hugo | T-04, T-05 y T-20 |
| Backend & Data Lead | Adrián | T-01, T-12, T-13, T-15 y T-17; T-14 con Álvaro |
| DevOps & QA | Manuel | T-06, T-08, T-16 y T-19 |

Los modelos conceptual y lógico (T-10 y T-11) se asignaron a todo el equipo.

### 4.3.3. Matriz RACI

**Tabla 4.27.** Matriz RACI del sprint 4 (R: ejecuta; A: responde de la aceptación final; C: consultado; I: informado).

| Paquete de trabajo | PO (Álvaro) | SM (Hugo) | Backend & Data (Adrián) | DevOps & QA (Manuel) |
|---|:-:|:-:|:-:|:-:|
| Perfiles, RF, RNF, reglas de negocio y priorización MoSCoW | A | C | C | I |
| Historias de usuario, casos de uso y diagrama UML | R | C | I | C |
| Visión general, arquitectura software y comunicación entre componentes | C | R | R | C |
| Diseño de la base de datos (conceptual, lógico, físico y diccionario) | I | C | R | C |
| Diseño de seguridad (RBAC, RGPD, validaciones) e integraciones | I | C | R | A |
| Matriz de trazabilidad, revisión de calidad (DoD) y cierre | C | R | I | R |

### 4.3.4. Definición de Hecho (DoD)

**Tabla 4.28.** Estado de la Definición de Hecho del sprint 4 a 17/12/2026.

| Criterio | Estado | Evidencia |
|---|---|---|
| 1. Trazabilidad completa | Cumplido | Los 23 RF tienen historia, caso de uso y fila en la matriz (Tablas 4.9 y 4.10) |
| 2. Coherencia arquitectónica | Cumplido en el diseño; diagramas por actualizar en el repositorio | Diagramas de casos de uso, arquitectura, secuencia, conceptual y lógico (Figuras 4.1 a 4.8), coherentes tras la revisión del 15/12. En `docs/Sprint - 4/diagramas/` están los de la T-06, la T-08 y la T-11; falta subir el modelo conceptual y sustituir los de la T-08 por la versión con JWT |
| 3. Modelo físico ejecutable | Pendiente | El diseño físico y el diccionario están definidos (apartados 4.2.3.3 y 4.2.3.4); el script se reescribirá a partir de ellos |
| 4. Seguridad verificada por diseño | Cumplido | Matriz RBAC (Tabla 4.22), reglas de validación en el servidor (4.2.4.3), variables de `.env.example` (Tabla 4.23) y formato estándar de errores |
| 5. Validación en equipo | Parcial | Las tareas se revisaron y cerraron en el tablero; la integración mediante *pull request* en `develop` y la etiqueta `v0.4.0` quedan pendientes |

*[Nota para el equipo: esta tabla refleja lo comprobado en GitHub el 17/12/2026 (solo existe la rama `main` y no hay etiquetas). Actualizarla si cambia antes de la entrega.]*

### 4.3.5. Siguiente sprint

El diseño de este capítulo es la base del desarrollo del MVP. Antes de empezar a programar, el equipo debe: confirmar las propuestas marcadas con \* en los modelos de datos, estimar el valor, el esfuerzo y el sprint objetivo de cada requisito (Tabla 4.8), reescribir el script de la base de datos según el modelo de referencia y crear el `.env.example` con las variables de la Tabla 4.23.

## Referencias del capítulo

[1] K. Schwaber y J. Sutherland, «The Scrum Guide», nov. 2020. [En línea]. Disponible en: https://scrumguides.org/scrum-guide.html

[2] Equipo MAHARent, «T-01 — Identificación y definición de perfiles de usuario», *issue* #91, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/91

[3] Equipo MAHARent, «T-02 — Definición de requisitos funcionales (RF)», *issue* #92, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/92

[4] Equipo MAHARent, «T-03 — Definición de requisitos no funcionales (RNF)», *issue* #94, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/94

[5] Equipo MAHARent, «T-05 — Elaboración de historias de usuario», *issue* #101, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/101

[6] Equipo MAHARent, «T-04 — Definición de reglas de negocio (RN)», *issue* #96, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/96

[7] Equipo MAHARent, «T-06 — Elaboración del diagrama UML de casos de uso», *issue* #103, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/103

[8] Equipo MAHARent, «T-18 — Priorización de requisitos mediante MoSCoW», *issue* #102, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/102

[9] Equipo MAHARent, «T-08 — Definición de la arquitectura software y módulos», *issue* #98, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/98

[10] Equipo MAHARent, «T-09 — Diseño de comunicación y contratos de API», *issue* #100, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/100

[11] Equipo MAHARent, «T-19 — Elaboración de la matriz de trazabilidad», *issue* #104, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/104

[12] Equipo MAHARent, «T-07 — Diseño de la arquitectura general de MAHARent», *issue* #95, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/95

[13] Equipo MAHARent, «T-08 — Definición de la arquitectura software y módulos», v1.1 y actualización del 15/12, *issue* #98, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/98

[14] Equipo MAHARent, «T-09 — Contrato de API REST y diagramas de secuencia UML», *issue* #100, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/100

[15] Equipo MAHARent, «T-10 — Diseño del modelo conceptual de datos», *issue* #106, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/106

[16] Equipo MAHARent, «T-11 — Diseño del modelo lógico de datos», *issue* #108, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/108

[17] Equipo MAHARent, «T-14 — Diseño del sistema de autenticación y autorización», *issue* #112, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/112

[18] Equipo MAHARent, «T-12 — Diseño del modelo físico y script de base de datos», *issue* #109, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/109

[19] Equipo MAHARent, «T-13 — Elaboración del diccionario de datos», *issue* #110, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/110

[20] Equipo MAHARent, «T-16 — Diseño de validaciones y gestión de errores», v2.0, *issue* #114, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/114

[21] Equipo MAHARent, «T-17 — Análisis y documentación de integraciones externas», *issue* #115, GitHub, dic. 2026. [En línea]. Disponible en: https://github.com/alvarops11/MAHARent/issues/115

[22] Cucumber, «Gherkin Reference». [En línea]. Disponible en: https://cucumber.io/docs/gherkin/reference/

[23] S. Brown, «The C4 model for visualising software architecture». [En línea]. Disponible en: https://c4model.com/

[24] A. Wiggins, «The Twelve-Factor App», 2017. [En línea]. Disponible en: https://12factor.net/es/

[25] M. Jones, J. Bradley y N. Sakimura, «JSON Web Token (JWT)», RFC 7519, IETF, may. 2015. [En línea]. Disponible en: https://www.rfc-editor.org/rfc/rfc7519

[26] Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales (Reglamento general de protección de datos), *Diario Oficial de la Unión Europea*, L 119, 4 may. 2016. [En línea]. Disponible en: https://eur-lex.europa.eu/eli/reg/2016/679/oj

[27] Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales, *Boletín Oficial del Estado*, núm. 294, 6 dic. 2018. [En línea]. Disponible en: https://www.boe.es/eli/es/lo/2018/12/05/3/con

[28] OWASP Foundation, «Cross Site Scripting Prevention Cheat Sheet». [En línea]. Disponible en: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html

[29] OWASP Foundation, «Cross-Site Request Forgery Prevention Cheat Sheet». [En línea]. Disponible en: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html

[30] Mongoose, «Mongoose API: sanitizeFilter». [En línea]. Disponible en: https://mongoosejs.com/docs/api/mongoose.html

[31] MinIO, «MinIO Object Storage for Container». [En línea]. Disponible en: https://min.io/docs/minio/container/index.html
