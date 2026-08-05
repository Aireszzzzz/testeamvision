/* ==========================================================================
   HMHL Treinamentos — main.js
   JavaScript puro, sem dependências externas. Organizado por módulos.
   Respeita prefers-reduced-motion em todas as animações.
   ========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var WHATSAPP = {
    main: '5512981906077',
    helder: '5512982694378',
    isa: '5512981906077'
  };

  function buildWhatsappUrl(number, message) {
    var base = 'https://wa.me/' + number;
    return message ? base + '?text=' + encodeURIComponent(message) : base;
  }

  /* ------------------------------------------------------------------
     1) Botões de WhatsApp com mensagem contextual
        Uso: <a data-wa="main|helder|isa" data-wa-msg="Texto...">
     ------------------------------------------------------------------ */
  function initWhatsappLinks() {
    var links = document.querySelectorAll('[data-wa]');
    links.forEach(function (link) {
      var who = link.getAttribute('data-wa') || 'main';
      var msg = link.getAttribute('data-wa-msg') || '';
      var number = WHATSAPP[who] || WHATSAPP.main;
      link.setAttribute('href', buildWhatsappUrl(number, msg));
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* ------------------------------------------------------------------
     2) Menu mobile — abre como uma grande placa direcional
     ------------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = document.getElementById('menuToggle');
    var closeBtn = document.getElementById('menuClose');
    var menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    function open() {
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var firstLink = menu.querySelector('a');
      if (firstLink) firstLink.focus();
    }

    function close() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.contains('is-open');
      isOpen ? close() : open();
    });

    if (closeBtn) closeBtn.addEventListener('click', close);

    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) close();
    });
  }

  /* ------------------------------------------------------------------
     3) Marcação do item ativo no menu (faixa amarela) via scroll-spy
     ------------------------------------------------------------------ */
  function initScrollSpy() {
    var navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    if (!navLinks.length) return;

    var sections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section) sections.push({ id: id, el: section, link: link });
    });

    if (!sections.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var match = sections.find(function (s) { return s.el === entry.target; });
          if (!match) return;
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove('is-active'); });
            match.link.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(function (s) { observer.observe(s.el); });
  }

  /* ------------------------------------------------------------------
     4) Revelação suave ao rolar (faixas, placas, fotos, marcadores)
     ------------------------------------------------------------------ */
  function initReveals() {
    // .frame-wipe is intentionally excluded from direct observation: its own
    // clip-path collapses it to zero width before reveal, which makes
    // IntersectionObserver report it as never intersecting (0 ratio) in some
    // engines — a self-referential deadlock. It is revealed instead via the
    // ".reveal.is-visible .frame-wipe" descendant rule in css/style.css,
    // riding on its unclipped .reveal ancestor's own observation.
    var allEls = document.querySelectorAll('.reveal, .frame-wipe, .draw-path');
    var observedEls = document.querySelectorAll('.reveal, .draw-path');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      allEls.forEach(function (el) {
        el.classList.add('is-visible', 'is-drawn');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible', 'is-drawn');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    observedEls.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     5) Copiar telefone / endereço com feedback (toast)
     ------------------------------------------------------------------ */
  function showToast(text) {
    var toast = document.getElementById('copyToast');
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-copy');
        var label = btn.getAttribute('data-copy-label') || 'Copiado';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(function () {
            showToast(label + ' copiado!');
          }).catch(function () {
            showToast('Não foi possível copiar. Tente selecionar manualmente.');
          });
        } else {
          showToast('Copie manualmente: ' + value);
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     6) Seletor "Escolha seu caminho" — placas de objetivo
     ------------------------------------------------------------------ */
  function initGoalSelector() {
    var buttons = document.querySelectorAll('[data-goal]');
    var panel = document.getElementById('goalResult');
    if (!buttons.length || !panel) return;

    var panelTitle = panel.querySelector('[data-goal-title]');
    var panelText = panel.querySelector('[data-goal-text]');
    var panelNote = panel.querySelector('[data-goal-note]');
    var panelCta = panel.querySelector('[data-goal-cta]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');

        panelTitle.textContent = btn.getAttribute('data-goal-title') || '';
        panelText.textContent = btn.getAttribute('data-goal-text') || '';
        panelNote.textContent = btn.getAttribute('data-goal-note') || '';
        panelCta.setAttribute('href', buildWhatsappUrl(WHATSAPP.main, btn.getAttribute('data-goal-msg') || ''));
        panelCta.setAttribute('target', '_blank');
        panelCta.setAttribute('rel', 'noopener noreferrer');

        panel.hidden = false;
        panel.classList.add('is-visible');
        panel.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
        panel.setAttribute('tabindex', '-1');
        panel.focus({ preventScroll: true });
      });
    });
  }

  /* ------------------------------------------------------------------
     7) FAQ — placas expansíveis (garante apenas um item por grupo aberto,
        opcional — aqui mantemos múltiplos abertos por simplicidade e acessibilidade)
     ------------------------------------------------------------------ */
  function initFaq() {
    // <details>/<summary> nativos já cobrem teclado, leitor de tela e toggle.
    // Nenhum JS adicional é necessário; mantido como módulo para extensões futuras.
  }

  /* ------------------------------------------------------------------
     8) Formulário de contato — monta mensagem e abre no WhatsApp
        (sem backend: nenhum dado é armazenado pelo site)
     ------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var nome = (data.get('nome') || '').toString().trim();
      var telefone = (data.get('whatsapp') || '').toString().trim();
      var categoria = (data.get('categoria') || '').toString();
      var situacao = (data.get('situacao') || '').toString();
      var objetivo = (data.get('objetivo') || '').toString();
      var periodo = (data.get('periodo') || '').toString();
      var instrutor = (data.get('instrutor') || '').toString();
      var mensagem = (data.get('mensagem') || '').toString().trim();

      var linhas = [
        'Olá! Gostaria de agendar informações pela HMHL Treinamentos.',
        'Nome: ' + nome,
        'WhatsApp: ' + telefone,
        'Categoria: ' + categoria,
        'Situação atual: ' + situacao,
        'Objetivo: ' + objetivo,
        'Melhor período: ' + periodo,
        'Instrutor de preferência: ' + instrutor
      ];
      if (mensagem) linhas.push('Mensagem: ' + mensagem);

      var texto = linhas.join('\n');
      var destino = instrutor === 'Helder' ? WHATSAPP.helder : (instrutor === 'Isa' ? WHATSAPP.isa : WHATSAPP.main);

      window.open(buildWhatsappUrl(destino, texto), '_blank', 'noopener,noreferrer');

      var confirmEl = document.getElementById('formConfirm');
      if (confirmEl) {
        confirmEl.hidden = false;
        confirmEl.focus();
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------
     9) Header — fundo sólido ao rolar
     ------------------------------------------------------------------ */
  function initHeaderScroll() {
    var header = document.getElementById('siteHeader');
    if (!header) return;
    function onScroll() {
      if (window.scrollY > 12) {
        header.classList.add('shadow-md');
      } else {
        header.classList.remove('shadow-md');
      }
    }
    onScroll();
    document.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     10) Ano atual no rodapé
     ------------------------------------------------------------------ */
  function initYear() {
    var el = document.getElementById('currentYear');
    if (el) el.textContent = new Date().getFullYear();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initWhatsappLinks();
    initMobileMenu();
    initScrollSpy();
    initReveals();
    initCopyButtons();
    initGoalSelector();
    initFaq();
    initContactForm();
    initHeaderScroll();
    initYear();
  });
})();
