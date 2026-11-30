/* Palco único da abertura.
   Estados: 0 frase por trás do astronauta · 1 os quatro boxes · 2..5 dentro de cada braço.
   O scroll anda pelos estados na ordem; setas, teclado e cliques pulam direto.
   Dentro de um braço, o box vai para o centro e os cases aparecem ao redor; cada case abre uma galeria. */
(function () {
  var sec = document.getElementById("inicio");
  if (!sec) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var pin = document.getElementById("intro-pin");
  var fig = document.getElementById("intro-fig");
  var cv = document.getElementById("intro-brush");
  var ast = document.getElementById("intro-ast");
  var satsEl = document.getElementById("sats");
  var cards = Array.prototype.slice.call(sec.querySelectorAll(".icard"));
  var hint = document.getElementById("intro-hint"), cue = document.getElementById("intro-scroll");
  var bar = document.getElementById("focus-bar"), more = bar.querySelector(".fb-more");
  var svg = document.getElementById("intro-lines"), NS = "http://www.w3.org/2000/svg";
  var nav = document.getElementById("armnav"), dots = Array.prototype.slice.call(nav.querySelectorAll(".an-dots button"));
  var ARMS = ["branding", "marketing", "sites", "palestras"], N = 6;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var WA = "5592991218255";
  function wa(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); }
  if (!fine) hint.querySelector("span").textContent = "Arraste o dedo no capacete";

  /* ================= conteúdo de cada braço ================= */
  var A = "https://claude.ai/artifact/";
  var DATA = {
    branding: [
      { t: "Suysei", k: "Restaurante japonês", img: "img/marcas/suysei-1.webp", gal: ["suysei-1", "suysei-2", "suysei-3", "suysei-4"], caps: ["Fachada", "Sacola take away", "Cardápio", "Dólmã"], d: "Do manifesto à lenda da carpa: uma travessia do Japão ao Brasil virou marca, com selo, paleta, pattern e todas as aplicações.", list: ["Conceito e manifesto", "Logotipo em 4 versões", "Paleta, tipografia e pattern", "Aplicações em 3D"], url: A + "Be13QYdzxBhyNq77YZWPmJ" },
      { t: "AVRA", k: "Incorporadora · Boa Vista", img: "img/marcas/avra-1.webp", gal: ["avra-1", "avra-2", "avra-3", "avra-4"], caps: ["Pavilhão de vendas", "Recepção", "Portfólio", "Placa de obra"], d: "Nome, conceito e assinatura de uma incorporadora de alto padrão, com o pattern BR20 e um guia de identidade interativo.", list: ["Nome e conceito", "Assinatura revisada", "Pattern BR20", "Aplicações físicas e digitais"], url: A + "8chGvoZNMAMJ2tT4Hkow6w" },
      { t: "AnMar Lovers", k: "Love store", img: "img/marcas/anmar-1.webp", gal: ["anmar-1", "anmar-2", "anmar-3", "anmar-4"], caps: ["Letreiro", "Presente", "Loja", "Cartão"], d: "Do primeiro traço do coração à cereja que vira o “O” de LOVERS: brandbook, estúdio 3D e kit com 80 peças.", list: ["Construção do logo", "Símbolo em 3D", "Pattern e ícones", "Kit com 80 peças"], url: A + "VaAQndQ4W439EeGCAFvQdd" },
      { t: "A sua marca", k: "Próximo case", cta: true, d: "Nome, conceito, identidade e um guia de marca interativo, como os cases ao lado.", wa: "Olá! Quero criar (ou renovar) a minha marca com a BRITTO*." }
    ],
    marketing: [
      { t: "Artesã", k: "Farmácia de manipulação", tone: 0 },
      { t: "Yroayk", k: "Supermercados", tone: 1 },
      { t: "Clínica Anmar", k: "Clínica", tone: 2 },
      { t: "Dr. Angelo Pagotto", k: "Saúde · médico", tone: 3 },
      { t: "Você", k: "Próximo cliente", cta: true, wa: "Olá! Quero que a BRITTO* cuide do marketing da minha empresa." }
    ],
    sites: [
      { t: "Site de alto nível", k: "Rápido e feito para o celular", ui: "site" },
      { t: "Agendamentos", k: "Agenda online + WhatsApp", ui: "agenda" },
      { t: "CRM", k: "Cada contato vira lead", ui: "crm" },
      { t: "Gestão", k: "Números do negócio ao vivo", ui: "gestao" },
      { t: "Plataforma de ensino", k: "Cursos e área de membros", ui: "ead" },
      { t: "Pagamentos", k: "Pix, cartão e assinatura", ui: "pag" }
    ],
    palestras: [
      { t: "Ícaro Gaspar", k: "CEO All In Consultoria", img: "img/palestrantes/icaro-gaspar.jpg", d: "Palestra: All In Faixa Preta." , portrait: true },
      { t: "Roberta Gaspar", k: "Mentora All In Club", img: "img/palestrantes/roberta-gaspar.jpg", portrait: true },
      { t: "Luis Cunha", k: "CSO All In Consultoria", img: "img/palestrantes/luis-cunha.jpg", portrait: true },
      { t: "Angel", k: "Método PDV · Barbeiro", img: "img/palestrantes/angel.jpg", portrait: true },
      { t: "Grupo Gerber · 25 anos", k: "Convenção", d: "Abertura com o tema De Volta para o Futuro: o carro do fundador vira um DeLorean e ele entra ao vivo tocando guitarra.", case: true },
      { t: "O advogado que não vende está desaparecido", k: "Palestra · Rodrigo Omena", d: "A palestra inteira contada como um caso policial: ocorrência, pistas e o método que resolve o caso.", case: true }
    ]
  };
  var SITE_D = {
    site: "Design de alto nível que carrega rápido, funciona no celular e leva o visitante até o contato.",
    agenda: "O cliente escolhe o horário no site; a agenda confirma e avisa pelo WhatsApp.",
    crm: "Cada formulário e conversa vira um lead com histórico, etapa do funil e lembretes.",
    gestao: "Painéis com vendas, agendamentos e indicadores atualizados, num só lugar.",
    ead: "Cursos, aulas em vídeo, área de membros e certificados, com a cara da sua marca.",
    pag: "Pix, cartão e assinaturas direto no site, com recibo automático."
  };
  function uiMini(kind) {
    var m = { site: '<i class="u-hero"></i><i class="u-btn"></i>', agenda: '<i class="u-cal">' + new Array(15).join("<b></b>") + "</i>", crm: '<i class="u-rows"><b></b><b></b><b></b></i>', gestao: '<i class="u-bars"><b></b><b></b><b></b><b></b><b></b></i>', ead: '<i class="u-course"><b></b><b></b><b></b></i><i class="u-prog"></i>', pag: '<i class="u-card"></i><i class="u-btn"></i>' };
    return '<span class="sat-ui">' + (m[kind] || "") + "</span>";
  }

  /* ================= cases ao redor ================= */
  var sats = [];
  function buildSats(arm) {
    satsEl.innerHTML = ""; sats = [];
    (DATA[arm] || []).forEach(function (it, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sat sat-" + arm + (it.cta ? " sat-cta" : "") + (it.portrait ? " sat-p" : "") + (it.case ? " sat-case" : "");
      b.style.setProperty("--i", i);
      var media = it.img ? '<span class="sat-img" style="background-image:url(' + it.img + ')"></span>' : it.ui ? uiMini(it.ui) : it.cta ? '<span class="sat-plus">+</span>' : '<span class="sat-tone t' + (it.tone || 0) + '"><i></i></span>';
      b.innerHTML = '<span class="sat-in">' + media + '<span class="sat-txt"><b>' + esc(it.t) + "</b><small>" + esc(it.k) + "</small></span>" + (it.url ? '<span class="sat-go">Ver galeria →</span>' : "") + "</span>";
      b.addEventListener("click", function () { openGal(arm, it); });
      if (fine && !reduce) {
        b.addEventListener("pointermove", function (e) {
          var r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          b.style.setProperty("--ty", ((x - 0.5) * 20).toFixed(1) + "deg"); b.style.setProperty("--tx", ((0.5 - y) * 16).toFixed(1) + "deg");
        });
        b.addEventListener("pointerleave", function () { b.style.setProperty("--ty", "0deg"); b.style.setProperty("--tx", "0deg"); });
      }
      satsEl.appendChild(b); sats.push(b);
    });
  }

  /* ================= galeria ================= */
  var gal = document.getElementById("gal"), gMedia = document.getElementById("gal-media"), lastFocus = null;
  function openGal(arm, it) {
    lastFocus = document.activeElement;
    document.getElementById("gal-k").textContent = it.k;
    document.getElementById("gal-t").textContent = it.t;
    var d = it.d || (arm === "sites" ? SITE_D[it.ui] : arm === "marketing" ? (it.cta ? "Estratégia, produção de conteúdo, design de alto nível e animações para a sua empresa." : "Estratégia de marketing, produção de conteúdo, design de alto nível e animações, todo mês.") : "");
    document.getElementById("gal-d").textContent = d;
    var list = it.list || (arm === "marketing" ? ["Estratégia de marketing", "Produção de conteúdo", "Design de alto nível", "Animações"] : []);
    document.getElementById("gal-list").innerHTML = list.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("");
    if (it.gal) {
      gMedia.innerHTML = '<div class="gm-main"><img src="img/marcas/' + it.gal[0] + '.webp" alt="' + esc(it.t + ": " + it.caps[0]) + '"></div><div class="gm-thumbs">' +
        it.gal.map(function (g, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-i="' + i + '"><img src="img/marcas/' + g + '.webp" alt="' + esc(it.caps[i]) + '"></button>'; }).join("") + "</div>";
      gMedia.querySelectorAll(".gm-thumbs button").forEach(function (tb) {
        tb.addEventListener("click", function () {
          var i = +tb.dataset.i, im = gMedia.querySelector(".gm-main img");
          im.classList.remove("in"); void im.offsetWidth;
          im.src = "img/marcas/" + it.gal[i] + ".webp"; im.alt = it.t + ": " + it.caps[i]; im.classList.add("in");
          gMedia.querySelectorAll(".gm-thumbs button").forEach(function (o) { o.classList.toggle("on", o === tb); });
        });
      });
    } else if (it.img) gMedia.innerHTML = '<div class="gm-main gm-p"><img src="' + it.img + '" alt="' + esc(it.t) + '"></div>';
    else if (it.ui) gMedia.innerHTML = '<div class="gm-main gm-ui">' + uiMini(it.ui) + "</div>";
    else gMedia.innerHTML = '<div class="gm-main gm-ast"><img src="img/brand/simbolo-limao.svg" alt=""></div>';
    var links = "";
    if (it.url) links += '<a class="btn magnet" href="' + it.url + '" target="_blank" rel="noopener">Ver a apresentação da marca <span class="arr">↗</span></a>';
    links += '<a class="btn ghost" href="' + wa(it.wa || "Olá! Vim pelo site da BRITTO* GROUP e quero conversar sobre " + it.t + ".") + '" target="_blank" rel="noopener">' + (it.cta ? "Quero começar" : "Falar com a BRITTO*") + "</a>";
    document.getElementById("gal-links").innerHTML = links;
    gal.hidden = false;
    requestAnimationFrame(function () { gal.classList.add("on"); gal.querySelector(".gal-x").focus(); });
  }
  function closeGal() {
    gal.classList.remove("on");
    setTimeout(function () { gal.hidden = true; if (lastFocus) lastFocus.focus(); }, 380);
  }
  gal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeGal(); });

  /* ================= estados ================= */
  var state = -1, W = 0, H = 0;
  function cardSize() { return { w: cards[0].offsetWidth, h: cards[0].offsetHeight }; }
  function place(el, x, y, s, o, z) {
    el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) scale(" + s.toFixed(3) + ")";
    el.style.opacity = o;
    el.style.zIndex = z || "";
  }
  function layout() {
    W = pin.clientWidth; H = pin.clientHeight;
    var c = cardSize(), mob = W <= 900, g = mob ? 16 : Math.max(24, (W - 1200) / 2 + 24);
    var cx = W / 2 - c.w / 2, cy = H * 0.42 - c.h / 2;
    var focus = state >= 2 ? state - 2 : -1;
    cards.forEach(function (el, i) {
      el.classList.toggle("focus", i === focus);
      el.classList.toggle("dock", focus >= 0 && i !== focus);
      el.tabIndex = state === 0 ? -1 : 0;
      if (state <= 0) { place(el, cx, cy, 0.4, 0); return; }
      if (state === 1) {
        var left = i % 2 === 0, top = i < 2;
        var x = mob ? (left ? g : W - g - c.w) : (left ? g + (top ? 0 : 16) : W - g - c.w - (top ? 0 : 16));
        var y = mob ? (top ? H * 0.11 : H * 0.11 + c.h + 12) : (top ? H * 0.17 : H * 0.55);
        place(el, x, y, 1, 1); return;
      }
      if (i === focus) {
        var fs = mob ? 1 : 1.18;
        place(el, W / 2 - c.w / 2, mob ? H * 0.06 : H * 0.42 - c.h / 2, fs, 1, 5); return;
      }
      // dock embaixo
      var others = [0, 1, 2, 3].filter(function (k) { return k !== focus; }), j = others.indexOf(i);
      var dw = c.w * 0.62, gap = 10, tot = others.length * dw + (others.length - 1) * gap;
      place(el, W / 2 - tot / 2 + j * (dw + gap) - (c.w - dw) / 2, H - c.h * 0.62 - (mob ? 80 : 96) - (c.h - c.h * 0.62) / 2, 0.62, 0.85, 4);
    });
    // cases ao redor do braço em foco
    var n = sats.length, rowH = [];
    sats.forEach(function (e, i) { var r = Math.floor(i / 2); rowH[r] = Math.max(rowH[r] || 0, e.offsetHeight); });
    sats.forEach(function (el, i) {
      var sw = el.offsetWidth, sh = el.offsetHeight, x, y;
      if (mob) {
        var col = i % 2, row = Math.floor(i / 2);
        x = col ? W / 2 + 6 : W / 2 - 6 - sw; y = H * 0.06 + focusH() + 22; for (var rr = 0; rr < row; rr++) y += rowH[rr] + 10;
      } else {
        var rx = Math.min(W * 0.36, 540), ry = Math.min(H * 0.29, 250);
        var ang = (-90 + 360 * (i + 0.5) / n) * Math.PI / 180;
        x = W / 2 + Math.cos(ang) * rx - sw / 2; y = H * 0.42 + Math.sin(ang) * ry - sh / 2;
      }
      el.style.setProperty("--x", x.toFixed(1) + "px"); el.style.setProperty("--y", y.toFixed(1) + "px");
    });
    drawLines(focus, c, mob);
  }
  function focusH() { var f = sec.querySelector('.icard.focus .icard-in'); return f ? f.offsetHeight : cards[0].offsetHeight; }
  function drawLines(focus, c, mob) {
    svg.innerHTML = "";
    if (mob) return;
    var pts = [], from;
    if (state === 1) {
      var fr = fig.getBoundingClientRect(), pr = pin.getBoundingClientRect();
      from = [fr.left + fr.width / 2 - pr.left, fr.top + fr.height * 0.42 - pr.top];
      cards.forEach(function (el, i) {
        var m = /translate3d\(([-\d.]+)px,([-\d.]+)px/.exec(el.style.transform); if (!m) return;
        var left = i % 2 === 0;
        pts.push([+m[1] + (left ? c.w : 0), +m[2] + c.h / 2]);
      });
    } else if (focus >= 0) {
      from = [W / 2, H * 0.42];
      sats.forEach(function (el) { pts.push([parseFloat(el.style.getPropertyValue("--x")) + el.offsetWidth / 2, parseFloat(el.style.getPropertyValue("--y")) + el.offsetHeight / 2]); });
    }
    pts.forEach(function (p, i) {
      var path = document.createElementNS(NS, "path"), mx = (p[0] + from[0]) / 2;
      path.setAttribute("d", "M" + from[0] + " " + from[1] + " C" + mx + " " + from[1] + " " + mx + " " + p[1] + " " + p[0] + " " + p[1]);
      path.setAttribute("pathLength", "1"); path.style.transitionDelay = (0.25 + i * 0.08) + "s";
      svg.appendChild(path);
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { svg.querySelectorAll("path").forEach(function (p) { p.classList.add("on"); }); }); });
  }
  function setState(s) {
    s = clamp(s, 0, N - 1);
    if (s === state) return;
    var prevArm = state >= 2 ? ARMS[state - 2] : null;
    state = s;
    sec.dataset.state = s;
    var arm = s >= 2 ? ARMS[s - 2] : null;
    if (arm !== prevArm) {
      sats.forEach(function (el) { el.classList.add("out"); });
      var old = sats;
      if (arm) {
        setTimeout(function () {
          if (state - 2 !== ARMS.indexOf(arm)) return;
          buildSats(arm); layout(); setTimeout(layout, 60);
          requestAnimationFrame(function () { sats.forEach(function (el) { el.classList.add("in"); }); });
        }, old.length ? 320 : 0);
      } else setTimeout(function () { if (state < 2) { satsEl.innerHTML = ""; sats = []; } }, 320);
      more.setAttribute("href", "#" + (arm || "branding"));
      more.textContent = arm ? "Ver tudo deste braço ↓" : "";
    }
    layout();
    dots.forEach(function (d, i) { d.classList.toggle("on", i === s - 2); if (i === s - 2) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    nav.querySelector(".an-prev").disabled = s <= 0;
    nav.querySelector(".an-next").disabled = false;
  }
  /* scroll ↔ estado */
  function stateTop(s) { var h = sec.offsetHeight - innerHeight; return sec.offsetTop + (s + 0.5) / N * h; }
  function go(s) {
    if (s >= N) { window.scrollTo({ top: sec.offsetTop + sec.offsetHeight, behavior: reduce ? "auto" : "smooth" }); return; }
    window.scrollTo({ top: stateTop(clamp(s, 0, N - 1)), behavior: reduce ? "auto" : "smooth" });
  }
  cards.forEach(function (el, i) { el.addEventListener("click", function () { go(2 + i); }); });
  dots.forEach(function (d, i) { d.addEventListener("click", function () { go(2 + i); }); });
  nav.querySelector(".an-prev").addEventListener("click", function () { go(state - 1); });
  nav.querySelector(".an-next").addEventListener("click", function () { go(state + 1); });
  bar.querySelector(".fb-back").addEventListener("click", function () { go(1); });
  document.addEventListener("keydown", function (e) {
    if (!gal.hidden) { if (e.key === "Escape") closeGal(); return; }
    if (e.target.closest("input, textarea, select, [contenteditable]") || e.altKey || e.ctrlKey || e.metaKey) return;
    var r = sec.getBoundingClientRect(); if (r.bottom < innerHeight * 0.5 || r.top > 0) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(state + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(state - 1); }
  });
  // cards 3D: inclinação
  if (fine && !reduce) cards.forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ty", ((x - 0.5) * 18).toFixed(2) + "deg"); c.style.setProperty("--tx", ((0.5 - y) * 14).toFixed(2) + "deg");
      c.style.setProperty("--sx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--sy", (y * 100).toFixed(1) + "%");
      c.classList.add("on");
    });
    c.addEventListener("pointerleave", function () { c.style.setProperty("--ty", "0deg"); c.style.setProperty("--tx", "0deg"); c.classList.remove("on"); });
  });

  /* ================= pincel: rastro fluido com respingos ================= */
  var ctx = cv.getContext("2d");
  var mask = document.createElement("canvas"), mctx = mask.getContext("2d");
  var layer = document.createElement("canvas"), lctx = layer.getContext("2d");
  var base = new Image(), face = new Image(), ready = 0;
  base.src = "img/astronauta.webp"; face.src = "img/gabriel-hero.webp";
  [base, face].forEach(function (im) { im.onload = function () { if (++ready === 2) { fig.classList.add("ready"); sizeBrush(); } }; });
  var FW = 0, FH = 0, dpr = 1, R = 18, dirty = true, alive = 0, drops = [];
  function sizeBrush() {
    dpr = Math.min(1.6, window.devicePixelRatio || 1);
    FW = fig.clientWidth; FH = fig.clientHeight;
    [cv, mask, layer].forEach(function (c) { c.width = Math.round(FW * dpr); c.height = Math.round(FH * dpr); });
    mctx.fillStyle = "#fff"; R = Math.max(14, FW * 0.028); dirty = true;
  }
  function dab(x, y, ang, r, bristles) {
    mctx.save(); mctx.translate(x * dpr, y * dpr); mctx.rotate(ang);
    mctx.globalAlpha = 1; mctx.beginPath(); mctx.ellipse(0, 0, r * 0.75, r * 0.58, 0, 0, 6.283); mctx.fill();
    for (var i = 0; i < bristles; i++) {
      var g = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
      mctx.globalAlpha = 0.75 + Math.random() * 0.25;
      mctx.beginPath(); mctx.ellipse((Math.random() - 0.5) * r * 1.1, g * r * 2.6, (1.4 + Math.random() * 3.6) * dpr * 2, (0.4 + Math.random() * 1.2) * dpr, 0, 0, 6.283); mctx.fill();
    }
    mctx.restore(); dirty = true; alive = 1;
  }
  function splash(x, y, vx, vy, speed) {
    // gotas lançadas para frente e para os lados do traço
    var n = Math.min(6, 1 + Math.floor(speed / 9));
    for (var i = 0; i < n; i++) {
      var a = Math.atan2(vy, vx) + (Math.random() - 0.5) * 2.4, v = speed * (0.25 + Math.random() * 0.6) + 2;
      drops.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: (0.6 + Math.random() * 1.6) * (R / 18), life: 1 });
    }
    if (drops.length > 260) drops.splice(0, drops.length - 260);
  }
  var tx = null, ty = null, bx = null, by = null, last = 0, inside = false, pvx = 0, pvy = 0;
  fig.addEventListener("pointermove", function (e) {
    var r = fig.getBoundingClientRect(), s = r.width / FW || 1;
    tx = (e.clientX - r.left) / s; ty = (e.clientY - r.top) / s;
    if (bx === null) { bx = tx; by = ty; }
    inside = true; last = performance.now(); hint.classList.add("off");
  });
  fig.addEventListener("pointerleave", function () { inside = false; });
  function brushStep() {
    if (tx !== null) {
      // mola: o pincel acelera e desacelera atrás do ponteiro
      pvx = (pvx + (tx - bx) * 0.22) * 0.62; pvy = (pvy + (ty - by) * 0.22) * 0.62;
      var nx = bx + pvx, ny = by + pvy, dx = nx - bx, dy = ny - by, d = Math.hypot(dx, dy);
      if (d > 0.3) {
        var n = Math.max(1, Math.ceil(d / (R * 0.14))), ang = Math.atan2(dy, dx), k = clamp(1.15 - d / 120, 0.45, 1.15);
        for (var i = 1; i <= n; i++) dab(bx + dx * i / n, by + dy * i / n, ang, R * dpr * k, 14);
        if (Math.random() < 0.55) splash(nx, ny, dx, dy, d);
      }
      bx = nx; by = ny;
      if (!inside && d < 0.3) tx = ty = bx = by = null;
    }
    // as gotas voam, perdem força e deixam pingos e riscos
    for (var j = drops.length - 1; j >= 0; j--) {
      var o = drops[j];
      o.x += o.vx; o.y += o.vy; o.vx *= 0.82; o.vy = o.vy * 0.82 + 0.18; o.life -= 0.09;
      mctx.globalAlpha = 1;
      mctx.beginPath(); mctx.arc(o.x * dpr, o.y * dpr, o.r * dpr * (0.4 + o.life * 0.6), 0, 6.283); mctx.fill();
      if (o.life <= 0 || Math.hypot(o.vx, o.vy) < 0.3) {
        mctx.beginPath(); mctx.arc(o.x * dpr, o.y * dpr, o.r * dpr * 1.3, 0, 6.283); mctx.fill();
        drops.splice(j, 1);
      }
      dirty = true; alive = 1;
    }
  }
  function render() {
    if (ready < 2 || !FW) return;
    if (alive > 0) {
      // a tinta seca devagar e o capacete volta
      mctx.save(); mctx.globalCompositeOperation = "destination-out"; mctx.globalAlpha = reduce ? 0.06 : 0.02;
      mctx.fillRect(0, 0, mask.width, mask.height); mctx.restore();
      alive -= 0.0035; dirty = true;
      if (alive <= 0) { mctx.clearRect(0, 0, mask.width, mask.height); alive = 0; }
    }
    if (!dirty) return;
    dirty = false;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(base, 0, 0, cv.width, cv.height);
    if (alive > 0) {
      // onde há tinta: o astronauta some (capacete incluído) e aparece o Gabriel
      lctx.globalCompositeOperation = "source-over";
      lctx.clearRect(0, 0, layer.width, layer.height);
      lctx.drawImage(mask, 0, 0); lctx.drawImage(mask, 0, 0);
      lctx.globalCompositeOperation = "destination-in";
      lctx.drawImage(face, 0, 0, layer.width, layer.height);
      ctx.globalCompositeOperation = "destination-out";
      ctx.drawImage(layer, 0, 0); ctx.drawImage(layer, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      lctx.globalCompositeOperation = "source-in";
      lctx.drawImage(face, 0, 0, layer.width, layer.height);
      ctx.drawImage(layer, 0, 0);
    }
  }

  /* ================= laço ================= */
  var amx = 0, amy = 0, sax = 0, say = 0, t0 = performance.now(), visible = true;
  if (fine) window.addEventListener("pointermove", function (e) { amx = e.clientX / innerWidth - 0.5; amy = e.clientY / innerHeight - 0.5; }, { passive: true });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(sec);
  function frame(now) {
    requestAnimationFrame(frame);
    var r = sec.getBoundingClientRect(), h = Math.max(1, r.height - innerHeight), p = clamp(-r.top / h, 0, 0.9999);
    var inIntro = r.top <= 1 && r.bottom > innerHeight * 0.6;
    nav.classList.toggle("on", inIntro && state >= 1 && gal.hidden);
    if (!visible) return;
    setState(Math.floor(p * N));
    var t = (now - t0) / 1000;
    if (!reduce && ready === 2 && now - last > 2800 && state === 0) {
      tx = FW * (0.5 + 0.12 * Math.sin(t * 1.3)); ty = FH * (0.26 + 0.07 * Math.sin(t * 2.3 + 1));
      if (bx === null) { bx = tx; by = ty; }
    }
    brushStep();
    sax += (amx - sax) * 0.06; say += (amy - say) * 0.06;
    ast.style.transform = "translate(-50%,-50%) rotateX(" + (-say * 24).toFixed(2) + "deg) rotateY(" + (sax * 30).toFixed(2) + "deg) rotate(" + ((reduce ? 0 : t * 14) + p * 300).toFixed(2) + "deg)";
    cue.style.opacity = state === 0 ? 1 : 0;
    render();
  }
  window.addEventListener("resize", function () { sizeBrush(); layout(); });
  sizeBrush();
  setState(0);
  requestAnimationFrame(frame);
})();
