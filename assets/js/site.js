(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };

  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  var theme = $('#theme-toggle');
  if (theme) {
    var paint = function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      theme.querySelector('i').className = dark ? 'bi bi-sun' : 'bi bi-moon-stars';
    };
    theme.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      paint();
    });
    paint();
  }

  var menu = $('#menu-toggle');
  var nav = $('#nav');
  if (menu && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.querySelector('i').className = open ? 'bi bi-x-lg' : 'bi bi-list';
    };
    menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // "Me interesa" rellena el asunto del formulario
  document.querySelectorAll('[data-subject]').forEach(function (link) {
    link.addEventListener('click', function () { $('#subject').value = link.dataset.subject; });
  });

  var form = $('#contact_form');
  if (!form) return;
  var status = form.querySelector('.status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var button = form.querySelector('button');
    var data = new FormData(form);
    button.disabled = true;
    status.textContent = 'Enviando…';
    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        status.textContent = 'Mensaje enviado. ¡Gracias!';
        form.reset();
      })
      .catch(function () {
        status.textContent = 'No se ha podido enviar. Abriendo tu programa de correo…';
        window.location.href = 'mailto:isabelvillegas915@gmail.com?subject=' +
          encodeURIComponent(data.get('subject') || 'Consulta desde la web') + '&body=' +
          encodeURIComponent('Nombre: ' + data.get('name') + '\nCorreo: ' + data.get('email') + '\n\n' + data.get('message'));
      })
      .then(function () { button.disabled = false; });
  });
})();

// Capturas ampliables (sin JavaScript, el enlace abre la imagen)
(function () {
  var links = document.querySelectorAll('[data-zoom]');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;
  var dialog = document.createElement('dialog');
  dialog.className = 'zoom';
  dialog.innerHTML = '<form method="dialog"><button>Cerrar</button></form><img alt="">';
  document.body.appendChild(dialog);
  var image = dialog.querySelector('img');
  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
})();
