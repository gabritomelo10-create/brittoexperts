/* PALCOS — slides passando no telão de LED atrás da silhueta do palestrante */
(function () {
  var screen = document.getElementById("led-screen");
  if (!screen) return;
  var DECKS = [
    { name: "omena", n: 9, d: "Rodrigo Omena · palestra “Quem não vende desaparece”: roteiro, narrativa e slides para mostrar à advocacia que autoridade se constrói aparecendo." },
    { name: "carol", n: 8, d: "Editora Waymaker · pitch do livro “Carol, já escovou os dentes?” para escolas e órgãos públicos, com realidade aumentada e inclusão neurodivergente." },
    { name: "transito", n: 8, d: "Editora Waymaker · pitch do livro “Olha o Trânsito!”, a educação no trânsito em sala de aula, com parceria pública e execução direta." }
  ];
  var tabs = document.querySelectorAll(".pc-tabs [data-deck]");
  var count = document.getElementById("st-count");
  var desc = document.getElementById("pc-desc");
  var stage = document.getElementById("telao");
  var deck = 0, idx = 0, timer = null, imgs = [], visible = false;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function build() {
    var D = DECKS[deck];
    screen.innerHTML = "";
    imgs = [];
    for (var i = 1; i <= D.n; i++) {
      var im = new Image();
      im.alt = "Slide " + i + " de " + D.n;
      im.decoding = "async";
      im.src = "img/slides/" + D.name + "-" + i + ".webp";
      if (i === 1) im.className = "on";
      screen.appendChild(im);
      imgs.push(im);
    }
    idx = 0;
    desc.textContent = D.d;
    show(0);
  }
  function show(i) {
    var n = imgs.length;
    idx = (i + n) % n;
    imgs.forEach(function (im, k) { im.className = k === idx ? "on" : ""; });
    count.textContent = (idx + 1) + " / " + n;
  }
  function play() {
    stop();
    if (reduce || !visible) return;
    timer = setInterval(function () { show(idx + 1); }, 3400);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  Array.prototype.forEach.call(tabs, function (b) {
    b.addEventListener("click", function () {
      deck = +b.getAttribute("data-deck");
      Array.prototype.forEach.call(tabs, function (t) { t.setAttribute("aria-selected", t === b ? "true" : "false"); });
      build(); play();
    });
  });
  document.getElementById("st-prev").addEventListener("click", function () { show(idx - 1); play(); });
  document.getElementById("st-next").addEventListener("click", function () { show(idx + 1); play(); });
  screen.addEventListener("click", function () { show(idx + 1); play(); });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      visible ? play() : stop();
    }, { threshold: 0.25 }).observe(stage);
  } else { visible = true; }
  build(); play();

  /* Marcas: no toque (sem hover) a página rola sozinha quando o card aparece */
  var pgs = document.querySelectorAll(".pg");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("in", e.isIntersecting); });
    }, { threshold: 0.55 });
    Array.prototype.forEach.call(pgs, function (p) { io.observe(p); });
  }
})();
