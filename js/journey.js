/* Entrar em cada card.
   - Rolando: antes de cada braço há um portal; o card cresce até engolir a tela e você "entra" nele.
   - Clicando em um card (ou nas bolinhas do navegador): o card voa até ocupar a tela e leva direto ao braço.
   - Setas (botões ou teclado) seguem a ordem: Branding → Marketing → Sites → Palestras. */
(function () {
  var ARMS = ["branding", "marketing", "sites", "palestras"];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function map(v, a, b) { return clamp((v - a) / (b - a), 0, 1); }
  function easeIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var portals = ARMS.map(function (k) { return document.getElementById("p-" + k); });
  var contents = ARMS.map(function (k) { return document.getElementById(k); });
  var nav = document.getElementById("armnav"), zoomer = document.getElementById("zoomer");
  var dots = Array.prototype.slice.call(nav.querySelectorAll(".an-dots button"));
  var after = document.getElementById("gabriel");

  /* ---------- portais ---------- */
  function portals_frame() {
    portals.forEach(function (pt) {
      if (!pt) return;
      var r = pt.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      var q = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
      var card = pt.querySelector(".portal-card"), flash = pt.querySelector(".portal-flash");
      var a = easeIO(map(q, 0, 0.32)), z = Math.pow(map(q, 0.4, 1), 2.2);
      card.style.opacity = (a * (1 - map(q, 0.86, 1))).toFixed(3);
      card.style.transform = "translate(-50%,-50%) scale(" + (0.72 + 0.28 * a + z * 9).toFixed(3) + ") rotateX(" + ((1 - a) * 14).toFixed(2) + "deg)";
      card.style.filter = "blur(" + (map(q, 0.7, 1) * 10).toFixed(1) + "px)";
      flash.style.opacity = (map(q, 0.55, 0.85) * (1 - map(q, 0.9, 1))).toFixed(3);
    });
  }

  /* ---------- navegador ---------- */
  function current() {
    var y = innerHeight * 0.5, cur = -1;
    portals.forEach(function (pt, i) { if (pt && pt.getBoundingClientRect().top <= y) cur = i; });
    return cur;
  }
  function nav_frame() {
    var firstTop = portals[0].getBoundingClientRect().top, endTop = after ? after.getBoundingClientRect().top : 1e9;
    var show = firstTop < innerHeight * 0.4 && endTop > innerHeight * 0.6;
    nav.classList.toggle("on", show);
    var c = current();
    dots.forEach(function (d, i) { d.classList.toggle("on", i === c); if (i === c) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    nav.querySelector(".an-prev").disabled = c <= 0;
    nav.querySelector(".an-next").disabled = c >= ARMS.length - 1;
  }

  /* ---------- entrar no card ---------- */
  var busy = false;
  function enter(k, from) {
    var i = ARMS.indexOf(k), target = contents[i];
    if (i < 0 || !target || busy) return;
    var dest = target.getBoundingClientRect().top + scrollY - (k === "palestras" ? 0 : 0);
    if (reduce) { window.scrollTo(0, dest); return; }
    busy = true;
    var r = from ? from.getBoundingClientRect() : { left: innerWidth / 2 - 140, top: innerHeight / 2 - 90, width: 280, height: 180 };
    var src = from ? from.querySelector(".icard-in, .portal-card") || from : null;
    zoomer.innerHTML = "";
    if (src) { var cl = src.cloneNode(true); cl.removeAttribute("style"); cl.classList.add("zoomer-card"); zoomer.appendChild(cl); }
    else zoomer.innerHTML = '<div class="zoomer-card"><b>' + (dots[i] ? dots[i].getAttribute("aria-label") : "") + "</b></div>";
    var s = zoomer.style;
    s.transition = "none"; s.opacity = "1"; s.display = "block";
    s.left = r.left + "px"; s.top = r.top + "px"; s.width = r.width + "px"; s.height = r.height + "px"; s.borderRadius = "18px";
    zoomer.getBoundingClientRect();
    s.transition = "left .7s cubic-bezier(.7,0,.2,1), top .7s cubic-bezier(.7,0,.2,1), width .7s cubic-bezier(.7,0,.2,1), height .7s cubic-bezier(.7,0,.2,1), border-radius .7s, opacity .45s";
    s.left = "0px"; s.top = "0px"; s.width = innerWidth + "px"; s.height = innerHeight + "px"; s.borderRadius = "0px";
    zoomer.classList.add("grow");
    setTimeout(function () {
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, target.getBoundingClientRect().top + scrollY);
      document.documentElement.style.scrollBehavior = "";
      history.pushState(null, "", "#" + k);
      requestAnimationFrame(function () {
        s.opacity = "0";
        setTimeout(function () { s.display = "none"; zoomer.classList.remove("grow"); busy = false; }, 480);
      });
    }, 720);
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-go]");
    if (!el) return;
    e.preventDefault(); e.stopImmediatePropagation();
    enter(el.getAttribute("data-go"), el.classList.contains("icard") ? el : null);
  }, true);
  function step(d) {
    var c = current(), n = clamp(c + d, 0, ARMS.length - 1);
    if (c < 0 && d > 0) n = 0;
    if (n === c) return;
    enter(ARMS[n], null);
  }
  nav.querySelector(".an-prev").addEventListener("click", function () { step(-1); });
  nav.querySelector(".an-next").addEventListener("click", function () { step(1); });
  document.addEventListener("keydown", function (e) {
    if (e.target.closest("input, textarea, select, [contenteditable]") || e.altKey || e.ctrlKey || e.metaKey) return;
    var intro = document.getElementById("inicio").getBoundingClientRect().bottom > innerHeight * 0.5;
    if (!nav.classList.contains("on") && !intro) return;
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });

  function frame() { requestAnimationFrame(frame); portals_frame(); nav_frame(); }
  requestAnimationFrame(frame);
})();
