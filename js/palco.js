/* PALCOS — mosaico de capas. Tocar numa capa (ou num slide) abre o telão de LED com a
   silhueta do palestrante na frente e os slides daquela apresentação passando sozinhos. */
(function () {
  var dlg = document.getElementById("telao-dlg"), screen = document.getElementById("led-screen");
  if (!dlg || !screen) return;
  function seq(name, n) { var a = []; for (var i = 1; i <= n; i++) a.push("img/slides/" + name + "-" + i + ".webp"); return a; }
  var DECKS = {
    omena: { t: "Rodrigo Omena", s: "Palestra “Quem não vende desaparece” · a nova advocacia", imgs: ["img/capas/omena.webp"].concat(seq("omena", 9).slice(1)) },
    carol: { t: "Carol, já escovou os dentes?", s: "Pitch · Editora Waymaker, para escolas e órgãos públicos", imgs: seq("carol", 8) },
    transito: { t: "Olha o Trânsito!", s: "Pitch · Editora Waymaker, educação no trânsito em sala de aula", imgs: seq("transito", 8) },
    protecao: { t: "+Proteção", s: "Apresentação comercial", imgs: ["img/capas/protecao.webp"] },
    mlplaw: { t: "MLP Law", s: "Apresentação comercial · Bello Pimentel Advogados", imgs: ["img/capas/mlplaw.webp"] },
    gdv: { t: "Mentoria GDV", s: "Apresentação · Mr. Feitoza e GDV Educação", imgs: ["img/capas/gdv.webp"] },
    marco: { t: "Marco Castilhos", s: "Guia de identidade visual · campanha de deputado estadual", imgs: ["img/capas/marco.webp"] },
    suysei: { t: "Suysei", s: "Proposta de logotipo e aplicações", imgs: ["img/capas/suysei.webp"] },
    campanha: { t: "Máquina de percepção e vitória", s: "Dossiê de design, motion e jingles para campanhas", imgs: ["img/capas/campanha.webp"] }
  };
  var count = document.getElementById("st-count"), tEl = document.getElementById("td-t"), sEl = document.getElementById("td-s");
  var prev = document.getElementById("st-prev"), next = document.getElementById("st-next");
  var idx = 0, timer = null, imgs = [];
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function build(key) {
    var D = DECKS[key] || DECKS.omena;
    tEl.textContent = D.t; sEl.textContent = D.s;
    screen.innerHTML = ""; imgs = [];
    D.imgs.forEach(function (src, i) {
      var im = new Image(); im.alt = "Slide " + (i + 1) + " de " + D.imgs.length; im.decoding = "async"; im.src = src;
      screen.appendChild(im); imgs.push(im);
    });
    var many = imgs.length > 1;
    prev.hidden = next.hidden = !many; count.textContent = many ? "" : "Capa";
    show(0);
  }
  function show(i) {
    var n = imgs.length; idx = (i + n) % n;
    imgs.forEach(function (im, k) { im.className = k === idx ? "on" : ""; });
    if (n > 1) count.textContent = (idx + 1) + " / " + n;
  }
  function play() { stop(); if (!reduce && imgs.length > 1) timer = setInterval(function () { show(idx + 1); }, 3200); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function open(key) {
    build(key);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    document.documentElement.classList.add("dlg-open");
    play();
  }
  function close() { stop(); if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  dlg.addEventListener("close", function () { stop(); document.documentElement.classList.remove("dlg-open"); });

  document.querySelectorAll(".mz-t[data-deck]").forEach(function (b) {
    b.addEventListener("click", function () { open(b.getAttribute("data-deck")); });
  });
  document.getElementById("td-x").addEventListener("click", close);
  dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  prev.addEventListener("click", function () { show(idx - 1); play(); });
  next.addEventListener("click", function () { show(idx + 1); play(); });
  screen.addEventListener("click", function () { show(idx + 1); play(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { show(idx + 1); play(); }
    if (e.key === "ArrowLeft") { show(idx - 1); play(); }
  });
  /* o mosaico pausa quando o mouse está em cima, para dar tempo de escolher */
  document.querySelectorAll(".mz-row").forEach(function (r) {
    r.addEventListener("pointerenter", function () { r.classList.add("hold"); });
    r.addEventListener("pointerleave", function () { r.classList.remove("hold"); });
  });
})();
