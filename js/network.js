/* ================================================================
   network.js — "Sinais em Conexão"
   Gera campos de pontos conectados em SVG (decorativos), usados no
   cabeçalho (hero) e como acabamento discreto em outras seções.
   Não representa anatomia, sistema nervoso ou constelação — apenas
   uma metáfora abstrata de sinais que se conectam.
   ================================================================ */

(function (global) {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function buildPoints(count, w, h, margin) {
    const pts = [];
    for (let i = 0; i < count; i++) {
      pts.push({
        x: rand(margin, w - margin),
        y: rand(margin, h - margin),
        r: rand(2, 4),
      });
    }
    return pts;
  }

  function connect(points, maxDist, maxLinks) {
    const links = [];
    for (let i = 0; i < points.length; i++) {
      let count = 0;
      for (let j = i + 1; j < points.length; j++) {
        if (count >= maxLinks) break;
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          links.push({ a: points[i], b: points[j], dist });
          count++;
        }
      }
    }
    return links;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  }

  /**
   * Cria um campo de rede dentro de um container.
   * @param {HTMLElement} container
   * @param {Object} opts { density, maxDist, maxLinks, animate, color, lineColor }
   */
  function createNetworkField(container, opts) {
    if (!container) return;
    const options = Object.assign(
      {
        density: 0.028,
        maxDist: 190,
        maxLinks: 3,
        animate: true,
        color: "var(--verde-musgo)",
        lineColor: "var(--bege-profundo)",
        minCount: 10,
        maxCount: 34,
      },
      opts || {}
    );

    const rect = container.getBoundingClientRect();
    const w = Math.max(rect.width, 320);
    const h = Math.max(rect.height, 320);
    const margin = 24;

    let count = Math.round(w * h * options.density * 0.001);
    count = Math.min(options.maxCount, Math.max(options.minCount, count));
    if (window.innerWidth < 640) count = Math.round(count * 0.55);

    const points = buildPoints(count, w, h, margin);
    const links = connect(points, options.maxDist, options.maxLinks);

    const svg = el("svg", {
      viewBox: `0 0 ${w} ${h}`,
      preserveAspectRatio: "xMidYMid slice",
      "aria-hidden": "true",
      focusable: "false",
    });
    svg.classList.add("network-svg");
    svg.style.width = "100%";
    svg.style.height = "100%";

    const lineGroup = el("g", { stroke: options.lineColor, "stroke-width": "1" });
    const dotGroup = el("g", { fill: options.color });

    links.forEach((link, i) => {
      const line = el("line", {
        x1: link.a.x,
        y1: link.a.y,
        x2: link.b.x,
        y2: link.b.y,
        opacity: "0.45",
      });
      if (options.animate && !reduceMotion) {
        line.style.strokeDasharray = String(link.dist);
        line.style.strokeDashoffset = String(link.dist);
        line.style.transition = `stroke-dashoffset 1100ms cubic-bezier(.22,1,.36,1) ${
          220 + i * 26
        }ms`;
      }
      lineGroup.appendChild(line);
    });

    points.forEach((p, i) => {
      const dot = el("circle", { cx: p.x, cy: p.y, r: p.r });
      if (options.animate && !reduceMotion) {
        dot.style.opacity = "0";
        dot.style.transformOrigin = `${p.x}px ${p.y}px`;
        dot.style.transform = "scale(.4)";
        dot.style.transition = `opacity 520ms ease ${i * 40}ms, transform 520ms cubic-bezier(.22,1,.36,1) ${
          i * 40
        }ms`;
      }
      dotGroup.appendChild(dot);
    });

    svg.appendChild(lineGroup);
    svg.appendChild(dotGroup);
    container.appendChild(svg);

    if (options.animate && !reduceMotion) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          lineGroup.querySelectorAll("line").forEach((l) => (l.style.strokeDashoffset = "0"));
          dotGroup.querySelectorAll("circle").forEach((c) => {
            c.style.opacity = "1";
            c.style.transform = "scale(1)";
          });
        });
      });
    }

    return svg;
  }

  global.SignalNetwork = { createNetworkField };
})(window);
