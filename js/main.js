/* ================================================================
   Dr. João Lucas Aquino Rangel — Reumatologia
   main.js — configuração editável + interações do site
   ================================================================ */

(function () {
  "use strict";

  /* ==============================================================
     CONFIGURAÇÃO EDITÁVEL
     Atualize aqui os dados oficiais assim que forem confirmados.
     Campos marcados com "[ ... A CONFIRMAR ]" ainda precisam de
     validação do Dr. João Lucas antes da publicação.
     ============================================================== */
  const CONFIG = {
    doctorName: "Dr. João Lucas Aquino Rangel",
    crm: "[CRM-SP A CONFIRMAR]",
    rqe: "[RQE EM REUMATOLOGIA A CONFIRMAR]",
    clinic: "Clínica La Vita e Bella",
    addressLine1: "Rua Nossa Senhora Auxiliadora, 431 B — Bairro São João",
    addressLine2: "Canas – SP",
    cep: "[CEP A CONFIRMAR]",
    phoneDisplay: "(12) 92000-6171",
    whatsappNumber: "5512920006171",
    whatsappBase: "https://wa.me/5512920006171",
    email: "[E-MAIL PROFISSIONAL A CONFIRMAR]",
    hoursShort: "Consultas realizadas com horário agendado. Consulte a disponibilidade pelo WhatsApp.",
  };

  const fullAddress = `${CONFIG.addressLine1}, ${CONFIG.addressLine2}`;
  const mapsQuery = encodeURIComponent(`${CONFIG.clinic}, ${fullAddress}`);
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

  function waLink(message) {
    return `${CONFIG.whatsappBase}?text=${encodeURIComponent(message)}`;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onReady(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  onReady(init);

  function init() {
    document.documentElement.classList.add("js-ready");

    fillDynamicLinks();
    initMobileNav();
    initScrollHeader();
    initScrollSpy();
    initReveal();
    initNetworks();
    initMotiveSelector();
    initCopyButtons();
    initForm();
    initCookieBanner();
    initMobileBarVisibility();
  }

  /* --------------------------------------------------------------
     Preenche automaticamente todos os links de WhatsApp, mapa,
     telefone e endereço marcados com atributos data-*.
     -------------------------------------------------------------- */
  function fillDynamicLinks() {
    document.querySelectorAll("[data-wa]").forEach((node) => {
      const msg = node.getAttribute("data-wa") || defaultWaMessage();
      node.setAttribute("href", waLink(msg));
    });
    document.querySelectorAll("[data-tel]").forEach((node) => {
      node.setAttribute("href", `tel:+${CONFIG.whatsappNumber}`);
    });
    document.querySelectorAll("[data-route]").forEach((node) => {
      node.setAttribute("href", mapsSearchUrl);
    });
    document.querySelectorAll("[data-map-embed]").forEach((node) => {
      node.setAttribute("src", mapsEmbedUrl);
    });
    document.querySelectorAll("[data-phone-display]").forEach((node) => {
      node.textContent = CONFIG.phoneDisplay;
    });
    document.querySelectorAll("[data-address-display]").forEach((node) => {
      node.textContent = fullAddress;
    });
    document.querySelectorAll("[data-field]").forEach((node) => {
      const key = node.getAttribute("data-field");
      if (Object.prototype.hasOwnProperty.call(CONFIG, key)) {
        node.textContent = CONFIG[key];
      }
    });
  }

  function defaultWaMessage() {
    return `Olá! Gostaria de receber informações sobre o atendimento do ${CONFIG.doctorName} e consultar os horários disponíveis na ${CONFIG.clinic}.`;
  }

  /* --------------------------------------------------------------
     Menu mobile — rede vertical
     -------------------------------------------------------------- */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const panel = document.querySelector(".mobile-nav");
    const closeBtn = document.querySelector(".mobile-nav-close");
    if (!toggle || !panel) return;

    function open() {
      panel.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      panel.querySelector("a, button")?.focus();
      document.body.style.overflow = "hidden";
    }
    function close() {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggle.focus();
    }
    toggle.addEventListener("click", () => {
      panel.classList.contains("is-open") ? close() : open();
    });
    closeBtn?.addEventListener("click", close);
    panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) close();
    });
  }

  /* --------------------------------------------------------------
     Header — sombra sutil ao rolar
     -------------------------------------------------------------- */
  function initScrollHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    let last = 0;
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (y > 8 && last <= 8) header.style.boxShadow = "0 8px 24px -18px rgba(41,68,55,.35)";
        if (y <= 8) header.style.boxShadow = "none";
        last = y;
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------
     Indicador de item ativo no menu (dois pontos + linha)
     -------------------------------------------------------------- */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
    if (!links.length) return;
    const map = new Map();
    links.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      if (section) map.set(section, link);
    });
    if (!map.size) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = map.get(entry.target);
          if (!link) return;
          if (entry.isIntersecting) {
            links.forEach((l) => l.removeAttribute("aria-current"));
            link.setAttribute("aria-current", "page");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    map.forEach((_, section) => observer.observe(section));
  }

  /* --------------------------------------------------------------
     Revelação suave ao rolar (opacidade + leve translação)
     -------------------------------------------------------------- */
  function initReveal() {
    const targets = document.querySelectorAll(".reveal, .reveal-stagger");
    if (!targets.length) return;
    if (reduceMotion) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
    );
    targets.forEach((t) => observer.observe(t));
  }

  /* --------------------------------------------------------------
     Redes de pontos (hero + acabamentos decorativos)
     -------------------------------------------------------------- */
  function initNetworks() {
    if (!window.SignalNetwork) return;
    const hero = document.querySelector(".hero-network");
    if (hero) {
      window.SignalNetwork.createNetworkField(hero, {
        density: 0.02,
        maxDist: 210,
        maxLinks: 2,
        minCount: 16,
        maxCount: 30,
        animate: true,
      });
    }
    document.querySelectorAll("[data-network-decor]").forEach((node) => {
      window.SignalNetwork.createNetworkField(node, {
        density: 0.012,
        maxDist: 160,
        maxLinks: 2,
        minCount: 8,
        maxCount: 16,
        animate: true,
      });
    });
  }

  /* --------------------------------------------------------------
     Seletor: "Qual sinal levou você a buscar uma avaliação?"
     Não diagnostica — apenas organiza a mensagem para o WhatsApp.
     -------------------------------------------------------------- */
  const MOTIVES = {
    dor: {
      label: "Tenho dores nas articulações",
      text: "Dores articulares podem ter diferentes causas — inflamatórias, mecânicas ou relacionadas a outras condições. A avaliação ajuda a compreender o contexto.",
      wa: `Olá! Tenho dores nas articulações e gostaria de agendar uma avaliação com o ${CONFIG.doctorName}.`,
    },
    rigidez: {
      label: "Percebo rigidez ao acordar",
      text: "A rigidez, principalmente em determinados períodos do dia, é uma informação relevante e pode ser avaliada junto a outros sinais.",
      wa: `Olá! Tenho percebido rigidez, principalmente em alguns períodos do dia, e gostaria de consultar os horários disponíveis.`,
    },
    inchaco: {
      label: "Tenho inchaço em alguma articulação",
      text: "O inchaço articular pode estar relacionado a diferentes situações e costuma ser um dos pontos observados durante o exame clínico.",
      wa: `Olá! Percebi inchaço em uma articulação e gostaria de agendar uma avaliação com o ${CONFIG.doctorName}.`,
    },
    muscular: {
      label: "Sinto dores musculares frequentes",
      text: "Dores musculares frequentes podem envolver diferentes fatores e, por isso, costumam ser avaliadas dentro de um contexto mais amplo.",
      wa: `Olá! Tenho sentido dores musculares frequentes e gostaria de agendar uma avaliação com o ${CONFIG.doctorName}.`,
    },
    movimento: {
      label: "Tenho dificuldade para realizar movimentos",
      text: "A dificuldade de movimento pode se relacionar a diferentes condições e costuma ser observada junto ao histórico e ao exame físico.",
      wa: `Olá! Tenho notado dificuldade para realizar alguns movimentos e gostaria de agendar uma avaliação.`,
    },
    exames: {
      label: "Recebi exames alterados",
      text: "Um resultado alterado não deve ser interpretado isoladamente — ele passa a fazer sentido dentro do quadro clínico completo.",
      wa: `Olá! Recebi resultados de exames alterados e gostaria de agendar uma avaliação com o ${CONFIG.doctorName}.`,
    },
    diagnostico: {
      label: "Tenho uma doença reumática diagnosticada",
      text: "Quem já possui um diagnóstico reumatológico pode buscar acompanhamento contínuo para revisar sintomas, exames e tratamento.",
      wa: `Olá! Já possuo um diagnóstico reumatológico e gostaria de receber informações sobre acompanhamento com o ${CONFIG.doctorName}.`,
    },
    revisar: {
      label: "Quero revisar meu tratamento",
      text: "A revisão de um tratamento em andamento pode considerar a evolução dos sintomas, exames recentes e o impacto no dia a dia.",
      wa: `Olá! Gostaria de revisar meu tratamento atual com o ${CONFIG.doctorName}.`,
    },
    crises: {
      label: "Tenho crises recorrentes de dor",
      text: "Crises recorrentes costumam ser avaliadas quanto à frequência, aos possíveis fatores associados e ao histórico geral.",
      wa: `Olá! Tenho crises recorrentes de dor e gostaria de agendar uma avaliação com o ${CONFIG.doctorName}.`,
    },
    ossea: {
      label: "Quero avaliar minha saúde óssea",
      text: "A avaliação da saúde óssea pode considerar idade, histórico, medicamentos e outros fatores individuais.",
      wa: `Olá! Gostaria de agendar uma consulta para avaliação relacionada à saúde óssea.`,
    },
    familiar: {
      label: "Preciso de acompanhamento para um familiar",
      text: "É possível buscar orientação e agendamento para um familiar adulto que precise de avaliação reumatológica.",
      wa: `Olá! Gostaria de agendar uma avaliação para um familiar com o ${CONFIG.doctorName}.`,
    },
    segunda: {
      label: "Busco uma segunda avaliação",
      text: "Uma segunda avaliação pode ajudar a reunir mais informações antes da definição dos próximos passos.",
      wa: `Olá! Gostaria de agendar uma segunda avaliação com o ${CONFIG.doctorName}.`,
    },
    livre: {
      label: "Prefiro explicar diretamente durante a consulta",
      text: "Também é possível apenas agendar a consulta e explicar os detalhes diretamente com o médico.",
      wa: `Olá! Gostaria de agendar uma consulta com o ${CONFIG.doctorName} e prefiro explicar os detalhes durante o atendimento.`,
    },
  };

  function initMotiveSelector() {
    const grid = document.querySelector("[data-motive-grid]");
    const panel = document.querySelector("[data-motive-panel]");
    if (!grid || !panel) return;

    const title = panel.querySelector("[data-motive-title]");
    const text = panel.querySelector("[data-motive-text]");
    const cta = panel.querySelector("[data-motive-cta]");

    grid.querySelectorAll(".motive-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-motive");
        const item = MOTIVES[key];
        if (!item) return;

        grid.querySelectorAll(".motive-btn").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");

        title.textContent = item.label;
        text.textContent = item.text;
        cta.setAttribute("href", waLink(item.wa));

        panel.classList.add("is-open");
        panel.setAttribute("aria-live", "polite");
        if (window.innerWidth < 860) {
          panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
        }
      });
    });
  }

  /* --------------------------------------------------------------
     Copiar telefone / endereço
     -------------------------------------------------------------- */
  function initCopyButtons() {
    const toast = document.querySelector(".toast");
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy") === "phone" ? CONFIG.phoneDisplay : fullAddress;
        try {
          await navigator.clipboard.writeText(value);
          showToast(toast, "Copiado para a área de transferência");
        } catch (e) {
          showToast(toast, "Não foi possível copiar automaticamente");
        }
      });
    });
  }

  let toastTimer;
  function showToast(toast, message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* --------------------------------------------------------------
     Formulário — validação simples, sem coleta de dados sensíveis.
     Sem backend configurado: o envio organiza os dados em uma
     mensagem de WhatsApp para a Clínica La Vita e Bella. Para usar
     um serviço de e-mail/CRM, substitua a função handleSubmit.
     -------------------------------------------------------------- */
  function initForm() {
    const form = document.querySelector("#formulario-contato");
    if (!form) return;
    const status = form.querySelector(".form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (form.querySelector('[name="empresa"]')?.value) {
        return; // honeypot preenchido — provável spam, ignora silenciosamente
      }

      const name = form.querySelector('[name="nome"]').value.trim();
      const phone = form.querySelector('[name="whatsapp"]').value.trim();
      const reason = form.querySelector('[name="motivo"]').value;
      const period = form.querySelector('[name="periodo"]').value;
      const modality = form.querySelector('[name="modalidade"]').value;
      const message = form.querySelector('[name="mensagem"]').value.trim();
      const consent = form.querySelector('[name="consentimento"]').checked;

      if (!name || !phone || !reason || !consent) {
        setStatus(status, "Preencha os campos obrigatórios e aceite a Política de Privacidade.", false);
        return;
      }

      const lines = [
        `Olá! Vim pelo site e gostaria de agendar uma avaliação com o ${CONFIG.doctorName}.`,
        `Nome: ${name}`,
        `WhatsApp: ${phone}`,
        `Motivo: ${reason}`,
        modality ? `Modalidade de interesse: ${modality}` : null,
        period ? `Melhor período: ${period}` : null,
        message ? `Mensagem: ${message}` : null,
      ].filter(Boolean);

      window.open(waLink(lines.join("\n")), "_blank", "noopener");
      setStatus(status, "Tudo pronto! Abrimos o WhatsApp com os dados preenchidos para você confirmar o envio.", true);
      form.reset();
    });
  }

  function setStatus(node, msg, ok) {
    if (!node) return;
    node.textContent = msg;
    node.classList.remove("ok", "err");
    node.classList.add(ok ? "ok" : "err");
  }

  /* --------------------------------------------------------------
     Aviso de cookies — apenas cookies essenciais são usados por
     padrão. Preparado para futuras integrações opcionais.
     -------------------------------------------------------------- */
  function initCookieBanner() {
    const banner = document.querySelector(".cookie-banner");
    if (!banner) return;
    const KEY = "drjoaolucas_cookie_consent";
    if (localStorage.getItem(KEY)) return;

    setTimeout(() => banner.classList.add("is-visible"), 900);

    banner.querySelectorAll("[data-cookie-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        localStorage.setItem(KEY, btn.getAttribute("data-cookie-choice"));
        banner.classList.remove("is-visible");
      });
    });
  }

  /* --------------------------------------------------------------
     Ajusta o padding do body quando a barra mobile está presente
     -------------------------------------------------------------- */
  function initMobileBarVisibility() {
    if (document.querySelector(".mobile-bar")) {
      document.body.classList.add("has-mobile-bar");
    }
  }
})();
