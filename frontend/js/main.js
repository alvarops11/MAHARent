// Scripts principales de MAHARent: interacciones comunes de la interfaz.
(function () {
  'use strict';

  // Iconos SVG del sprite (assets/icons/sprite.svg). Los nombres usan guiones: 'check-circle'.
  const ICON_SPRITE = 'assets/icons/sprite.svg';

  function setIcon(icon, name) {
    icon.querySelector('use').setAttribute('href', ICON_SPRITE + '#icon-' + name);
  }

  // Mostrar / ocultar contraseña: <button data-toggle-password="id-del-input">
  document.querySelectorAll('[data-toggle-password]').forEach(function (button) {
    const input = document.getElementById(button.dataset.togglePassword);
    const icon = button.querySelector('.icon');
    if (!input) return;

    button.addEventListener('click', function () {
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      button.setAttribute('aria-label', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
      if (icon) setIcon(icon, isHidden ? 'visibility-off' : 'visibility');
    });
  });

  // Menú móvil: <button data-nav-toggle aria-controls="id-del-nav">
  document.querySelectorAll('[data-nav-toggle]').forEach(function (button) {
    const nav = document.getElementById(button.getAttribute('aria-controls'));
    if (!nav) return;

    function setOpen(open) {
      nav.classList.toggle('nav--open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }

    button.addEventListener('click', function () {
      const open = !nav.classList.contains('nav--open');
      setOpen(open);
      if (open) nav.querySelector('a, button')?.focus();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('nav--open')) {
        setOpen(false);
        button.focus();
      }
    });
  });

  // Formularios: validan los campos y muestran mensajes de error accesibles
  // (<p class="field__error" id="id-del-campo-error">). Los data-demo-form no envían nada; los
  // data-api-form avisan con el evento «formulario-valido» y los envía js/formularios.js.
  function mensajeError(field) {
    const validity = field.validity;
    if (validity.valueMissing) return field.dataset.msgRequired || 'Este campo es obligatorio.';
    if (validity.typeMismatch || validity.patternMismatch) return field.dataset.msgFormat || 'El valor no tiene el formato correcto.';
    return field.validationMessage;
  }

  function validarCampo(field) {
    const errorEl = document.getElementById(field.id + '-error');
    const valido = field.checkValidity();

    if (errorEl) {
      errorEl.textContent = valido ? '' : mensajeError(field);
      errorEl.hidden = valido;
    }

    if (valido) field.removeAttribute('aria-invalid');
    else field.setAttribute('aria-invalid', 'true');

    return valido;
  }

  document.querySelectorAll('[data-demo-form], [data-api-form]').forEach(function (form) {
    const status = form.querySelector('[data-form-status]');
    const campos = Array.from(form.querySelectorAll('[required], [pattern]'));

    // Tras el primer intento de envío, cada campo se revalida en cuanto cambia su valor.
    campos.forEach(function (field) {
      field.addEventListener('input', function () {
        if (form.dataset.submitted) validarCampo(field);
      });
      field.addEventListener('change', function () {
        if (form.dataset.submitted) validarCampo(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      form.dataset.submitted = 'true';

      let primerCampoInvalido = null;
      campos.forEach(function (field) {
        const valido = validarCampo(field);
        if (!valido && !primerCampoInvalido) primerCampoInvalido = field;
      });

      if (primerCampoInvalido) {
        if (status) status.hidden = true;
        primerCampoInvalido.focus();
        return;
      }

      if (form.hasAttribute('data-api-form')) {
        form.dispatchEvent(new CustomEvent('formulario-valido'));
      } else if (status) {
        status.hidden = false;
      }
    });
  });

  // Filtro de listados: <div data-filter-group="id-lista"> con botones data-filter y elementos data-category
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    const list = document.getElementById(group.dataset.filterGroup);
    if (!list) return;
    const buttons = group.querySelectorAll('[data-filter]');

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        buttons.forEach(function (other) {
          const active = other === button;
          other.setAttribute('aria-pressed', String(active));
          other.classList.toggle('view-toggle__button--active', active);
        });
        list.querySelectorAll('[data-category]').forEach(function (item) {
          item.hidden = button.dataset.filter !== 'all' && item.dataset.category !== button.dataset.filter;
        });
        // Aviso para lectores de pantalla: cuántos elementos quedan tras filtrar.
        const status = document.querySelector('[data-filter-status="' + list.id + '"]');
        if (status) {
          const total = list.querySelectorAll('[data-category]:not([hidden])').length;
          status.textContent = button.textContent.trim() + ': ' + total + (total === 1 ? ' oferta' : ' ofertas');
        }
      });
    });
  });

  // Detalle de vehículo: galería con miniaturas <button data-gallery-thumb> y contador.
  // El clic se escucha en la galería porque las miniaturas se crean al llegar los datos.
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    gallery.addEventListener('click', function (event) {
      const thumb = event.target.closest('[data-gallery-thumb]');
      if (!thumb) return;
      const image = gallery.querySelector('[data-gallery-image]');
      const counter = gallery.querySelector('[data-gallery-counter]');
      const thumbs = Array.from(gallery.querySelectorAll('[data-gallery-thumb]'));
      const thumbImage = thumb.querySelector('img');

      thumbs.forEach(function (other) {
        const active = other === thumb;
        other.classList.toggle('gallery__thumb--active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      if (counter) counter.textContent = (thumbs.indexOf(thumb) + 1) + ' / ' + thumbs.length + ' fotos';
      image.classList.add('gallery__image--busy');
      image.src = thumb.dataset.gallerySrc || thumbImage.src;
      image.alt = thumb.dataset.galleryAlt || thumbImage.alt;
      setTimeout(function () {
        image.classList.remove('gallery__image--busy');
      }, 150);
    });
  });

  // Desplazamiento suave a una sección: <button data-scroll-to="id">
  document.querySelectorAll('[data-scroll-to]').forEach(function (button) {
    button.addEventListener('click', function () {
      const target = document.getElementById(button.dataset.scrollTo);
      if (!target) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      // El foco también pasa a la sección (tabindex="-1"): el siguiente Tab sigue desde ahí.
      target.focus({ preventScroll: true });
    });
  });

  // Favorito: <button data-fav-toggle aria-pressed> con <span data-fav-label>
  document.querySelectorAll('[data-fav-toggle]').forEach(function (button) {
    const label = button.querySelector('[data-fav-label]');
    button.addEventListener('click', function () {
      const pressed = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(pressed));
      if (label) label.textContent = pressed ? 'En favoritos' : 'Añadir a favoritos';
    });
  });

  // Solicitud de renting (demostración): <button data-request-cta data-request-message>
  document.querySelectorAll('[data-request-cta]').forEach(function (button) {
    button.addEventListener('click', function () {
      window.alert(button.dataset.requestMessage || 'Solicitud iniciada.');
    });
  });

  // Visor 3D: <model-viewer> controla la cámara mediante ratón, tacto y acciones accesibles.
  document.querySelectorAll('[data-viewer]').forEach(function (viewer) {
    const model = viewer.querySelector('[data-viewer-model]');
    const angleLabel = viewer.querySelector('[data-viewer-angle]');
    if (!model) return;

    function updateAngle() {
      if (!angleLabel || typeof model.getCameraOrbit !== 'function') return;
      const orbit = model.getCameraOrbit();
      const degrees = Math.round(((orbit.theta * 180 / Math.PI) % 360 + 360) % 360);
      angleLabel.textContent = 'Perspectiva: ' + degrees + '°';
    }

    model.addEventListener('camera-change', updateAngle);

    viewer.addEventListener('click', function (event) {
      const button = event.target.closest('[data-viewer-action]');
      if (!button) return;
      const value = Number(button.dataset.viewerValue);

      switch (button.dataset.viewerAction) {
        case 'rotate': {
          const orbit = model.getCameraOrbit();
          orbit.theta += value * Math.PI / 180;
          model.cameraOrbit = orbit.toString();
          break;
        }
        case 'zoom': {
          const orbit = model.getCameraOrbit();
          orbit.radius = Math.max(0.1, orbit.radius * (value > 0 ? 0.85 : 1.15));
          model.cameraOrbit = orbit.toString();
          break;
        }
        case 'reset':
          model.cameraOrbit = '0deg 70deg 105%';
          break;
      }
    });
  });

  // Marketplace: cambio de vista <div data-view-toggle="id-lista"> con botones data-view="grid|list"
  document.querySelectorAll('[data-view-toggle]').forEach(function (group) {
    const list = document.getElementById(group.dataset.viewToggle);
    if (!list) return;
    const buttons = group.querySelectorAll('[data-view]');

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        const isList = button.dataset.view === 'list';
        buttons.forEach(function (other) {
          const active = other === button;
          other.setAttribute('aria-pressed', String(active));
          other.classList.toggle('view-toggle__button--active', active);
        });
        list.classList.toggle('results__list--list', isList);
        list.querySelectorAll('.vehicle-card').forEach(function (card) {
          card.classList.toggle('vehicle-card--list', isList);
        });
      });
    });
  });

  // Marketplace: favorito en tarjeta <button data-favorite aria-pressed>. El clic se escucha
  // en el documento porque las tarjetas se crean al llegar los datos de la API.
  document.addEventListener('click', function (event) {
    const button = event.target.closest('[data-favorite]');
    if (!button) return;
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  });

  // Marketplace: valor de un rango en un <output>: <input type="range" data-range-output="id" data-range-template="Hasta {value} €">
  // Con data-range-max-text, en el máximo se muestra ese texto en lugar del valor.
  document.querySelectorAll('[data-range-output]').forEach(function (range) {
    const output = document.getElementById(range.dataset.rangeOutput);
    if (!output) return;
    const template = range.dataset.rangeTemplate || '{value}';

    function sync() {
      const enMaximo = range.value === range.max && range.dataset.rangeMaxText;
      const texto = enMaximo ? range.dataset.rangeMaxText : template.replace('{value}', range.value);
      output.textContent = texto;
      range.setAttribute('aria-valuetext', texto);
    }

    range.addEventListener('input', sync);
    if (range.form) range.form.addEventListener('reset', function () { setTimeout(sync, 0); });
  });

  // Marketplace: panel de filtros plegable en móvil: <button data-filters-toggle aria-controls="id">
  document.querySelectorAll('[data-filters-toggle]').forEach(function (button) {
    const body = document.getElementById(button.getAttribute('aria-controls'));
    if (!body) return;

    button.addEventListener('click', function () {
      const open = body.classList.toggle('filters__body--open');
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Ocultar filtros' : 'Mostrar filtros');
    });
  });
})();
