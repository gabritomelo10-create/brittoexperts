/* Os braços: BRITTO* no centro; os cards nascem de trás dele, ficam ligados por linhas de luz
   e flutuam em perspectiva, inclinando com o mouse. */
(function () {
  var sec = document.getElementById("ecossistema");
  if (!sec) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var stage = document.getElementById("orbit-stage");
  var core = document.getElementById("orbit-core");
  var svg = document.getElementById("orbit-lines");
  var cards = Array.prototype.slice.call(sec.querySelectorAll(".ocard"));
  var NS = "http://www.w3.org/2000/svg";
  function wide() { return innerWidth > 900; }

  /* ---------- nascem de trás do BRITTO* ---------- */
  function origins() {
    if (!wide()) { cards.forEach(function (c) { c.style.setProperty("--ox", "0px"); c.style.setProperty("--oy", "-30px"); }); return; }
    var cx = stage.clientWidth / 2, cy = stage.clientHeight / 2;
    cards.forEach(function (c) {
      c.style.setProperty("--ox", (cx - (c.offsetLeft + c.offsetWidth / 2)).toFixed(0) + "px");
      c.style.setProperty("--oy", (cy - (c.offsetTop + c.offsetHeight / 2)).toFixed(0) + "px");
    });
  }
  origins();
  var visible = false;
  new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
    if (visible && !sec.classList.contains("in")) { origins(); requestAnimationFrame(function () { sec.classList.add("in"); }); setTimeout(draw, 2200); }
  }, { threshold: 0.15 }).observe(sec);

  /* ---------- linhas de luz do centro até cada card (por trás) ---------- */
  var paths = [];
  function draw() {
    svg.innerHTML = ""; paths = [];
    if (!wide()) return;
    var s = stage.getBoundingClientRect(), c = core.getBoundingClientRect();
    var cx = c.left + c.width / 2 - s.left, cy = c.top + c.height / 2 - s.top;
    cards.forEach(function (card) {
      var r = card.getBoundingClientRect(), left = card.classList.contains("o-l1") || card.classList.contains("o-l2");
      var ax = (left ? r.right - 10 : r.left + 10) - s.left, ay = r.top + r.height / 2 - s.top, mx = (ax + cx) / 2;
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", "M" + cx + " " + cy + " C" + mx + " " + cy + " " + mx + " " + ay + " " + ax + " " + ay);
      svg.appendChild(p);
      var dot = document.createElementNS(NS, "circle"); dot.setAttribute("r", "3"); svg.appendChild(dot);
      paths.push({ p: p, dot: dot, len: p.getTotalLength(), t: Math.random() });
    });
  }

  /* ---------- perspectiva: o palco inteiro segue o mouse; cada card inclina sob o cursor ---------- */
  var mx = 0, my = 0, smx = 0, smy = 0;
  if (fine && !reduce) {
    sec.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2; my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    sec.addEventListener("pointerleave", function () { mx = my = 0; });
    cards.forEach(function (card, i) {
      var inn = card.querySelector(".ocard-in");
      card.addEventListener("pointermove", function (e) {
        var r = inn.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--ty", ((x - 0.5) * 22).toFixed(2) + "deg");
        card.style.setProperty("--tx", ((0.5 - y) * 18).toFixed(2) + "deg");
        card.style.setProperty("--sx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--sy", (y * 100).toFixed(1) + "%");
        card.classList.add("on");
        if (paths[i]) paths[i].p.classList.add("on");
        core.classList.add("lit");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--ty", "0deg"); card.style.setProperty("--tx", "0deg");
        card.classList.remove("on");
        if (paths[i]) paths[i].p.classList.remove("on");
        core.classList.remove("lit");
      });
    });
  }

  /* ---------- partículas ---------- */
  var cv = document.getElementById("orbit-fx"), ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, P = [];
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = sec.clientWidth; H = sec.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(120, W * H / 11000)); P = [];
    for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: 0.5 + Math.random() * 1.6, s: 0.15 + Math.random() * 0.5, a: 0.2 + Math.random() * 0.6, o: Math.random() * 6 });
    origins(); draw();
  }
  var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 150); });
  size();

  var t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    var t = (now - t0) / 1000;
    smx += (mx - smx) * 0.08; smy += (my - smy) * 0.08;
    stage.style.setProperty("--mx", smx.toFixed(3));
    stage.style.setProperty("--my", smy.toFixed(3));
    ctx.clearRect(0, 0, W, H);
    var c = core.getBoundingClientRect(), sr = sec.getBoundingClientRect();
    var cx = c.left + c.width / 2 - sr.left, cy = c.top + c.height / 2 - sr.top;
    for (var i = 0; i < P.length; i++) {
      var p = P[i];
      if (!reduce) { p.y -= p.s; p.x += Math.sin(t + p.o) * 0.2 + (cx - p.x) * 0.0006; if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; } }
      ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(t * 1.5 + p.o));
      ctx.fillStyle = i % 4 ? "#D7E44B" : "#F4F6F0";
      ctx.beginPath(); ctx.arc(p.x - smx * 10 * p.s, p.y - smy * 8 * p.s, p.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
    paths.forEach(function (o) {
      if (!reduce) o.t = (o.t + 0.007) % 1;
      var pt = o.p.getPointAtLength(o.len * (1 - o.t));
      o.dot.setAttribute("cx", pt.x); o.dot.setAttribute("cy", pt.y);
    });
  }
  requestAnimationFrame(frame);
})();
