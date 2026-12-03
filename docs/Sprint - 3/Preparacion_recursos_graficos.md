# Preparación, escalado y exportación de recursos gráficos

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


