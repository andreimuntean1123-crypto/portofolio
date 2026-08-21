/* ============================================================
   Portofoliu web — comportamentul paginii
   ------------------------------------------------------------
   Trei lucruri, atât:
     1. meniul de pe telefon;
     2. galeria de capturi din fiecare proiect;
     3. apariția blocurilor la derulare (dacă utilizatorul nu a
        cerut mai puțină mișcare din setările sistemului).
   ============================================================ */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Meniul de pe telefon ---------- */
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-mobile');

  if (toggle && menu) {
    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      var i18n = window.NarviaI18n;
      toggle.querySelector('.sr-only').textContent = i18n
        ? i18n.t(open ? 'nav.closeMenu' : 'nav.openMenu', i18n.getLang())
        : (open ? 'Închide meniul' : 'Deschide meniul');
      menu.dataset.open = String(open);
      menu.hidden = !open;
    };

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Un link ales închide meniul, ca să se vadă secțiunea.
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    // Dacă fereastra se lărgește peste pragul de 900px, meniul nu mai are rost deschis.
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (event) {
      if (event.matches) setMenu(false);
    });
  }

  /* ---------- 2. Galeria de capturi ---------- */
  // Fiecare miniatură știe ce imagine și ce text alternativ trebuie puse
  // în captura mare. Miniaturile se comportă ca un set de taburi, deci
  // săgețile de la tastatură trebuie să funcționeze.
  document.querySelectorAll('.thumbs').forEach(function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    var target = document.getElementById(tabs[0].getAttribute('aria-controls'));
    if (!target) return;

    var figure = target.closest('.shot');

    var select = function (tab) {
      if (tab.getAttribute('aria-selected') === 'true') return;

      tabs.forEach(function (item) {
        item.setAttribute('aria-selected', String(item === tab));
      });

      var swap = function () {
        target.src = tab.dataset.src;
        target.alt = tab.dataset.alt || '';
        if (figure) figure.classList.remove('is-swapping');
      };

      if (reducedMotion || !figure) {
        swap();
      } else {
        figure.classList.add('is-swapping');
        window.setTimeout(swap, 140);
      }
    };

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { select(tab); });

      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        if (event.key === 'ArrowLeft')  next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home')       next = tabs[0];
        if (event.key === 'End')        next = tabs[tabs.length - 1];
        if (!next) return;

        event.preventDefault();
        next.focus();
        select(next);
      });
    });
  });

  /* ---------- 3. Apariția la derulare ---------- */
  var revealables = document.querySelectorAll('.reveal');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (element) { element.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    revealables.forEach(function (element) { observer.observe(element); });
  }

  /* ---------- 4. Linia de sub antet, doar după derulare ---------- */
  var header = document.getElementById('site-header');
  if (header) {
    var sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;';
    document.body.prepend(sentinel);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        header.classList.toggle('is-stuck', !entries[0].isIntersecting);
      }).observe(sentinel);
    }
  }
})();
