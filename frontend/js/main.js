// Scripts principales de MAHARent: interacciones comunes de la interfaz.
(function () {
  'use strict';

  // Iconos SVG del sprite (assets/icons/sprite.svg). Los nombres usan guiones: 'check-circle'.
  const ICON_SPRITE = 'assets/icons/sprite.svg';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function setIcon(icon, name) {
    icon.querySelector('use').setAttribute('href', ICON_SPRITE + '#icon-' + name);
  }

  function createIcon(name, size) {
    const icon = document.createElementNS(SVG_NS, 'svg');
    icon.setAttribute('class', 'icon icon--' + size);
    icon.setAttribute('aria-hidden', 'true');
    icon.appendChild(document.createElementNS(SVG_NS, 'use'));
    setIcon(icon, name);
    return icon;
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

  // Formularios de demostración: validan los campos obligatorios, muestran mensajes de error
  // accesibles (<p class="field__error" id="id-del-campo-error">) y evitan el envío real.
  function mensajeError(field) {
    const validity = field.validity;
    if (validity.valueMissing) return field.dataset.msgRequired || 'Este campo es obligatorio.';
    if (validity.typeMismatch) return field.dataset.msgFormat || 'El valor no tiene el formato correcto.';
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

  document.querySelectorAll('[data-demo-form]').forEach(function (form) {
    const status = form.querySelector('[data-form-status]');
    const campos = Array.from(form.querySelectorAll('[required]'));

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

      if (status) status.hidden = false;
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

  // Detalle de vehículo: galería con miniaturas <button data-gallery-thumb> y contador
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    const image = gallery.querySelector('[data-gallery-image]');
    const counter = gallery.querySelector('[data-gallery-counter]');
    const thumbs = Array.from(gallery.querySelectorAll('[data-gallery-thumb]'));
    if (!image) return;

    thumbs.forEach(function (thumb, index) {
      thumb.addEventListener('click', function () {
        const thumbImage = thumb.querySelector('img');
        thumbs.forEach(function (other) {
          const active = other === thumb;
          other.classList.toggle('gallery__thumb--active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        if (counter) counter.textContent = (index + 1) + ' / ' + thumbs.length + ' fotos';
        image.classList.add('gallery__image--busy');
        image.src = thumb.dataset.gallerySrc || thumbImage.src;
        image.alt = thumb.dataset.galleryAlt || thumbImage.alt;
        setTimeout(function () {
          image.classList.remove('gallery__image--busy');
        }, 150);
      });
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

  // Marketplace: favorito en tarjeta <button data-favorite aria-pressed>
  document.querySelectorAll('[data-favorite]').forEach(function (button) {
    button.addEventListener('click', function () {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    });
  });

  // Marketplace: valor de un rango en un <output>: <input type="range" data-range-output="id" data-range-template="Hasta {value} €">
  document.querySelectorAll('[data-range-output]').forEach(function (range) {
    const output = document.getElementById(range.dataset.rangeOutput);
    if (!output) return;
    const template = range.dataset.rangeTemplate || '{value}';

    function sync() {
      const texto = template.replace('{value}', range.value);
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

  // Marketplace: chips de selección única <ul data-chip-group> y sugerencias <button data-fill-input="id-input">
  document.querySelectorAll('[data-chip-group] .chip').forEach(function (chip, _index, chips) {
    chip.addEventListener('click', function () {
      chips.forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === chip));
      });
    });
  });

  document.querySelectorAll('[data-fill-input]').forEach(function (button) {
    button.addEventListener('click', function () {
      const input = document.getElementById(button.dataset.fillInput);
      if (!input) return;
      input.value = button.textContent.trim().replace(/\s+/g, ' ');
      input.focus();
    });
  });

  // Panel de empresa (dashboard.html): <div data-dashboard>. Avisos <div data-toast-region>, botones data-toast,
  // desplegables data-dropdown-toggle, filtros data-fleet-filter, modales <dialog> con data-modal-open / data-modal-close
  (function () {
    if (!document.querySelector('[data-dashboard]')) return;

    const STATUS_MODIFIERS = { 'Disponible': 'available', 'En renting': 'renting', 'Publicado': 'published', 'Borrador': 'draft' };
    const TOAST_ICONS = { info: 'info', success: 'check-circle', warn: 'warning' };
    const toastRegion = document.querySelector('[data-toast-region]');
    const rowMenu = document.getElementById('row-menu');
    const vehicleModal = document.getElementById('modal-vehicle');
    const vehicleForm = document.getElementById('vehicle-form');
    const tableBody = document.querySelector('[data-vehicle-body]');
    let editingRow = null;
    let menuRow = null;
    let menuTrigger = null;
    let requestButton = null;

    function showToast(message, type) {
      const kind = type || 'info';
      const toast = document.createElement('p');
      toast.className = 'toast toast--' + kind;
      const text = document.createElement('span');
      text.textContent = message;
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'toast__close';
      close.setAttribute('aria-label', 'Cerrar aviso');
      close.appendChild(createIcon('close', 'sm'));

      function dismiss() {
        toast.classList.remove('toast--visible');
        setTimeout(function () { toast.remove(); }, 300);
      }

      close.addEventListener('click', dismiss);
      toast.append(createIcon(TOAST_ICONS[kind], 'md'), text, close);
      toast.firstChild.classList.add('toast__icon');
      toastRegion.appendChild(toast);
      requestAnimationFrame(function () { toast.classList.add('toast--visible'); });
      setTimeout(dismiss, 3800);
    }

    function closeMenus(except) {
      document.querySelectorAll('[data-dropdown-toggle][aria-expanded="true"]').forEach(function (toggle) {
        if (toggle === except) return;
        const menu = document.getElementById(toggle.getAttribute('aria-controls'));
        // Si el foco está dentro del menú, vuelve a su botón: al ocultarlo se perdería.
        if (menu.contains(document.activeElement)) toggle.focus();
        toggle.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
      });
      closeRowMenu(false);
    }

    // Cierra el menú ⋮ de la fila y actualiza aria-expanded en su botón.
    // Con devolverFoco = true, el foco vuelve al botón ⋮ que abrió el menú.
    function closeRowMenu(devolverFoco) {
      if (rowMenu.hidden) return;
      rowMenu.hidden = true;
      if (!menuTrigger) return;
      menuTrigger.setAttribute('aria-expanded', 'false');
      if (devolverFoco && menuTrigger.isConnected) menuTrigger.focus();
    }

    function setField(scope, name, value) {
      const target = scope.querySelector('[data-field="' + name + '"]');
      if (target) target.textContent = value;
    }

    function setStatus(badge, status) {
      Object.keys(STATUS_MODIFIERS).forEach(function (key) {
        badge.classList.remove('status--' + STATUS_MODIFIERS[key]);
      });
      badge.classList.add('status--' + (STATUS_MODIFIERS[status] || 'available'));
    }

    // Los botones de cada fila dicen de qué vehículo son, y «Ver ficha» añade su estado y su cuota.
    let filasNombradas = 0;
    function nombrarBotones(row) {
      const vehiculo = row.dataset.model + ', matrícula ' + row.dataset.plate;
      const ficha = row.querySelector('[data-vehicle-preview]');
      const estado = row.querySelector('[data-field="status"]');
      const precio = row.querySelector('[data-field="price"]').parentElement;
      filasNombradas += 1;
      estado.id = 'fila-' + filasNombradas + '-estado';
      precio.id = 'fila-' + filasNombradas + '-cuota';
      ficha.setAttribute('aria-describedby', estado.id + ' ' + precio.id);
      ficha.setAttribute('aria-label', 'Ver ficha de ' + vehiculo);
      row.querySelector('[data-vehicle-edit]').setAttribute('aria-label', 'Editar ' + vehiculo);
      row.querySelector('[data-row-menu-toggle]').setAttribute('aria-label', 'Más opciones de ' + vehiculo);
    }
    document.querySelectorAll('[data-vehicle-row]').forEach(nombrarBotones);

    function fillRow(row, vehicle) {
      Object.keys(vehicle).forEach(function (key) { row.dataset[key] = vehicle[key]; });
      setField(row, 'model', vehicle.model);
      setField(row, 'specs', vehicle.specs);
      setField(row, 'plate', vehicle.plate);
      setField(row, 'price', vehicle.price + ' €');
      setField(row, 'term', vehicle.term);
      setField(row, 'status', vehicle.status);
      setStatus(row.querySelector('.status'), vehicle.status);
      row.querySelector('[data-field="image"]').alt = 'Fotografía de ' + vehicle.model;
      nombrarBotones(row);
    }

    function applyFilter(status) {
      let visible = 0;
      document.querySelectorAll('[data-vehicle-row]').forEach(function (row) {
        const show = status === 'Todos' || row.dataset.status === status;
        row.hidden = !show;
        if (show) visible += 1;
      });
      document.querySelectorAll('.tabs__tab[data-fleet-filter]').forEach(function (tab) {
        const active = tab.dataset.fleetFilter === status;
        tab.classList.toggle('tabs__tab--active', active);
        tab.setAttribute('aria-pressed', String(active));
      });
      showToast('Filtro aplicado: ' + status + ' (' + visible + ' vehículos)');
    }

    function openMenu(trigger) {
      menuRow = trigger.closest('[data-vehicle-row]');
      const wasOpen = !rowMenu.hidden && rowMenu.dataset.owner === menuRow.dataset.plate;
      closeMenus();
      if (wasOpen) return;
      rowMenu.dataset.owner = menuRow.dataset.plate;
      rowMenu.querySelector('[data-menu-pause-label]').textContent =
        menuRow.dataset.status === 'Publicado' ? 'Pausar publicación' : 'Publicar oferta';
      rowMenu.hidden = false;
      const rect = trigger.getBoundingClientRect();
      const top = rect.bottom + 4 + rowMenu.offsetHeight > window.innerHeight ? rect.top - rowMenu.offsetHeight - 4 : rect.bottom + 4;
      rowMenu.style.setProperty('--row-menu-top', Math.max(8, top) + 'px');
      rowMenu.style.setProperty('--row-menu-left', Math.max(8, rect.right - rowMenu.offsetWidth) + 'px');
      menuTrigger = trigger;
      menuTrigger.setAttribute('aria-expanded', 'true');
      rowMenu.querySelector('button').focus();
    }

    function openVehicleForm(row) {
      editingRow = row;
      vehicleForm.reset();
      if (row) {
        vehicleForm.elements.model.value = row.dataset.model;
        vehicleForm.elements.specs.value = row.dataset.specs;
        vehicleForm.elements.plate.value = row.dataset.plate;
        vehicleForm.elements.price.value = row.dataset.price;
        vehicleForm.elements.term.value = row.dataset.term;
        vehicleForm.elements.status.value = row.dataset.status;
      }
      vehicleModal.querySelector('[data-vehicle-title]').textContent = row
        ? 'Editar vehículo (' + row.dataset.plate + ')'
        : 'Crear nuevo vehículo en flota';
      vehicleModal.querySelector('[data-vehicle-submit]').textContent = row ? 'Actualizar vehículo' : 'Guardar vehículo';
      if (!vehicleModal.open) vehicleModal.showModal();
    }

    function openPreview(row) {
      const modal = document.getElementById('modal-preview');
      const image = modal.querySelector('[data-preview="image"]');
      image.src = row.dataset.img;
      image.alt = 'Fotografía de ' + row.dataset.model;
      modal.querySelector('[data-preview="status"]').textContent = row.dataset.status;
      setStatus(modal.querySelector('.status'), row.dataset.status);
      modal.querySelector('[data-preview="title"]').textContent = row.dataset.model;
      modal.querySelector('[data-preview="price"]').textContent = row.dataset.price + ' €/mes';
      modal.querySelector('[data-preview="specs"]').textContent = row.dataset.specs;
      modal.querySelector('[data-preview="plate"]').textContent = row.dataset.plate;
      modal.querySelector('[data-preview="term"]').textContent = row.dataset.term;
      modal.showModal();
    }

    function approveRequest(button) {
      if (button.getAttribute('aria-disabled') === 'true') return;
      const item = button.closest('[data-request]');
      // aria-disabled en vez de disabled: el botón deja de actuar, pero conserva el foco.
      button.setAttribute('aria-disabled', 'true');
      button.classList.remove('btn--cta');
      button.classList.add('activity__button--approved');
      const solicitante = document.createElement('span');
      solicitante.className = 'u-visually-hidden';
      solicitante.textContent = ': estudio de ' + item.dataset.applicant;
      button.replaceChildren(createIcon('check-circle', 'sm'), 'Aprobado', solicitante);
      const counter = document.querySelector('[data-stat="pending"]');
      const badge = document.querySelector('[data-pending-badge]');
      const pending = Math.max(0, parseInt(counter.textContent, 10) - 1);
      counter.textContent = pending;
      badge.textContent = pending + ' pendientes';
      showToast('Estudio de riesgo para \'' + item.dataset.applicant + '\' aprobado con éxito', 'success');
    }

    function handleRowMenuAction(action) {
      closeRowMenu(false);
      if (!menuRow) return;
      const plate = menuRow.dataset.plate;
      if (action === 'pause') {
        const status = menuRow.dataset.status === 'Publicado' ? 'Disponible' : 'Publicado';
        menuRow.dataset.status = status;
        setField(menuRow, 'status', status);
        setStatus(menuRow.querySelector('.status'), status);
        showToast('Estado de ' + plate + ' cambiado a: ' + status, 'info');
      } else if (action === 'duplicate') {
        const clone = menuRow.cloneNode(true);
        const newPlate = Math.floor(1000 + Math.random() * 9000) + ' CPX';
        clone.dataset.plate = newPlate;
        setField(clone, 'plate', newPlate);
        nombrarBotones(clone);
        menuRow.after(clone);
        showToast('Vehículo duplicado con nueva matrícula ' + newPlate, 'success');
      } else if (action === 'delete') {
        if (window.confirm('¿Seguro que deseas eliminar el vehículo ' + menuRow.dataset.model + ' (' + plate + ') de la flota?')) {
          // La fila desaparece, así que el foco pasa al botón ⋮ de la fila siguiente (o de la anterior).
          const vecina = menuRow.nextElementSibling || menuRow.previousElementSibling;
          menuRow.remove();
          showToast('Vehículo ' + plate + ' eliminado correctamente', 'warn');
          const destino = vecina && vecina.querySelector('[data-row-menu-toggle]');
          if (destino) destino.focus();
          else document.getElementById('panel').focus();
          return;
        }
      }
      // El menú ya está oculto: sin esto, el foco se quedaría en un botón invisible.
      if (menuTrigger && menuTrigger.isConnected) menuTrigger.focus();
    }

    vehicleForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const data = new FormData(vehicleForm);
      const vehicle = {
        model: data.get('model'),
        plate: String(data.get('plate')).toUpperCase(),
        specs: data.get('specs') || 'Automático · Híbrido · 2024',
        price: data.get('price'),
        term: data.get('term') || '36 meses · 10.000 km/año',
        status: data.get('status')
      };
      if (editingRow) {
        fillRow(editingRow, vehicle);
        showToast('Vehículo ' + vehicle.plate + ' actualizado con éxito', 'success');
      } else {
        const row = tableBody.querySelector('[data-vehicle-row]').cloneNode(true);
        row.hidden = false;
        fillRow(row, vehicle);
        tableBody.insertBefore(row, tableBody.firstChild);
        const fleet = document.querySelector('[data-stat="fleet"]');
        fleet.textContent = parseInt(fleet.textContent, 10) + 1;
        showToast('Vehículo ' + vehicle.model + ' (' + vehicle.plate + ') añadido a la flota', 'success');
      }
      vehicleModal.close();
    });

    document.querySelectorAll('dialog.modal').forEach(function (dialog) {
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
      });
    });

    document.addEventListener('click', function (event) {
      const target = event.target;
      const dropdownToggle = target.closest('[data-dropdown-toggle]');
      const rowToggle = target.closest('[data-row-menu-toggle]');

      if (dropdownToggle) {
        const menu = document.getElementById(dropdownToggle.getAttribute('aria-controls'));
        const open = menu.hidden;
        closeMenus();
        menu.hidden = !open;
        dropdownToggle.setAttribute('aria-expanded', String(open));
      } else if (rowToggle) {
        openMenu(rowToggle);
      } else {
        closeMenus();
      }

      const toastTrigger = target.closest('[data-toast]');
      if (toastTrigger) {
        if (toastTrigger.getAttribute('href') === '#') event.preventDefault();
        showToast(toastTrigger.dataset.toast);
      }

      const sidebarLink = target.closest('[data-sidebar-link]');
      if (sidebarLink) {
        document.querySelectorAll('[data-sidebar-link]').forEach(function (link) {
          const active = link === sidebarLink;
          link.classList.toggle('sidebar__link--active', active);
          if (active) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      }

      const filterTrigger = target.closest('[data-fleet-filter]');
      if (filterTrigger) applyFilter(filterTrigger.dataset.fleetFilter);

      const company = target.closest('[data-company]');
      if (company) {
        document.querySelector('[data-company-name]').textContent = company.dataset.company;
        document.querySelector('[data-greeting]').textContent = 'Buenos días, ' + company.dataset.company;
        document.querySelectorAll('[data-company]').forEach(function (option) {
          const current = option === company;
          if (current) option.setAttribute('aria-current', 'true');
          else option.removeAttribute('aria-current');
          option.querySelector('.dropdown__check').classList.toggle('dropdown__check--on', current);
        });
        showToast('Cambiado a cuenta corporativa: ' + company.dataset.company, 'success');
      }

      if (target.closest('[data-mark-read]')) {
        document.querySelector('[data-notif-badge]').hidden = true;
        document.querySelectorAll('.notif__dot').forEach(function (dot) {
          dot.className = 'notif__dot notif__dot--read';
        });
        showToast('Todas las alertas marcadas como leídas');
      }

      if (target.closest('[data-download-report]')) {
        showToast('Generando informe ejecutivo de flota (PDF / Excel)...');
        setTimeout(function () {
          showToast('Descarga iniciada: Informe_Flota_Arval_2024.pdf', 'success');
        }, 1200);
      }

      const menuAction = target.closest('[data-menu-action]');
      if (menuAction) handleRowMenuAction(menuAction.dataset.menuAction);

      if (target.closest('[data-vehicle-create]')) openVehicleForm(null);
      const editTrigger = target.closest('[data-vehicle-edit]');
      if (editTrigger) openVehicleForm(editTrigger.closest('[data-vehicle-row]'));
      const previewTrigger = target.closest('[data-vehicle-preview]');
      if (previewTrigger) openPreview(previewTrigger.closest('[data-vehicle-row]'));

      const detailTrigger = target.closest('[data-request-detail]');
      if (detailTrigger) {
        const item = detailTrigger.closest('[data-request]');
        const modal = document.getElementById('modal-request');
        requestButton = item.querySelector('[data-approve]');
        ['applicant', 'cif', 'score', 'model', 'fee', 'term'].forEach(function (field) {
          modal.querySelector('[data-request-field="' + field + '"]').textContent = item.dataset[field];
        });
        modal.showModal();
      }

      const approveTrigger = target.closest('[data-approve]');
      if (approveTrigger) approveRequest(approveTrigger);

      if (target.closest('[data-approve-modal]')) {
        document.getElementById('modal-request').close();
        if (requestButton) approveRequest(requestButton);
      }

      const closeTrigger = target.closest('[data-modal-close]');
      if (closeTrigger) closeTrigger.closest('dialog').close();
    });

    // Al salir de un desplegable con Tab, se cierra para que no tape el contenido.
    document.querySelectorAll('.dropdown').forEach(function (dropdown) {
      dropdown.addEventListener('focusout', function (event) {
        if (!event.relatedTarget || dropdown.contains(event.relatedTarget)) return;
        dropdown.querySelector('[data-dropdown-toggle]').setAttribute('aria-expanded', 'false');
        dropdown.querySelector('.dropdown__menu').hidden = true;
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      const desplegable = document.querySelector('[data-dropdown-toggle][aria-expanded="true"]');
      const menuFilaAbierto = !rowMenu.hidden;
      closeMenus();
      if (desplegable) desplegable.focus();
      else if (menuFilaAbierto && menuTrigger) menuTrigger.focus();
    });

    // Tab desde la última opción (o Shift+Tab desde la primera) cierra el menú.
    // Como el menú está al final del body, sin esto el foco saltaría al final
    // de la página en vez de seguir por la tabla.
    rowMenu.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') return;
      const opciones = rowMenu.querySelectorAll('button');
      const primera = opciones[0];
      const ultima = opciones[opciones.length - 1];
      if (event.shiftKey && document.activeElement === primera) {
        event.preventDefault();
        closeRowMenu(true);
      } else if (!event.shiftKey && document.activeElement === ultima) {
        // Sin preventDefault: el foco vuelve al botón ⋮ y el navegador avanza desde ahí al siguiente elemento.
        closeRowMenu(true);
      }
    });

    // Al hacer scroll el menú se cierra; si el foco estaba dentro, vuelve al botón ⋮.
    function closeRowMenuOnScroll() {
      closeRowMenu(rowMenu.contains(document.activeElement));
    }
    window.addEventListener('wheel', closeRowMenuOnScroll, { passive: true });
    window.addEventListener('touchmove', closeRowMenuOnScroll, { passive: true });
    window.addEventListener('resize', function () { closeMenus(); });
  })();
})();
