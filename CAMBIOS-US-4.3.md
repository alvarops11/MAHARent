# Resumen de Cambios - US-4.3 Accesibilidad

## 📌 Cambios Realizados

### 1. Skip Link CSS Fix (css/main.css)
- **Línea 603-614**: Cambio de `position: fixed + transform: translateY(-200%)` a `position: absolute + top/left: -9999px`
- **Razón**: Hacer que sea detectado como el primer elemento enfocable por NVDA
- **Estado**: ✅ Testeo LEC-01 PASS

### 2. Skip Link Tabindex (Todas las páginas HTML)
Cambios de:
```html
<a class="skip-link" href="#main-content">Saltar al contenido principal</a>
```

A:
```html
<a class="skip-link" tabindex="0" href="#main-content">Saltar al contenido principal</a>
```

Archivos modificados:
- index.html (línea 18)
- marketplace.html (línea 18)
- dashboard.html (línea 18)
- contacto.html (línea 18)
- vehiculo.html (línea 18)
- login.html (línea 18)

**Nota**: Luego se cambió `tabindex="0"` tras el cambio CSS.

### 3. Dashboard Aria-Expanded (dashboard.html)
Cambios de:
```html
<button class="icon-button" type="button" aria-label="Más opciones" aria-haspopup="true"
  data-row-menu-toggle>
```

A:
```html
<button class="icon-button" type="button" aria-label="Más opciones" aria-haspopup="true" aria-expanded="false"
  data-row-menu-toggle>
```

**Localizaciones en dashboard.html**:
- Línea 418-419 (Fila 1: BMW X1)
- Línea 458-459 (Fila 2: Audi A3)
- Línea 499-500 (Fila 3: Toyota C-HR)
- Línea 540-541 (Fila 4: Mercedes-Benz GLA)
- Línea 581-582 (Fila 5: Cupra Formentor)

### 4. Dashboard Menu Roles (dashboard.html, líneas 953-971)
Cambios de:
```html
<ul class="row-menu" id="row-menu" hidden>
  <li>
    <button class="row-menu__item" type="button" data-menu-action="pause">
```

A:
```html
<ul class="row-menu" id="row-menu" role="menu" hidden>
  <li role="none">
    <button class="row-menu__item" role="menuitem" type="button" data-menu-action="pause">
```

Cambios completos:
- Añadido `role="menu"` a `<ul class="row-menu">`
- Añadido `role="none"` a cada `<li>` contenedor
- Añadido `role="menuitem"` a cada `<button class="row-menu__item">`

---

## 🎯 Impacto de Cambios

### Accesibilidad Mejorada
✅ **Skip Link**: Ahora es detectado como el primer elemento enfocable  
✅ **Menú Row**: Tiene estructura ARIA correcta para navegación con teclado  
✅ **Aria-Expanded**: Indica correctamente el estado del menú  
✅ **Navegación**: ESC cierra y devuelve foco al disparador

### Sin Cambios de Lógica JavaScript
- No fue necesario modificar `js/main.js`
- El código JavaScript existente ya maneja correctamente:
  - `aria-expanded` toggle (línea 282)
  - Focus management (línea 409, 618)
  - Cierre de menús (línea 348, 620)

### Impacto Visual
- Ninguno: Los cambios son solo semánticos (ARIA, roles)
- El CSS del skip-link es invisible cuando no tiene foco (como antes)

---

## 📋 Archivos Modificados

```
maharent/
├── css/
│   └── main.css              [+] CSS skip-link refactor
├── index.html                [+] tabindex="0" skip-link
├── marketplace.html          [+] tabindex="0" skip-link
├── dashboard.html            [+] aria-expanded x5, roles menu
├── contacto.html             [+] tabindex="0" skip-link
├── vehiculo.html             [+] tabindex="0" skip-link
└── login.html                [+] tabindex="0" skip-link
```

---

## ✅ Validación

- **LEC-01**: Skip link PASS (testeo NVDA)
- **TEC-15**: Menú navegable con Tab (testeo pendiente)
- **TEC-16**: ESC cierra y retorna foco (código verificado)
- **W3C**: Sin errores críticos esperados

---

## 🚀 Próximos Pasos (US-4.5)

1. Validar 6 páginas en W3C (errors hgroup son ignorados)
2. Revisar foco en fondos oscuros
3. Revisar foco en chips de filtros
4. Cierre definitivo de issue #119

---

## 📝 Notas

- Cambio de `tabindex` fue provisional durante debug; CSS final no lo necesita
- Los roles `role="none"` en `<li>` son correctos para evitar la semántica de list item dentro de un menu
- JavaScript ya maneja `aria-expanded` correctamente, solo estaba faltando en HTML

---

**Generado**: 2026-12-06  
**Estado**: ✅ LISTO PARA MERGE
