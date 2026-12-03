# 🚗 MAHARent — Documentación Estratégica, Técnica y Funcional

> **MAHARent** es un **SaaS + Marketplace de renting de vehículos** que conecta empresas de renting y clientes en una misma plataforma, permitiendo gestionar desde alquileres por días sueltos hasta contratos de larga duración.

---

## Índice

- [Parte I: público objetivo](#parte-i)
- [Parte II: análisis de la competencia](#parte-ii)
- [Parte III: funcionalidades](#parte-iii)
- [Referencias](#referencias)

---

<a id="parte-i"></a>
## PARTE I: NUESTRO PÚBLICO OBJETIVO (TARGET MARKET)

### ¿Por qué decidimos abrir la plataforma al largo plazo?

Al analizar las noticias y datos recientes del sector (como los informes de la **Asociación Española de Renting de Vehículos - AER** y artículos de *El Periódico* en 2026), vimos claro que el mercado del renting en España no para de crecer y ya supera el millón de vehículos en circulación [1], [2]. Pero lo más interesante para nuestro proyecto fue descubrir que este crecimiento no viene solo de las grandes empresas, sino de particulares, autónomos y Pymes, cuyos contratos de media y larga duración han subido más de un 11% [1], [2].

Por esta razón, en lugar de limitar **MAHARent** a un alquiler puntual de pocos días o semanas, decidimos diseñar una arquitectura totalmente flexible [1], [2]. Nuestra plataforma permite gestionar desde alquileres por días sueltos hasta contratos de varios años (multianuales), adaptándonos directamente a lo que más está demandando el mercado actual en España [1].

---

### 1. Objetivo B2B (Oferta: Empresas y Proveedores de Flotas)

Aquí englobamos a las empresas y profesionales que van a utilizar la parte **SaaS de MAHARent** para digitalizar la gestión de sus coches, organizar sus calendarios de reserva y publicar su oferta directamente en nuestro Marketplace [1], [4].

#### A. ¿A qué empresas nos dirigimos?

- **Pymes de Renting Local y Concesionarios:** Son empresas de alquiler tradicionales que no tienen el presupuesto ni el equipo técnico para desarrollar una web compleja con pagos online, gestión de disponibilidad en tiempo real, inteligencia artificial o modelos 3D [1], [2], [4]. Al permitirles publicar a largo plazo, les ayudamos a dar salida a esos coches que tienen parados en stock mediante contratos continuos [1].
- **Concesionarios Oficiales y Compraventas de Ocasión:** Negocios con vehículos automatriculados o parados en exposición a los que quieren sacar rentabilidad mediante fórmulas de suscripción y renting flexible (ya sea a corto, medio o largo plazo) [1].
- **Gestores de Flotas Independientes:** Empresas con flotas corporativas que necesitan un canal digital directo para alquilar sus coches sobrantes en cualquier época del año, tanto para un par de días como para acuerdos de 12 a 48 meses [1].

#### B. Problemas que les resolvemos (Pain Points)

- **Adiós a los procesos manuales:** Muchos siguen gestionando reservas con hojas de Excel, llamadas o correos, lo que provoca errores de fechas, solapamientos y mucha pérdida de tiempo [1].
- **Competencia más justa:** Les cuesta mucho competir con las grandes multinacionales del renting que tienen portales web carísimos y muy optimizados [1].
- **Cero coches parados:** Un coche parado entre contrato y contrato genera gastos fijos (seguros, impuestos, depreciación) sin ingresar un euro [1].

#### C. El valor real que les aportamos con MAHARent

- **Digitalización desde el primer día:** Les entregamos un panel de control (SaaS) completo con gestión automática de reservas, control de stock y pasarela de cobro integrada sin que tengan que gastar en desarrollo [1], [3], [4].
- **Un elemento diferenciador único:** Les permitimos ofrecer a sus clientes visores 3D interactivos en 360° de sus coches generados a partir de fotos normales [1], [2], [4].
- **Gestión eficiente del stock (*Yield Management*):** Tienen total libertad para poner un vehículo disponible por días, meses o años, eliminando por completo los periodos en los que el coche estaría parado [1].

---

### 2. Público Objetivo B2C y B2B2C (Demanda: Usuarios del Marketplace)

En este bloque están los clientes finales (particulares, autónomos y empresas) que entran a nuestro Marketplace para buscar, comparar y alquilar el coche que necesitan con total flexibilidad de tiempo [1], [2], [4].

#### A. Segmento 1: Jóvenes Profesionales y Perfiles Dinámicos (23 a 35 años)

- **Quiénes son:** Usuarios acostumbrados a servicios por suscripción (como Netflix o Spotify) que prefieren pagar por el uso de las cosas antes que comprarlas y atarse a largo plazo [1].
- **Qué necesitan:** Soluciones de movilidad para proyectos de trabajo temporales (de 1 a 12 meses), mudanzas, escapadas de fin de semana o uso diario, sin tener que pagar entradas astronómicas ni firmar permanencias rígidas [1].
- **Por qué nos eligen:** Les encanta que todo el proceso sea 100% digital, poder buscar en la web hablando de forma natural (ej. *"Coche compacto eficiente para viajar este fin de semana"*), ver el modelo 3D y saber exactamente en qué fecha queda libre el coche [1], [2], [4].

#### B. Segmento 2: Autónomos, Freelancers y PyMEs (Demandantes B2B2C)

- **Quiénes son:** Profesionales independientes y pequeñas empresas que necesitan coches de empresa o furgonetas sin endeudarse con el banco ni asumir riesgos financieros [1]. Es el perfil que más está creciendo en el sector (+11,2% según la AER en 2026) [1].
- **Qué necesitan:** Cubrir tanto picos puntuales de trabajo (temporadas altas, campañas) como sus necesidades habituales de transporte a medio y largo plazo [1].
- **Por qué nos eligen:** Desarrollamos un sistema de tarifas escalonadas con descuentos automáticos según los meses o años que reserven, lo que les permite ahorrar costes operativos y desgravarse el gasto fácilmente [1].

#### C. Segmento 3: Particulares y Familias en Transición o Larga Estancia (30 a 60 años)

- **Quiénes son:** Personas que buscan alquilar a largo plazo como alternativa a comprarse un coche [1], o que están esperando a que el concesionario les entregue un coche nuevo (por retrasos de fábrica) o tienen el suyo en el taller por una avería gorda [1].
- **Qué necesitan:** Saber exactamente qué coche van a recibir, sin letras pequeñas ni sorpresas desagradables (odiamos el típico concepto *"o similar"* de los alquileres tradicionales) [1], [2].
- **Por qué nos eligen:** Gracias a nuestro contador dinámico de días restantes, pueden ver exactamente cuándo se libera el coche real que han visto en la web y reservarlo con total tranquilidad y transparencia [1], [2].

---

<a id="parte-ii"></a>
## PARTE II: BENCHMARKING DE LA COMPETENCIA Y JUSTIFICACIÓN TÉCNICA

### 1. Introducción al Análisis de Mercado

Para posicionar adecuadamente **MAHARent** dentro del sector del renting, suscripción y alquiler de vehículos, llevamos a cabo un estudio comparativo de las plataformas web de la competencia [2]. El objetivo de este análisis no es replicar sus modelos, sino evaluar sus puntos fuertes en diseño visual (UI/UX), funcionalidades clave y sistemas de filtrado, identificar carencias en la experiencia de usuario y definir los factores diferenciadores que justifican nuestra propuesta técnica [2], [8].

A diferencia de las alternativas actuales que segmentan de forma estricta a los usuarios según el plazo contractual, **MAHARent** está concebido para dar respuesta a un público objetivo global [1], [4]. Tal y como señalan informes globales del sector sobre la transición del "ownership" al "usership" [9], [10], el cliente actual demanda modelos de uso flexibles. Nuestra arquitectura unifica las necesidades de clientes particulares y profesionales que buscan cualquier tipo de horizonte temporal: desde alquileres por días sueltos o escapadas puntuales, hasta modelos de movilidad de media y larga duración (varios años), eliminando las barreras contractuales rígidas [1], [9].

El mercado actual se divide en tres categorías principales de competidores:

---

### 2. Análisis Detallado por Tipo de Competidor

#### A. Swipcar y Renting Finders (Agregadores de Renting Tradicional)

- **Estética y Diseño Visual (UI/UX):**
  - Presentan los vehículos en cuadrículas (*grids*) con tarjetas individuales (*cards*), emulando el diseño de un e-commerce tradicional [2].
  - Predominan los fondos limpios con contrastes en colores corporativos llamativos (azules, amarillos o verdes) en los botones de llamada a la acción (CTA) como "Ver oferta" o "Pedir presupuesto" [2], [8].
  - La cuota mensual (ej. 299 €/mes) se muestra en un tamaño tipográfico gigante y resaltada en negrita como principal gancho visual [2].
- **Funcionalidades Clave:**
  - Buscador con filtros dinámicos por cuota máxima, entrada inicial (0 €), plazo (24 a 60 meses) y kilometraje anual [1].
  - Calculadora de cuotas interactiva mediante barras deslizantes (*sliders*) [2].
  - Captación de leads mediante formularios en varios pasos (*wizard*) para evaluar la solvencia bancaria del cliente antes de contactar [2].
- **Carencias Detectadas:** Proceso de contratación manual y lento, ausencia de pago en línea directo, falta de transparencia en la disponibilidad en tiempo real y enfoque exclusivo en contratos rígidos a muy largo plazo que excluyen a usuarios con necesidades temporales más cortas o dinámicas [1], [2], [9].

#### B. Revel y Bipi (Plataformas de Suscripción / Micro-Renting)

- **Estética y Diseño Visual (UI/UX):**
  - Diseño *Mobile-First* de estilo neobancario (inspirado en fintechs como Revolut o N26) [2], [8]. Se caracteriza por un alto minimalismo, uso intensivo del espacio en blanco, esquinas redondeadas y tipografías sans-serif de gran tamaño [2].
  - Tratan el vehículo como un producto o servicio tecnológico (SaaS), empleando fotografías profesionales con fondos neutros o renders [2].
  - Incorporan microinteracciones y animaciones fluidas al pasar el ratón (*hover*) o al cargar elementos [2], [8].
- **Funcionalidades Clave:**
  - Proceso de contratación 100% digital con registro, verificación del carnet de conducir desde la cámara del dispositivo y firma manuscrita en pantalla [2].
  - Pasarela de pago recurrente para cobrar la cuota mensual de forma automatizada (estilo suscripción) [2], [9].
  - Selección de extras mediante interruptores visuales (*toggle switches*) que actualizan la cuota en directo (ej. "Seguro sin franquicia", "Conductor adicional") [2].
- **Carencias Detectadas:** Flotas cerradas de gestión propia (sin apertura a que pymes locales suban su stock) y permanencias mínimas que exigen compromisos de 12 a 36 meses para acceder a tarifas competitivas, dejando fuera al usuario de corta/media duración o alquiler flexible por días [1], [4], [10].

#### C. Rentalcars y Pepecar (Comparadores Rent-A-Car / Alquiler por Días)

- **Estética y Diseño Visual (UI/UX):**
  - Estilo orientado a agencia de viajes con alta densidad de información, priorizando la conversión rápida sobre el minimalismo [2], [8].
  - La cabecera (*Hero Section*) está ocupada casi por completo por un cajón de búsqueda principal (recogida, devolución y fechas) [2].
  - Empleo de colores vivos (rojo, naranja) para transmitir urgencia y escasez ("¡Solo quedan 2 coches!", "Cancelación gratuita") [2], [8].
- **Funcionalidades Clave:**
  - Selector de fechas y horas mediante un componente de calendario doble con validación lógica de rangos [2].
  - Asignación por categorías generales de vehículo ("Económico", "SUV") bajo la etiqueta "o similar", sin garantizar el modelo exacto [2].
  - Filtros de especificaciones técnicas (combustible, tipo de cambio, número de puertas) [2].
- **Carencias Detectadas:** Enfocado exclusivamente al alquiler vacacional de muy corta duración (1 a 15 días) con precios diarios elevados e ineficientes para usuarios o empresas que requieren mantener el vehículo durante meses o años [1], [2].

---

### 3. Matriz Comparativa del Mercado

| Criterio / Plataforma | Agregadores Renting (Swipcar / Renting Finders) [1], [2] | Suscripción de Vehículos (Bipi / Revel) [2], [9] | Comparadores Rent-A-Car (Rentalcars / Pepecar) [2] | Nuestra Propuesta (MAHARent) [1], [2], [10] |
| :--- | :--- | :--- | :--- | :--- |
| **Modelo de Negocio** | Marketplace / Intermediario | Flota propia / Partners cerrados | Agregador vacacional | Marketplace B2B2C + SaaS Abierto |
| **Público y Duración** | Largo plazo (24 a 60 meses) | Medio/Largo plazo (12 a 36 meses) | Muy corto plazo (1 a 30 días) | Público Global Ultra-Flexible (Días, Corto, Medio y Largo Plazo) |
| **Transparencia de Estado** | Oculta; bajo estudio previo | Mostrada según stock general | Por categoría ("o similar") | Indicador de días restantes de liberación en tiempo real |
| **Gestión para Empresas** | Cerrada (Gestión manual) | Centralizada | Vía API de grandes cadenas | Dashboard SaaS autónomo para pymes y flotas |
| **Tecnología Diferencial** | Calculadora con sliders | Verificación de identidad digital | Buscador de fechas tradicional | Visor 3D por IA [5], Chatbot y Buscador Semántico NLP [3] |
| **Pago en Línea** | Recibo bancario tras scoring | Cuota mensual por tarjeta | Pago único vacacional | Pago dinámico integrado por días/meses (Stripe) [6] |

---

### 4. Oportunidades Identificadas y Factores Diferenciadores de MAHARent

Tras contrastar las soluciones existentes, MAHARent fundamenta su propuesta de valor sobre seis ejes donde la competencia presenta carencias o limitaciones técnicas:

1. **Atención a un Público Objetivo Global sin Restricciones Temporales:** Eliminamos la fragmentación del mercado unificando en una sola plataforma la oferta para quienes buscan alquiler por días sueltos, meses específicos o contratos a largo plazo, adaptándose tanto a necesidades particulares como de empresas [1], [4], [9].
2. **Visibilidad Transparente de Ocupación y Liberación:** A diferencia de las webs tradicionales que ocultan la disponibilidad real o trabajan bajo presupuestos manuales, nuestra plataforma incluye un contador dinámico de días restantes para que un vehículo quede libre, permitiendo planificar y reservar con antelación [2], [8].
3. **Visualización 3D Inmersiva con IA:** Superamos las galerías de fotos planas permitiendo a las empresas generar un modelo 3D interactivo en 360° a partir de las imágenes subidas, renderizado mediante estándares WebGL y formatos vectoriales e-commerce (glTF) [5], [7].
4. **Búsqueda Semántica (NLP) y Asistente Virtual:** Sustituimos los buscadores rígidos por un motor de lenguaje natural que interpreta intenciones complejas del usuario (ej. *"Coche familiar eficiente para alquilar 3 meses por proyecto de trabajo"*) y un Chatbot con IA que asesora al cliente en tiempo real [3].
5. **Tarificación Flexible con Descuentos Dinámicos por Tramos:** Cubrimos la brecha entre el alquiler vacacional y el renting tradicional ofreciendo tarificación por días sueltos con escalado y descuentos automáticos según la duración seleccionada (tramos mensuales y anuales) [1], [2], [10].
6. **Democratización B2B vía SaaS:** Proporcionamos a pequeñas y medianas empresas de renting un panel autónomo (*Vendor Dashboard*) para gestionar sus publicaciones, calendarios de ocupación y solicitudes en igualdad de condiciones [1], [6].

---
---

<a id="parte-iii"></a>
## PARTE III: FUNCIONALIDADES PRINCIPALES DE MAHARent

### 🧭 Visión general

| 🏢 Empresas | 🛒 Marketplace | 🤖 Inteligencia artificial |
|---|---|---|
| Gestión de vehículos, publicaciones, solicitudes y rentings | Catálogo, fichas y solicitudes de renting | Buscador inteligente, asistente virtual y generación 3D |

---

### 1. Descripción general

MAHARent es un SaaS + Marketplace de renting de vehículos que permite a las empresas de renting gestionar sus vehículos y publicarlos en un Marketplace, donde los clientes pueden descubrir vehículos, consultar sus características y solicitar un renting.

MAHARent incorpora herramientas de inteligencia artificial, como un asistente virtual y un buscador inteligente, además de una funcionalidad de visualización 3D de vehículos generada a partir de las fotografías proporcionadas por las empresas.

### 2. Gestión de empresas

> 🏢 **Módulo de empresas**  
> Espacio desde el que cada empresa registra sus datos y administra sus vehículos y publicaciones.

Las empresas podrán registrarse en MAHARent y disponer de un panel desde el que gestionar sus vehículos y sus publicaciones.

#### Registro de empresa
Durante el registro, la empresa podrá introducir:
- Nombre de la empresa.
- Logo de la empresa.
- CIF.
- Datos básicos de la empresa.

#### Panel de empresa
Desde el panel de empresa se podrá:
- Crear vehículos.
- Gestionar vehículos.
- Añadir información de los vehículos.
- Añadir fotografías de los vehículos.
- Establecer el precio mensual.
- Indicar la disponibilidad del vehículo.
- Indicar la duración del renting.
- Publicar vehículos en el Marketplace.
- Gestionar los vehículos publicados.
- Gestionar las solicitudes de clientes.
- Gestionar los rentings activos.
- Consultar cuánto tiempo lleva cada vehículo en renting.

### 3. Gestión de vehículos

> 🚗 **Flota de vehículos**  
> Cada empresa puede gestionar la información, fotografías, precio, disponibilidad y duración del renting de sus vehículos.

Cada empresa podrá gestionar los vehículos que forman parte de su flota. Para cada vehículo se podrá añadir:
- Información del vehículo.
- Fotografías.
- Precio mensual.
- Disponibilidad.
- Duración del renting.
- Información y descripción del vehículo.

Los vehículos podrán ser publicados en el Marketplace para que los clientes puedan consultarlos y solicitar un renting.

### 4. Marketplace

> 🛒 **Marketplace**  
> Espacio público donde los clientes pueden descubrir vehículos de diferentes empresas y solicitar un renting.

El Marketplace será el espacio público de MAHARent donde los clientes podrán descubrir los vehículos disponibles de las diferentes empresas.

#### Catálogo de vehículos
El Marketplace contará con un catálogo de vehículos publicados por las empresas. Los usuarios podrán:
- Ver vehículos disponibles.
- Consultar la información de cada vehículo.
- Consultar fotografías.
- Consultar el precio.
- Consultar las condiciones del renting.
- Solicitar un renting.

#### Ficha del vehículo
Cada vehículo contará con una página propia donde se mostrará su información, incluyendo:
- Fotografías.
- Información del vehículo.
- Descripción.
- Precio mensual.
- Disponibilidad.
- Duración del renting.
- Condiciones del renting.
- Modelo 3D cuando esté disponible.

### 5. Buscador inteligente

> 🔎 **Búsqueda mediante lenguaje natural**  
> El usuario puede utilizar términos como *“coche familiar”*, *“SUV económico”* o *“coche pequeño para ciudad”*.

MAHARent contará con un buscador inteligente basado en palabras clave y lenguaje natural. El objetivo es que el usuario pueda buscar vehículos utilizando términos relacionados con lo que necesita, sin tener que conocer exactamente los datos del vehículo.

El buscador podrá interpretar palabras clave presentes en las descripciones de los vehículos. Por ejemplo, un usuario podrá buscar conceptos como:
- "Coche familiar"
- "SUV económico"
- "Coche para viajar"
- "Vehículo automático"
- "Coche pequeño para ciudad"

El sistema utilizará la información disponible de los vehículos y sus descripciones para mostrar resultados relacionados con la búsqueda.

### 6. Asistente virtual con IA

> 🤖 **Asistente virtual**  
> Interfaz conversacional orientada a ayudar al usuario a encontrar vehículos y definir qué tipo de vehículo necesita.

MAHARent contará con un asistente virtual basado en inteligencia artificial. El asistente tendrá como objetivo ayudar a los usuarios a utilizar el Marketplace y encontrar vehículos.

Entre sus funciones estarán:
- Responder preguntas sobre los vehículos.
- Ayudar al usuario a encontrar vehículos.
- Interpretar búsquedas realizadas mediante lenguaje natural.
- Ayudar al usuario a definir qué tipo de vehículo está buscando.
- Recomendar vehículos en función de las necesidades indicadas por el usuario.

El asistente funcionará como una interfaz conversacional para facilitar la búsqueda de vehículos dentro de MAHARent.

### 7. Generación de modelos 3D mediante IA

> 🧊 **Visualización 3D**  
> Los modelos 3D se generan a partir de fotografías proporcionadas por las empresas y quedan asociados al vehículo.

Una de las funcionalidades diferenciales de MAHARent será la posibilidad de generar un modelo 3D de un vehículo a partir de las fotografías que la empresa haya añadido desde su panel.

#### Funcionamiento
1. La empresa añade las fotografías del vehículo.
2. Desde el panel de empresa podrá solicitar la generación del modelo 3D.
3. El sistema utilizará las fotografías disponibles para generar el modelo 3D.
4. El modelo generado quedará asociado al vehículo.
5. El modelo 3D estará disponible en la ficha del vehículo dentro del Marketplace.

```text
📸 Fotografías
      │
      ▼
🏢 Panel de empresa
      │
      ▼
🤖 Generación mediante IA
      │
      ▼
🧊 Modelo 3D asociado al vehículo
      │
      ▼
🛒 Visualización en Marketplace
```

#### Visualización 3D
Los usuarios del Marketplace podrán visualizar el vehículo mediante el modelo 3D. La visualización permitirá interactuar con el vehículo para poder observarlo desde diferentes perspectivas. Esta funcionalidad permitirá ofrecer una experiencia más visual e interactiva que una ficha basada únicamente en fotografías.

### 8. Solicitudes de renting

> 📝 **Solicitud de renting**  
> El cliente puede realizar una solicitud desde el Marketplace y la empresa puede recibirla y gestionarla.

Los usuarios podrán realizar solicitudes sobre los vehículos publicados en el Marketplace. Las empresas podrán:
- Recibir solicitudes de clientes.
- Consultar las solicitudes recibidas.
- Gestionar las solicitudes.
- Gestionar los rentings activos.

Los vehículos y sus solicitudes estarán vinculados a la empresa correspondiente.

### 9. Gestión de rentings

> 📊 **Rentings activos**  
> La empresa puede consultar los vehículos actualmente en renting, su tiempo en renting y su estado.

Desde el panel de empresa se podrán gestionar los rentings activos. La empresa podrá consultar:
- Vehículos actualmente en renting.
- Tiempo que lleva cada vehículo en renting.
- Estado de los vehículos.

Esta información permitirá a la empresa tener una visión sencilla de sus vehículos y de los rentings activos.

### 10. Administración de MAHARent

> ⚙️ **Administración interna**  
> La plataforma dispone de una gestión interna para empresas, usuarios, vehículos, publicaciones, solicitudes y suscripciones.

MAHARent contará con una gestión interna para administrar la plataforma. La administración podrá gestionar:
- Empresas registradas.
- Usuarios.
- Vehículos.
- Publicaciones del Marketplace.
- Solicitudes.
- Suscripciones de empresas.

### 11. Resumen de funcionalidades

#### Empresas
- Registro de empresa (Nombre, Logo, CIF, Datos básicos).
- Panel de empresa.
- Gestión e información de vehículos (Fotografías, Precio mensual, Disponibilidad, Duración del renting).
- Publicación en Marketplace y gestión de publicaciones.
- Gestión de solicitudes y rentings activos.
- Consulta del tiempo que lleva cada vehículo en renting.
- Generación de modelos 3D a partir de fotografías.

#### Marketplace
- Catálogo de vehículos y filtros básicos.
- Buscador inteligente (búsqueda mediante palabras clave e interpretación de descripciones).
- Ficha de vehículo (Fotografías, Información, Descripción, Precio mensual, Disponibilidad, Duración y condiciones del renting).
- Solicitud de renting.
- Visualización 3D e interacción con el modelo 3D.

#### Inteligencia artificial
- Asistente virtual (respuestas sobre vehículos, ayuda en la búsqueda, interpretación de lenguaje natural, ayuda para definir necesidades y recomendación de vehículos).
- Generación de modelos 3D a partir de fotografías.

#### Administración
- Gestión de empresas, usuarios, vehículos, publicaciones, solicitudes y suscripciones.

### 12. Concepto general de MAHARent

> 🔗 **MAHARent conecta dos partes**
>
> **Empresa** → gestiona y publica vehículos  
> **Cliente** → descubre, consulta y solicita vehículos  
> **Plataforma** → conecta ambos procesos

MAHARent conecta a empresas de renting y clientes en una misma plataforma. Las empresas utilizan MAHARent para gestionar sus vehículos y publicarlos en el Marketplace. Los clientes utilizan el Marketplace para encontrar vehículos mediante búsquedas tradicionales o mediante herramientas de inteligencia artificial.

La plataforma añade una experiencia diferencial mediante un asistente virtual con IA, un buscador inteligente y modelos 3D de los vehículos generados a partir de sus fotografías.

#### 🔄 Flujo principal de MAHARent

```text
┌──────────────┐
│ 🏢 EMPRESA   │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│ Registra sus         │
│ vehículos            │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 📸 Añade fotografías │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 🤖 Genera modelo 3D │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 📢 Publica vehículo │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 🛒 MARKETPLACE       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 👤 Cliente encuentra │
│    el vehículo       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 🔎 Consulta info +   │
│    modelo 3D         │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 📝 Realiza solicitud │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 🏢 Empresa gestiona  │
│    el renting        │
└──────────────────────┘
```

#### 🧩 Resumen visual

| Área | Contenido |
|---|---|
| 🏢 **Empresas** | Registro, panel, vehículos, publicaciones, solicitudes y rentings |
| 🚗 **Vehículos** | Información, fotografías, precio, disponibilidad y duración |
| 🛒 **Marketplace** | Catálogo, fichas, condiciones y solicitudes |
| 🔎 **Buscador** | Palabras clave, lenguaje natural y descripciones |
| 🤖 **IA** | Asistente virtual y generación de modelos 3D |
| 🧊 **3D** | Generación desde fotografías e interacción con el modelo |
| ⚙️ **Administración** | Empresas, usuarios, vehículos, publicaciones, solicitudes y suscripciones |

---
---

<a id="referencias"></a>
## Referencias (formato IEEE)

[1] Asociación Española de Renting de Vehículos (AER), «Estadísticas del sector del renting y datos de matriculaciones en España», *AER Prensa*, 2026. [En línea]. Disponible en: https://ae-renting.es/prensa-noticias/notas-de-prensa/ [Accedido: 29-sep-2026].

[2] *El Periódico*, «El renting de vehículos rompe récords en España: supera el millón de unidades en parque», *Sección Motor*, jul. 2026. [En línea]. Disponible en: https://www.elperiodico.com/es/motor/20260721/renting-vehiculos-rompe-records-espana-132640614 [Accedido: 29-sep-2026].

[3] Gartner Research, «Magic Quadrant for Conversational AI Platforms and Natural Language Processing in Enterprise Commerce», *Gartner Reports*, 2026. [En línea]. Disponible en: https://www.gartner.com/en/documents/8098097 [Accedido: 29-sep-2026].

[4] *Motor16*, «Particulares y autónomos impulsan el récord del renting en España», *Motor16 Digital*, jul. 2026. [En línea]. Disponible en: https://www.motor16.com/las-ultimas-noticias/record-renting-espana-2026/ [Accedido: 29-sep-2026].

[5] Shopify Commerce Research, «AI 3D Model Generation: Top Tools for Ecommerce and Conversion Uplift Reports», *Shopify Blog*, 2026. [En línea]. Disponible en: https://www.shopify.com/il/blog/ai-3d-model-generation [Accedido: 29-sep-2026].

[6] Supabase Open Source, «Supabase Documentation, Storage Buckets, and PostgreSQL Architecture», 2026. [En línea]. Disponible en: https://supabase.com/docs [Accedido: 29-sep-2026].

[7] Khronos Group, «glTF 2.0 Specification and WebGL Rendering Ecosystem for 3D Commerce», *Khronos Open Standards Documentation*, 2026. [En línea]. Disponible en: https://www.khronos.org/gltf/ [Accedido: 29-sep-2026].

[8] Nielsen Norman Group (NN/g), «Ecommerce User Experience (UX) Research and Design Guidelines», *NN/g Reports*, 2025. [En línea]. Disponible en: https://www.nngroup.com/category/ecommerce/ [Accedido: 29-sep-2026].

[9] Deloitte Global, «Vehicle-as-a-Service: Shifting Customer Demand from Ownership to Usage-Based Models», *Deloitte Automotive Insights*, 2025. [En línea]. Disponible en: https://www.deloitte.com/perspectives/vehicle-as-a-service.html [Accedido: 29-sep-2026].

[10] McKinsey Center for Future Mobility, «How Consumers Are Reshaping the Future of Mobility: Flexible Car Subscriptions and User Trends», *McKinsey & Company Insights*, jul. 2026. [En línea]. Disponible en: https://www.mckinsey.com/features/mckinsey-center-for-future-mobility/our-insights/ [Accedido: 29-sep-2026].
