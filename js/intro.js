/* Abertura.
   - O astronauta BRITTO* em foco, com o asterisco girando e o brilho atrás.
   - O mouse é um pincel de cerdas, fluido, que revela o rosto do Gabriel.
   - Rolando, MARCAS · MARKETING · SITES · PALCOS surgem por trás da figura
     e depois voam para virar os quatro cards, cada um com o seu ícone 3D. */
(function () {
  var sec = document.getElementById("inicio");
  if (!sec) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var pin = document.getElementById("intro-pin");
  var fig = document.getElementById("intro-fig");
  var cv = document.getElementById("intro-brush");
  var ast = document.getElementById("intro-ast");
  var words = Array.prototype.slice.call(sec.querySelectorAll(".bw"));
  var cards = Array.prototype.slice.call(sec.querySelectorAll(".icard"));
  var hint = document.getElementById("intro-hint"), cue = document.getElementById("intro-scroll"), end = document.getElementById("intro-end");
  var svg = document.getElementById("intro-lines"), NS = "http://www.w3.org/2000/svg";
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function map(v, a, b) { return clamp((v - a) / (b - a), 0, 1); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function easeIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  if (!fine) hint.querySelector("span").textContent = "Arraste o dedo no capacete";

  /* ---------- pincel ---------- */
  var ctx = cv.getContext("2d");
  var mask = document.createElement("canvas"), mctx = mask.getContext("2d");
  var layer = document.createElement("canvas"), lctx = layer.getContext("2d");
  var base = new Image(), face = new Image(), ready = 0;
  base.src = "img/astronauta.webp"; face.src = "img/gabriel-hero.webp";
  [base, face].forEach(function (im) { im.onload = function () { if (++ready === 2) { fig.classList.add("ready"); size(); } }; });
  var W = 0, H = 0, dpr = 1, R = 18, dirty = true, alive = 0;

  function size() {
    dpr = Math.min(1.6, window.devicePixelRatio || 1);
    W = fig.clientWidth; H = fig.clientHeight;
    [cv, mask, layer].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    mctx.fillStyle = "#fff";
    R = Math.max(14, W * 0.03);
    dirty = true;
    layout();
  }
  function stamp(x, y, ang, k) {
    var r = R * dpr * k;
    mctx.save(); mctx.translate(x * dpr, y * dpr); mctx.rotate(ang);
    mctx.globalAlpha = 1;
    mctx.beginPath(); mctx.ellipse(0, 0, r * 0.7, r * 0.55, 0, 0, 6.283); mctx.fill();
    for (var i = 0; i < 18; i++) {
      var g = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
      var sy = g * r * 2.5, sx = (Math.random() - 0.5) * r;
      mctx.globalAlpha = 0.7 + Math.random() * 0.3;
      mctx.beginPath(); mctx.ellipse(sx, sy, (1.4 + Math.random() * 3.4) * dpr * 2, (0.4 + Math.random() * 1.1) * dpr, 0, 0, 6.283); mctx.fill();
    }
    if (Math.random() < 0.2) {
      var a2 = Math.random() * 6.283, d2 = r * (1.2 + Math.random());
      mctx.beginPath(); mctx.arc(Math.cos(a2) * d2, Math.sin(a2) * d2, (0.7 + Math.random() * 1.5) * dpr, 0, 6.283); mctx.fill();
    }
    mctx.restore();
    dirty = true; alive = 1;
  }
  // o pincel persegue o ponteiro com suavidade: traço contínuo e fluido
  var tx = null, ty = null, bx = null, by = null, last = 0, inside = false;
  fig.addEventListener("pointermove", function (e) {
    var r = fig.getBoundingClientRect(), s = r.width / W || 1;
    tx = (e.clientX - r.left) / s; ty = (e.clientY - r.top) / s;
    if (bx === null) { bx = tx; by = ty; stamp(bx, by, 0, 1); }
    inside = true; last = performance.now(); hint.classList.add("off");
  });
  fig.addEventListener("pointerleave", function () { inside = false; });
  function brush() {
    if (tx === null) return;
    var nx = bx + (tx - bx) * 0.42, ny = by + (ty - by) * 0.42;
    var dx = nx - bx, dy = ny - by, d = Math.hypot(dx, dy);
    if (d > 0.4) {
      var n = Math.max(1, Math.ceil(d / (R * 0.16))), ang = Math.atan2(dy, dx), k = clamp(1.1 - d / 220, 0.6, 1.1);
      for (var i = 1; i <= n; i++) stamp(bx + dx * i / n, by + dy * i / n, ang, k);
    }
    bx = nx; by = ny;
    if (!inside && d < 0.4) { tx = ty = bx = by = null; }
  }
  function render() {
    if (ready < 2 || !W) return;
    if (alive > 0) {
      mctx.save(); mctx.globalCompositeOperation = "destination-out"; mctx.globalAlpha = reduce ? 0.06 : 0.024;
      mctx.fillRect(0, 0, mask.width, mask.height); mctx.restore();
      alive -= 0.004; dirty = true;
      if (alive <= 0) { mctx.clearRect(0, 0, mask.width, mask.height); alive = 0; }
    }
    if (!dirty) return;
    dirty = false;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(base, 0, 0, cv.width, cv.height);
    if (alive > 0) {
      lctx.globalCompositeOperation = "source-over";
      lctx.clearRect(0, 0, layer.width, layer.height);
      lctx.drawImage(mask, 0, 0); lctx.drawImage(mask, 0, 0);
      lctx.globalCompositeOperation = "source-in";
      lctx.drawImage(face, 0, 0, layer.width, layer.height);
      ctx.drawImage(layer, 0, 0);
    }
  }

  /* ---------- palavras → cards ---------- */
  var lines = [];
  function layout() {
    var pr = pin.getBoundingClientRect(), fr = fig.getBoundingClientRect();
    cards.forEach(function (c, i) {
      c.style.transform = "none";
      var cr = c.getBoundingClientRect(), w = words[i], wr;
      w.style.transform = "none"; wr = w.getBoundingClientRect();
      c._cx = cr.left + cr.width / 2; c._cy = cr.top + cr.height / 2;
      w._dx = c._cx - (wr.left + wr.width / 2); w._dy = c._cy - (wr.top + wr.height / 2);
      c._dx = -w._dx; c._dy = -w._dy;
    });
    svg.innerHTML = ""; lines = [];
    if (innerWidth <= 900) return;
    var cx = fr.left + fr.width / 2 - pr.left, cy = fr.top + fr.height * 0.4 - pr.top;
    cards.forEach(function (c, i) {
      var left = i % 2 === 0, cr = c.getBoundingClientRect();
      var ax = (left ? cr.right : cr.left) - pr.left, ay = cr.top + cr.height / 2 - pr.top, mx = (ax + cx) / 2;
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", "M" + cx + " " + cy + " C" + mx + " " + cy + " " + mx + " " + ay + " " + ax + " " + ay);
      p.setAttribute("pathLength", "1"); svg.appendChild(p); lines.push(p);
    });
  }
  window.addEventListener("resize", size);

  /* ---------- cards: inclinação ---------- */
  if (fine && !reduce) cards.forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ty", ((x - 0.5) * 18).toFixed(2) + "deg"); c.style.setProperty("--tx", ((0.5 - y) * 14).toFixed(2) + "deg");
      c.style.setProperty("--sx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--sy", (y * 100).toFixed(1) + "%");
      c.classList.add("on");
    });
    c.addEventListener("pointerleave", function () { c.style.setProperty("--ty", "0deg"); c.style.setProperty("--tx", "0deg"); c.classList.remove("on"); });
  });

  /* ---------- asterisco segue o mouse ---------- */
  var amx = 0, amy = 0, sax = 0, say = 0;
  if (fine) window.addEventListener("pointermove", function (e) { amx = e.clientX / innerWidth - 0.5; amy = e.clientY / innerHeight - 0.5; }, { passive: true });

  var prog = 0, t0 = performance.now(), visible = true;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(sec);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    var r = sec.getBoundingClientRect(), target = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
    prog += (target - prog) * (reduce ? 1 : 0.14);
    var p = prog, t = (now - t0) / 1000;

    // pincel automático no capacete enquanto ninguém mexe
    if (!reduce && ready === 2 && now - last > 2800 && p < 0.1) {
      tx = W * (0.5 + 0.1 * Math.sin(t * 1.4)); ty = H * (0.27 + 0.06 * Math.sin(t * 2.2 + 1));
      if (bx === null) { bx = tx; by = ty; }
    }
    brush();

    // asterisco: gira sozinho, acelera com o scroll e inclina com o mouse
    sax += (amx - sax) * 0.06; say += (amy - say) * 0.06;
    ast.style.transform = "translate(-50%,-50%) rotateX(" + (-say * 24).toFixed(2) + "deg) rotateY(" + (sax * 30).toFixed(2) + "deg) rotate(" + ((reduce ? 0 : t * 14) + p * 240).toFixed(2) + "deg) scale(" + (1 - p * 0.25).toFixed(3) + ")";

    cue.style.opacity = (1 - map(p, 0.01, 0.05)).toFixed(3);
    hint.style.opacity = (1 - map(p, 0.08, 0.14)).toFixed(3);
    // palavras surgem por trás da figura
    var m = easeIO(map(p, 0.3, 0.48));
    words.forEach(function (w, i) {
      var k = ease(map(p, 0.05 + i * 0.055, 0.14 + i * 0.055));
      var o = k * (1 - map(m, 0.55, 1));
      w.style.opacity = o.toFixed(3);
      // no computador as palavras saem de trás da figura para os lados; no celular sobem de baixo
      var side = innerWidth > 900 ? (w.classList.contains("bw-l") ? 1 : -1) : 0;
      var sx = side * (1 - k) * w.offsetWidth * 0.75;
      w.style.clipPath = side ? "none" : "inset(" + ((1 - k) * 100).toFixed(1) + "% 0 0 0)";
      w.style.transform = "translate(" + (sx + w._dx * m).toFixed(1) + "px," + (w._dy * m).toFixed(1) + "px) scale(" + (1 - m * 0.82).toFixed(3) + ")";
    });
    // a figura recua um pouco
    fig.style.transform = "translateX(-50%) scale(" + (1 - m * 0.12).toFixed(4) + ")";
    // os cards nascem onde as palavras chegam
    cards.forEach(function (c, i) {
      var k = ease(map(m, 0.5 + i * 0.06, 0.92 + i * 0.02));
      c.style.opacity = k.toFixed(3);
      c.style.transform = "translate(" + (c._dx * (1 - k) * 0.25).toFixed(1) + "px," + (c._dy * (1 - k) * 0.25).toFixed(1) + "px) scale(" + (0.6 + 0.4 * k).toFixed(3) + ")";
      c.style.pointerEvents = k > 0.9 ? "auto" : "none";
      if (lines[i]) lines[i].style.strokeDashoffset = (1 - map(p, 0.46 + i * 0.03, 0.6 + i * 0.03)).toFixed(3);
    });
    var e4 = ease(map(p, 0.62, 0.74));
    end.style.opacity = e4.toFixed(3);
    end.style.transform = "translate(-50%," + ((1 - e4) * 20).toFixed(1) + "px)";
    end.style.pointerEvents = e4 > 0.5 ? "auto" : "none";
    render();
  }
  size();
  requestAnimationFrame(frame);
})();
