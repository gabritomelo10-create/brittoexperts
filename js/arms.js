/* Os braços: baralho de mockups das marcas, feed de marketing e o hub de integrações dos sites. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Branding: baralho que abre em leque no hover e gira no clique ---------- */
  document.querySelectorAll("[data-deck]").forEach(function (deck) {
    var cards = Array.prototype.slice.call(deck.children), top = 0, timer = null;
    function paint() { cards.forEach(function (c, i) { c.style.setProperty("--k", (i - top + cards.length) % cards.length); }); }
    function next() { top = (top + 1) % cards.length; paint(); }
    deck.addEventListener("click", next);
    deck.addEventListener("pointermove", function (e) {
      if (!fine || reduce) return;
      var r = deck.getBoundingClientRect();
      deck.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(2) + "deg");
      deck.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 10).toFixed(2) + "deg");
    });
    deck.addEventListener("pointerleave", function () { deck.style.setProperty("--ry", "0deg"); deck.style.setProperty("--rx", "0deg"); });
    // passa sozinho quando está na tela
    new IntersectionObserver(function (es) {
      clearInterval(timer);
      if (es[0].isIntersecting && !reduce) timer = setInterval(function () { if (!deck.matches(":hover")) next(); }, 3200);
    }, { threshold: 0.4 }).observe(deck);
    paint();
  });

  /* ---------- Marketing: feed de peças correndo ---------- */
  var feed = document.getElementById("mk-feed");
  if (feed) {
    var T = [
      ["Carrossel", "5 sinais de que…"], ["Reels", "Bastidores"], ["Story", "Agende hoje"], ["Post", "Antes e depois"],
      ["Anúncio", "Oferta da semana"], ["Reels", "Dúvida do paciente"], ["Carrossel", "Guia rápido"], ["Story", "Enquete"]
    ];
    var html = T.map(function (t, i) { return '<div class="feed-card f' + (i % 4) + '"><span>' + t[0] + "</span><b>" + t[1] + "</b><i></i></div>"; }).join("");
    feed.innerHTML = html + html;
  }

  /* ---------- Sites: hub de integrações ---------- */
  var hub = document.getElementById("hub");
  if (hub) {
    var svg = document.getElementById("hub-lines"), core = hub.querySelector(".hub-browser");
    var nodes = Array.prototype.slice.call(hub.querySelectorAll(".hub-node"));
    var views = Array.prototype.slice.call(hub.querySelectorAll(".hb-view"));
    var url = document.getElementById("hub-url");
    var URLS = { site: "seunegocio.com.br", agenda: "seunegocio.com.br/agendar", crm: "painel.seunegocio.com.br/crm", ead: "aulas.seunegocio.com.br", gestao: "painel.seunegocio.com.br", pag: "seunegocio.com.br/checkout" };
    var NS = "http://www.w3.org/2000/svg", paths = [], cur = "site", auto = null, ai = 0;
    function draw() {
      svg.innerHTML = ""; paths = [];
      if (getComputedStyle(svg).display === "none") return;
      var s = hub.getBoundingClientRect(), c = core.getBoundingClientRect();
      var cx = c.left + c.width / 2 - s.left, cy = c.top + c.height / 2 - s.top;
      nodes.forEach(function (n) {
        var r = n.getBoundingClientRect(), nx = r.left + r.width / 2 - s.left, ny = r.top + r.height / 2 - s.top;
        var p = document.createElementNS(NS, "path");
        p.setAttribute("d", "M" + nx + " " + ny + " C" + ((nx + cx) / 2) + " " + ny + " " + ((nx + cx) / 2) + " " + cy + " " + cx + " " + cy);
        p.dataset.v = n.dataset.v;
        svg.appendChild(p); paths.push(p);
      });
      mark(cur);
    }
    function mark(v) {
      cur = v;
      views.forEach(function (el) { el.classList.toggle("on", el.dataset.v === v); });
      nodes.forEach(function (n) { n.classList.toggle("on", n.dataset.v === v); });
      paths.forEach(function (p) { p.classList.toggle("on", p.dataset.v === v); });
      url.textContent = URLS[v] || URLS.site;
    }
    nodes.forEach(function (n, i) {
      n.addEventListener("mouseenter", function () { clearInterval(auto); mark(n.dataset.v); });
      n.addEventListener("focus", function () { clearInterval(auto); mark(n.dataset.v); });
      n.addEventListener("click", function () { clearInterval(auto); mark(n.dataset.v); });
    });
    hub.addEventListener("mouseleave", start);
    function start() {
      clearInterval(auto);
      if (reduce) return;
      auto = setInterval(function () { ai = (ai + 1) % nodes.length; mark(nodes[ai].dataset.v); }, 2600);
    }
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) { draw(); start(); } else clearInterval(auto); }, { threshold: 0.2 }).observe(hub);
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(draw, 150); });
    if (document.fonts) document.fonts.ready.then(draw);
  }
})();
