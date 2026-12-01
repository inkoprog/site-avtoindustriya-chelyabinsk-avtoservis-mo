(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  /* меню */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    if (!burger || !nav) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav.classList.toggle('is-open', open);
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        burger.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* аккордеон услуг */
  var acc = document.getElementById('acc');
  if (acc) {
    acc.addEventListener('click', function (e) {
      var btn = e.target.closest('.acc__btn');
      if (!btn) return;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var item = btn.closest('.acc__item');
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.hidden = open;
      if (item) item.classList.toggle('is-open', !open);
    });
  }

  /* выбор услуги из строки прайса */
  var serviceSelect = document.getElementById('f-service');
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-service]');
    if (!link || !serviceSelect) return;
    var value = link.getAttribute('data-service');
    for (var i = 0; i < serviceSelect.options.length; i++) {
      if (serviceSelect.options[i].text === value) {
        serviceSelect.selectedIndex = i;
        break;
      }
    }
  });

  /* форма заявки через почту */
  var form = document.getElementById('lead-form');
  var status = document.getElementById('form-status');

  function setError(id, message) {
    var input = document.getElementById(id);
    var err = document.getElementById('e-' + id.replace('f-', ''));
    if (!input || !err) return;
    err.textContent = message;
    input.parentElement.classList.toggle('has-error', !!message);
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var service = form.elements.service.value;
      var message = form.elements.message.value.trim();
      var digits = phone.replace(/\D/g, '');
      var ok = true;

      setError('f-name', '');
      setError('f-phone', '');
      if (status) status.textContent = '';

      if (name.length < 2) {
        setError('f-name', 'Введите имя.');
        ok = false;
      }
      if (digits.length < 10) {
        setError('f-phone', 'Введите телефон полностью, не меньше 10 цифр.');
        ok = false;
      }
      if (!ok) {
        var firstBad = form.querySelector('.has-error input');
        if (firstBad) firstBad.focus();
        return;
      }

      var subject = 'Заявка на визит: ' + service;
      var body = [
        'Имя: ' + name,
        'Телефон: ' + phone,
        'Услуга: ' + service,
        'Комментарий: ' + (message || 'не указан')
      ].join('\n');

      if (status) status.textContent = 'Открываем почтовую программу. Если письмо не появилось, позвоните: 8 (351) 214-78-78.';
      window.location.href = 'mailto:kostogorovap@mail.ru?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* плавное появление секций */
  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
