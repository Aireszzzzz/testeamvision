/* ================================================================
   A&M VISION — main.js
   JavaScript puro + GSAP (com fallbacks). Organizado por módulos.
   ================================================================ */

(function () {
  "use strict";

  /* ==============================================================
     CONFIGURAÇÃO
     Altere o número e a mensagem padrão do WhatsApp aqui.
     Formato: código do país + DDD + número, só dígitos.
     ============================================================== */
  const CONFIG = {
    // Números reais da A&M Vision (55 = Brasil, 12 = DDD):
    whatsapp: {
      primary: "5512992601435", // (12) 99260-1435 — botões principais do site
      secondary: "5512991870606", // (12) 99187-0606 — segundo contato (rodapé)
    },
    whatsappMessage:
      "Olá, A&M Vision! Vim pelo site e gostaria de solicitar um orçamento.",
  };

  // Respeita a preferência de movimento reduzido do usuário
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Marca que o JS está ativo (habilita estados de animação no CSS)
  document.documentElement.classList.add("js-ready");

  /* --------------------------------------------------------------
     Utilitário: executa quando o DOM estiver pronto
     -------------------------------------------------------------- */
  function onReady(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  onReady(init);

  function init() {
    setYear();
    wireWhatsApp();
    navbarScroll();
    mobileMenu();
    backToTop();
    spotlight();
    magneticButtons();
    tiltCards();
    portfolioFilters();
    duplicateMarquee();
    heroTimecode();

    // Animações: usa GSAP se disponível; senão, fallbacks leves.
    if (window.gsap && !prefersReducedMotion) {
      gsapAnimations();
    } else {
      fallbackReveals();
      revealHeroImmediately();
    }

    // Contadores animados (independente do GSAP)
    counters();
  }

  /* ==============================================================
     1. ANO NO RODAPÉ
     ============================================================== */
  function setYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ==============================================================
     2. INTEGRAÇÃO WHATSAPP
     Todos os elementos [data-whatsapp] abrem a conversa.
     ============================================================== */
  function buildWhatsAppUrl(number) {
    const base = "https://wa.me/" + number;
    return base + "?text=" + encodeURIComponent(CONFIG.whatsappMessage);
  }
  function wireWhatsApp() {
    // data-whatsapp="secondary" usa o segundo número; qualquer outro valor (ou vazio) usa o principal.
    document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
      const which = el.getAttribute("data-whatsapp") === "secondary" ? "secondary" : "primary";
      el.setAttribute("href", buildWhatsAppUrl(CONFIG.whatsapp[which]));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
  }

  /* ==============================================================
     3. NAVBAR — muda ao rolar
     ============================================================== */
  function navbarScroll() {
    const nav = document.getElementById("navbar");
    if (!nav) return;
    let ticking = false;
    function update() {
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  /* ==============================================================
     4. MENU MOBILE
     ============================================================== */
  function mobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.classList.toggle("is-open", open);
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      setOpen(!menu.classList.contains("is-open"));
    });

    // Fecha ao clicar em um link
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    // Fecha com ESC
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ==============================================================
     5. BOTÃO VOLTAR AO TOPO
     ============================================================== */
  function backToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;
    let ticking = false;
    function update() {
      btn.classList.toggle("is-visible", window.scrollY > 600);
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    btn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
    update();
  }

  /* ==============================================================
     6. SPOTLIGHT — refletor que segue o cursor
     ============================================================== */
  function spotlight() {
    if (prefersReducedMotion) return;
    // Só em dispositivos com ponteiro fino (mouse)
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = document.querySelector(".spotlight");
    if (!el) return;
    window.addEventListener(
      "pointermove",
      function (e) {
        el.style.setProperty("--mx", e.clientX + "px");
        el.style.setProperty("--my", e.clientY + "px");
      },
      { passive: true }
    );
  }

  /* ==============================================================
     7. BOTÕES MAGNÉTICOS (microinteração)
     ============================================================== */
  function magneticButtons() {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform =
          "translate(" + x * 0.18 + "px," + y * 0.18 + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "translate(0,0)";
      });
    });
  }

  /* ==============================================================
     8. TILT 3D LEVE (cards de serviço)
     ============================================================== */
  function tiltCards() {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const max = 6; // graus máximos
        card.style.setProperty("--ry", px * max + "deg");
        card.style.setProperty("--rx", -py * max + "deg");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      });
    });
  }

  /* ==============================================================
     9. FILTROS DO PORTFÓLIO
     ============================================================== */
  function portfolioFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll("#portfolioGrid .poster");
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");

        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });

        items.forEach(function (item) {
          const cat = item.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ==============================================================
     10. MARQUEE — duplica os cards para loop contínuo
     ============================================================== */
  function duplicateMarquee() {
    const track = document.querySelector(".marquee-track");
    if (!track) return;
    // Clona o conteúdo uma vez para o loop de -50% ficar perfeito
    const clone = track.innerHTML;
    track.innerHTML = clone + clone;
    // aria-hidden nos clones para não duplicar leitura por leitores de tela
    const figs = track.querySelectorAll("figure");
    const half = figs.length / 2;
    figs.forEach(function (fig, i) {
      if (i >= half) fig.setAttribute("aria-hidden", "true");
    });
  }

  /* ==============================================================
     11. TIMECODE do Hero (relógio de gravação decorativo)
     ============================================================== */
  function heroTimecode() {
    const el = document.querySelector("[data-timecode]");
    if (!el || prefersReducedMotion) return;
    let frames = 0;
    setInterval(function () {
      frames++;
      const totalSeconds = Math.floor(frames / 25);
      const ff = String(frames % 25).padStart(2, "0");
      const ss = String(totalSeconds % 60).padStart(2, "0");
      const mm = String(Math.floor(totalSeconds / 60) % 60).padStart(2, "0");
      el.textContent = mm + ":" + ss + ":" + ff;
    }, 40);
  }

  /* ==============================================================
     12. CONTADORES ANIMADOS
     ============================================================== */
  function counters() {
    const els = document.querySelectorAll(".counter");
    if (!els.length) return;

    function animate(el) {
      const target = parseFloat(el.getAttribute("data-target")) || 0;
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1600;
      const start = performance.now();

      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }
      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        // easeOutExpo
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ==============================================================
     13. ANIMAÇÕES COM GSAP
     ============================================================== */
  function gsapAnimations() {
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    // --- Hero: entrada orquestrada no load ---
    const heroEls = gsap.utils.toArray('[data-anim="hero"]');
    gsap.set(heroEls, { opacity: 0, y: 26 });
    gsap.to(heroEls, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      delay: 0.15,
    });

    // --- Reveals ao rolar ---
    if (window.ScrollTrigger) {
      gsap.utils.toArray("[data-reveal]").forEach(function (el) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    } else {
      fallbackReveals();
    }
  }

  /* ==============================================================
     14. FALLBACKS (se GSAP não carregar)
     ============================================================== */
  // Revela via IntersectionObserver, com o CSS cuidando da transição
  function fallbackReveals() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }
  // Garante o hero visível se não houver GSAP
  function revealHeroImmediately() {
    document.querySelectorAll('[data-anim="hero"]').forEach(function (el) {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  }

  /* ==============================================================
     15. FUNDO ANIMADO DO HERO (canvas leve)
     Partículas/linhas suaves que dão vida sem pesar.
     ============================================================== */
  onReady(function () {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    let w, h, dpr, points, raf;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      const count = Math.round((w * h) / 26000); // densidade adaptativa
      points = [];
      for (let i = 0; i < count; i++) {
        points.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Conexões próximas (linhas neon discretas)
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle =
              "rgba(129,140,248," + (1 - dist / 130) * 0.14 + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        // Ponto
        ctx.fillStyle = "rgba(180,190,255,0.35)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    // Pausa quando o hero sai da tela (economia de bateria/CPU)
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!raf) tick();
        } else {
          cancelAnimationFrame(raf);
          raf = null;
        }
      });
    });
    io.observe(canvas);

    window.addEventListener("resize", debounce(resize, 200));
    resize();
    tick();
  });

  /* --------------------------------------------------------------
     Utilitário: debounce
     -------------------------------------------------------------- */
  function debounce(fn, wait) {
    let t;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(function () {
        fn.apply(null, args);
      }, wait);
    };
  }
})();
