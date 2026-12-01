/* Logos 3D flutuantes: o desenho da marca é empilhado em camadas (extrusão em CSS 3D),
   balança sozinho, segue o mouse e dá uma volta no hover.
   Marcas com arquivo vetorial usam "mask"; as demais são montadas em tipografia ("t"). */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var B = {
    suysei:   { mask: "img/logos/suysei.svg", bg: "#BC1621", fg: "#F2E9E4" },
    avra:     { mask: "img/logos/avra.svg", bg: "#263B32", fg: "#F2EBDD" },
    anmar:    { mask: "img/logos/anmar.svg", bg: "#880D1B", fg: "#EAD7CF" },
    criteria: { mask: "img/logos/criteria.png", bg: "#141613", fg: "#FFFFFF", ratio: 3.4 },
    artesa:   { mask: "img/logos/artesa.png", img: true, bg: "#F6EFE6", fg: "#e9d6c8", dz: "0.35px" },
    yroyak:   { mask: "img/logos/yroyak.png", img: true, bg: "#1E4FB4", fg: "#b9c4dc", ratio: 3.3 },
    pagotto:  { t: "Angelo Pagotto", s: "Dr. · Avaliação 360°", f: "pag", bg: "#0B6B66", fg: "#F3E6CC" },
    jampro:   { t: "JAN PRO", s: "Wanderleia Perdigão", f: "jam", bg: "#0D2A4A", fg: "#F4F6F0" },
    medprev:  { mask: "img/logos/medprev.png", bg: "#0B6A43", fg: "#FFFFFF" },
    vx:       { mask: "img/logos/vx.png", img: true, bg: "#0E0E0E", fg: "#8a8a8a" },
    marykay:  { mask: "img/logos/marykay.svg", bg: "#F6D9E1", fg: "#1A1A1A", dz: "0.6px" },
    allin:    { mask: "img/logos/allin.png", img: true, bg: "#F4F1EC", fg: "#9a4a14" },
    mlplaw:   { mask: "img/logos/mlplaw.png", bg: "#5E5544", fg: "#FFFFFF" },
    protecao: { t: "+PROTEÇÃO", s: "", f: "pro", bg: "#11130F", fg: "#F4F6F0" },
    knn:      { mask: "img/logos/knn.svg", img: true, bg: "#F7F3F5", fg: "#f2a3bd", ratio: 1.96 },
    rumo:     { mask: "img/logos/rumo.svg", img: true, bg: "#16181A", fg: "#8a8a8a", ratio: 1.93 },
    waymaker: { mask: "img/logos/waymaker.png", img: true, bg: "#5B7BA8", fg: "#ffffff" },
    anmarclin:{ mask: "img/logos/anmar-clinica.png", img: true, bg: "#F4ECE0", fg: "#cdb990", dz: "0.4px" },
    videra:   { mask: "img/logos/videra.png", img: true, bg: "#F6F3EE", fg: "#b7a9c9", ratio: 3.5, dz: "0.5px" },
    allincons:{ mask: "img/logos/allin-consultoria.png", img: true, bg: "#FFF4EC", fg: "#f2b58d" },
    allinedu: { mask: "img/logos/allin-educacao.png", img: true, bg: "#1F2A3A", fg: "#8c7440", ratio: 3.3 },
    allinhub: { mask: "img/logos/allin-hub.png", img: true, bg: "#F1F4EF", fg: "#8fb59a" },
    tt:       { t: "TT", s: "Ateliê Sucré", f: "tt", bg: "#7A0E14", fg: "#E8C66A", dz: "0.9px" }
  };
  var N = 9;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function html(key, cls) {
    var b = B[key];
    if (!b) return "";
    var face = b.mask
      ? '<i class="lg-m" style="-webkit-mask-image:url(' + b.mask + ');mask-image:url(' + b.mask + ')"></i>'
      : '<span class="lg-t lg-' + b.f + '"><b>' + esc(b.t) + "</b>" + (b.s ? "<small>" + esc(b.s) + "</small>" : "") + "</span>";
    var front = b.img ? '<i class="lg-img" style="background-image:url(' + b.mask + ')"></i>' : face;
    var layers = "";
    for (var i = 0; i < N; i++) layers += '<span class="lg-l' + (i === N - 1 ? " f" : "") + '" style="--k:' + (i / (N - 1)).toFixed(3) + ";--z:" + (i - N + 1) + '" aria-hidden="' + (i === N - 1 ? "false" : "true") + '">' + (i === N - 1 ? front : face) + "</span>";
    return '<span class="lg3d ' + (cls || "") + '" style="--bg:' + b.bg + ";--fg:" + b.fg + (b.dz ? ";--dz:" + b.dz : "") + '"><span class="lg-rig">' + layers + "</span></span>";
  }
  window.Logo3D = { html: html, brands: B };
  Array.prototype.forEach.call(document.querySelectorAll("[data-brand]"), function (el) {
    var b = B[el.getAttribute("data-brand")];
    if (!b) return;
    el.style.setProperty("--bg", b.bg); el.style.setProperty("--fg", b.fg);
    el.innerHTML = html(el.getAttribute("data-brand"));
  });

  /* movimento: um laço só para todos os logos visíveis */
  var mx = innerWidth / 2, my = innerHeight / 2, t0 = performance.now();
  window.addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener("mouseover", function (e) {
    var host = e.target.closest && e.target.closest("button, a, .pt-case");
    if (!host) return;
    var lg = host.querySelector(".lg3d");
    if (!lg || host.contains(e.relatedTarget)) return;
    lg.classList.remove("spin"); void lg.offsetWidth; lg.classList.add("spin");
  });
  function frame(now) {
    requestAnimationFrame(frame);
    var t = (now - t0) / 1000, els = document.querySelectorAll(".lg3d");
    for (var i = 0; i < els.length; i++) {
      var el = els[i], r = el.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = Math.max(-1, Math.min(1, (mx - cx) / 600)), dy = Math.max(-1, Math.min(1, (my - cy) / 600));
      var ry = (reduce ? 0 : Math.sin(t * 0.8 + i * 1.7) * 16) + dx * 26;
      var rx = (reduce ? 0 : Math.cos(t * 0.6 + i) * 7) - dy * 20;
      var fy = reduce ? 0 : Math.sin(t * 1.3 + i * 0.9) * 4;
      el.style.setProperty("--ry", ry.toFixed(1) + "deg");
      el.style.setProperty("--rx", rx.toFixed(1) + "deg");
      el.style.setProperty("--fy", fy.toFixed(1) + "px");
    }
  }
  requestAnimationFrame(frame);
})();
