/* Deck de pitch: os slides empilhados em 3D passam sozinhos com o cronômetro de 10 minutos;
   setas, lista ao lado e o clique no deck avançam; o deck inclina com o mouse. */
(function () {
  var pd = document.getElementById("pd");
  if (!pd) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var deck = document.getElementById("pd-deck"), stage = document.getElementById("pd-stage");
  var slides = Array.prototype.slice.call(deck.querySelectorAll(".pd-slide"));
  var items = Array.prototype.slice.call(document.querySelectorAll("#pd-list button"));
  var ring = document.getElementById("pd-ring"), clock = document.getElementById("pd-clock");
  var n = slides.length, cur = 0, timer = null, visible = false, hover = false, t0 = performance.now();
  function paint() {
    slides.forEach(function (s, i) {
      var k = (i - cur + n) % n;
      s.style.setProperty("--k", k);
      s.classList.toggle("on", k === 0);
      s.classList.toggle("gone", k === n - 1 && n > 2);
    });
    items.forEach(function (b, i) { b.classList.toggle("on", i === cur); });
    // 10 minutos divididos entre os slides
    var left = 600 - Math.round(cur * 600 / n), m = Math.floor(left / 60), sec = left % 60;
    clock.textContent = m + ":" + (sec < 10 ? "0" : "") + sec;
    ring.style.strokeDashoffset = (cur / n).toFixed(3);
  }
  function go(i) { cur = (i + n) % n; paint(); restart(); }
  function restart() {
    clearInterval(timer);
    if (reduce || !visible) return;
    timer = setInterval(function () { if (!hover) { cur = (cur + 1) % n; paint(); } }, 3400);
  }
  pd.querySelector(".pd-prev").addEventListener("click", function () { go(cur - 1); });
  pd.querySelector(".pd-next").addEventListener("click", function () { go(cur + 1); });
  deck.addEventListener("click", function () { go(cur + 1); });
  items.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
  stage.addEventListener("pointerenter", function () { hover = true; });
  stage.addEventListener("pointerleave", function () { hover = false; deck.style.setProperty("--ry", "0deg"); deck.style.setProperty("--rx", "0deg"); });
  if (fine && !reduce) stage.addEventListener("pointermove", function (e) {
    var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    deck.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(2) + "deg");
    deck.style.setProperty("--rx", ((0.5 - y) * 10).toFixed(2) + "deg");
  });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; restart(); }, { threshold: 0.3 }).observe(pd);
  paint();
})();
