/* CASOS BRITTO* — todas as campanhas flutuam juntas num leque; a da frente é contada por alto
   ao lado. Troca sozinha a cada poucos segundos (pausa com o mouse em cima), e responde a
   setas, pontos, clique nos quadros de trás e arrastar no celular. */
(function () {
  var root = document.querySelector(".cs");
  if (!root) return;
  var frs = Array.prototype.slice.call(root.querySelectorAll(".cs-fr"));
  var infos = Array.prototype.slice.call(root.querySelectorAll(".cs-info"));
  var dots = Array.prototype.slice.call(root.querySelectorAll(".cs-dots button"));
  var N = frs.length, cur = 0, timer = null, hover = false, visible = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function layout() {
    var mob = innerWidth <= 820;
    frs.forEach(function (f, k) {
      var d = ((k - cur) % N + N) % N; if (d > N / 2) d -= N;  // distância circular: -2..2
      var ad = Math.abs(d), sgn = d < 0 ? -1 : 1;
      var x = d === 0 ? 0 : sgn * (mob ? 26 + (ad - 1) * 12 : 30 + (ad - 1) * 16);   // em % da largura do palco
      var y = ad * (mob ? 3 : 5), sc = 1 - ad * (mob ? 0.16 : 0.15), ry = -d * (mob ? 14 : 18), rz = d * 2.5;
      f.style.transform = "translate(-50%,-50%) translate(" + x + "%," + y + "%) perspective(1400px) rotateY(" + ry + "deg) rotate(" + rz + "deg) scale(" + sc.toFixed(3) + ")";
      f.style.zIndex = 10 - ad;
      f.style.opacity = ad > 2 ? 0 : (1 - ad * 0.18).toFixed(2);
      f.style.filter = ad ? "brightness(" + (0.75 - ad * 0.12).toFixed(2) + ")" : "none";
      f.classList.toggle("on", d === 0);
      f.tabIndex = d === 0 ? 0 : -1;
    });
    infos.forEach(function (n, k) { n.classList.toggle("on", k === cur); });
    dots.forEach(function (b, k) { b.classList.toggle("on", k === cur); });
  }
  function go(i) { cur = ((i % N) + N) % N; layout(); restart(); }
  function restart() {
    if (timer) clearInterval(timer);
    if (reduce) return;
    timer = setInterval(function () { if (!hover && visible && !document.hidden) { cur = (cur + 1) % N; layout(); } }, 6500);
  }
  frs.forEach(function (f, k) {
    f.addEventListener("click", function (e) { if (k !== cur) { e.preventDefault(); go(k); } });
  });
  dots.forEach(function (b, k) { b.addEventListener("click", function () { go(k); }); });
  root.querySelector(".cs-prev").addEventListener("click", function () { go(cur - 1); });
  root.querySelector(".cs-next").addEventListener("click", function () { go(cur + 1); });
  root.addEventListener("pointerenter", function () { hover = true; });
  root.addEventListener("pointerleave", function () { hover = false; });
  /* arrastar para os lados no celular */
  var sx = null, stage = root.querySelector(".cs-stage");
  stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
  });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.3 }).observe(root);
  window.addEventListener("resize", layout);
  layout(); restart();
})();
