/* MARCAS — imersão: a seção fica presa na tela e, a cada trecho de rolagem, uma marca
   ocupa o palco: o fundo assume a cor dela, a frase troca e a página real rola dentro
   do navegador. No fim, "Você pode ser o próximo!". */
(function () {
  var sec = document.getElementById("marcas");
  if (!sec || !sec.classList.contains("imersao")) return;
  var track = sec.querySelector(".im-track"), pin = sec.querySelector(".im-pin");
  var chs = Array.prototype.slice.call(sec.querySelectorAll(".im-ch"));
  var shots = Array.prototype.slice.call(sec.querySelectorAll(".im-shot"));
  var rail = Array.prototype.slice.call(sec.querySelectorAll(".im-rail li"));
  var url = sec.querySelector(".im-url"), view = sec.querySelector(".im-view"), prog = sec.querySelector(".im-prog i");
  var N = shots.length, cur = -1, visible = false;
  var names = rail.map(function (li) { return li.textContent.trim(); });

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function set(i) {
    if (i === cur) return;
    cur = i;
    chs.forEach(function (c, k) { c.classList.toggle("on", k === i); c.classList.toggle("past", k < i); });
    shots.forEach(function (s, k) { s.classList.toggle("on", k === i); s.tabIndex = k === i ? 0 : -1; });
    rail.forEach(function (li, k) { li.classList.toggle("on", k === i); li.classList.toggle("done", k < i); });
    var c = chs[i] && chs[i].style.getPropertyValue("--c");
    if (c) pin.style.setProperty("--c", c);
    pin.classList.toggle("is-last", i >= N);
    if (url) url.textContent = i < N ? names[i].toLowerCase() + " · página da marca" : "a sua marca · em breve";
  }
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    var r = track.getBoundingClientRect(), h = Math.max(1, r.height - innerHeight);
    var p = clamp(-r.top / h, 0, 0.9999), seg = p * (N + 1), i = Math.floor(seg), local = seg - i;
    set(i);
    if (prog) prog.style.transform = "scaleX(" + p.toFixed(4) + ")";
    /* a página da marca atual rola de cima a baixo enquanto ela está no palco */
    var s = shots[i];
    if (s) {
      var img = s.firstElementChild, vh = view.clientHeight, ih = img.offsetHeight || vh;
      var t = clamp((local - 0.08) / 0.84, 0, 1), ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      img.style.transform = "translateY(" + (-(ih - vh) * ease).toFixed(1) + "px)";
    }
  }
  /* clicar numa marca do trilho leva a rolagem até ela */
  rail.forEach(function (li, k) {
    li.querySelector("button").addEventListener("click", function () {
      var r = track.getBoundingClientRect(), h = r.height - innerHeight;
      window.scrollTo({ top: scrollY + r.top + h * ((k + 0.08) / (N + 1)) + 2, behavior: "smooth" });
    });
  });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(track);
  set(0);
  requestAnimationFrame(frame);
})();
