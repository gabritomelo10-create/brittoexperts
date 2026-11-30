/* Abertura em sequência de scroll.
   1) Gabriel sozinho, com respiro. O mouse é um pincel de cerdas que revela o astronauta BRITTO* por cima.
   2) Rolando, a frase se constrói palavra por palavra.
   3) Os quatro braços saem de trás dele, um de cada vez, ligados por linhas finas.
   4) No fim, o convite. */
(function () {
  var sec = document.getElementById("inicio");
  if (!sec) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var pin = document.getElementById("intro-pin");
  var fig = document.getElementById("intro-fig");
  var cv = document.getElementById("intro-brush");
  var title = document.getElementById("intro-title");
  var brand = document.getElementById("intro-brand");
  var end = document.getElementById("intro-end");
  var hint = document.getElementById("intro-hint");
  var cue = document.getElementById("intro-scroll");
  var svg = document.getElementById("intro-lines");
  var cards = Array.prototype.slice.call(sec.querySelectorAll(".icard"));
  var NS = "http://www.w3.org/2000/svg";
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function map(v, a, b) { return clamp((v - a) / (b - a), 0, 1); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function easeIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  if (!fine) hint.querySelector("span").textContent = "Arraste o dedo em mim";

  /* ---------- frase: cada palavra vira um span ---------- */
  var words = [];
  (function split(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
          var s = document.createElement("span"); s.className = "w"; s.textContent = w; frag.appendChild(s); words.push(s);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) split(n);
    });
  })(title);

  /* ---------- pincel de cerdas ---------- */
  var ctx = cv.getContext("2d");
  var mask = document.createElement("canvas"), mctx = mask.getContext("2d");
  var layer = document.createElement("canvas"), lctx = layer.getContext("2d");
  var base = new Image(), astro = new Image(), ready = 0;
  base.src = "img/gabriel-hero.webp"; astro.src = "img/astronauta.webp";
  [base, astro].forEach(function (im) { im.onload = function () { if (++ready === 2) { fig.classList.add("ready"); size(); } }; });
  var W = 0, H = 0, dpr = 1, R = 20, dirty = true, alive = 0;

  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = fig.clientWidth; H = fig.clientHeight;
    [cv, mask, layer].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    R = Math.max(14, W * 0.026);
    dirty = true;
    layout();
  }

  function stamp(x, y, ang, k) {
    // núcleo suave + cerdas espalhadas ao longo da direção do traço
    var r = R * dpr * k;
    mctx.save();
    mctx.translate(x * dpr, y * dpr);
    mctx.rotate(ang);
    mctx.globalAlpha = 0.9;
    mctx.beginPath(); mctx.ellipse(0, 0, r * 0.62, r * 0.5, 0, 0, 6.283); mctx.fill();
    for (var i = 0; i < 22; i++) {
      var g = (Math.random() + Math.random() + Math.random()) / 3 - 0.5; // ~gaussiana
      var sy = g * r * 2.4, sx = (Math.random() - 0.5) * r * 0.9;
      var len = (0.6 + Math.random() * 1.6) * dpr * 2.2, wid = (0.35 + Math.random() * 1.1) * dpr;
      mctx.globalAlpha = 0.6 + Math.random() * 0.4;
      mctx.beginPath(); mctx.ellipse(sx, sy, len * 2.2, wid, 0, 0, 6.283); mctx.fill();
    }
    // respingos raros que fazem o traço "abrir"
    if (Math.random() < 0.25) {
      var a2 = Math.random() * 6.283, d2 = r * (1.2 + Math.random() * 0.9);
      mctx.globalAlpha = 0.5;
      mctx.beginPath(); mctx.arc(Math.cos(a2) * d2, Math.sin(a2) * d2, (0.6 + Math.random() * 1.4) * dpr, 0, 6.283); mctx.fill();
    }
    mctx.restore();
    dirty = true; alive = 1;
  }
  mctx.fillStyle = "#fff";

  var lx = null, ly = null, last = 0;
  function stroke(x, y) {
    if (lx === null) { lx = x; ly = y; stamp(x, y, 0, 1); return; }
    var dx = x - lx, dy = y - ly, d = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
    var step = Math.max(2, R * 0.18), n = Math.max(1, Math.floor(d / step));
    var k = clamp(1.15 - d / 260, 0.55, 1.15); // rápido = traço mais fino
    for (var i = 1; i <= n; i++) stamp(lx + dx * i / n, ly + dy * i / n, ang, k);
    lx = x; ly = y;
  }
  fig.addEventListener("pointermove", function (e) {
    var r = fig.getBoundingClientRect(), s = r.width / W || 1;
    stroke((e.clientX - r.left) / s, (e.clientY - r.top) / s);
    last = performance.now();
    hint.classList.add("off");
  });
  fig.addEventListener("pointerleave", function () { lx = ly = null; });

  function render() {
    if (ready < 2 || !W) return;
    // o que foi pintado vai sumindo devagar
    if (alive) {
      mctx.save(); mctx.globalCompositeOperation = "destination-out"; mctx.globalAlpha = reduce ? 0.05 : 0.012;
      mctx.fillRect(0, 0, mask.width, mask.height); mctx.restore();
      alive = Math.max(0, alive - 0.004); dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(base, 0, 0, cv.width, cv.height);
    lctx.globalCompositeOperation = "source-over";
    lctx.clearRect(0, 0, layer.width, layer.height);
    lctx.drawImage(mask, 0, 0); lctx.drawImage(mask, 0, 0); lctx.drawImage(mask, 0, 0);
    lctx.globalCompositeOperation = "source-in";
    lctx.drawImage(astro, 0, 0, layer.width, layer.height);
    ctx.drawImage(layer, 0, 0);
  }

  /* ---------- posições: os braços partem do peito do Gabriel ---------- */
  function layout() {
    var pr = pin.getBoundingClientRect(), fr = fig.getBoundingClientRect();
    var cx = fr.left + fr.width / 2 - pr.left, cy = fr.top + fr.height * 0.45 - pr.top;
    cards.forEach(function (c) {
      c.style.transform = "none";
      var x = c.offsetLeft + c.offsetWidth / 2, y = c.offsetTop + c.offsetHeight / 2;
      c._ox = cx - x; c._oy = cy - y;
    });
    drawLines(cx, cy);
  }
  var lines = [];
  function drawLines(cx, cy) {
    svg.innerHTML = ""; lines = [];
    if (innerWidth <= 900) return;
    cards.forEach(function (c) {
      var left = c.classList.contains("ic-a") || c.classList.contains("ic-b");
      var ax = left ? c.offsetLeft + c.offsetWidth : c.offsetLeft, ay = c.offsetTop + c.offsetHeight / 2;
      var p = document.createElementNS(NS, "path"), mx = (ax + cx) / 2;
      p.setAttribute("d", "M" + cx + " " + cy + " C" + mx + " " + cy + " " + mx + " " + ay + " " + ax + " " + ay);
      p.setAttribute("pathLength", "1");
      svg.appendChild(p); lines.push(p);
    });
  }
  window.addEventListener("resize", function () { size(); });

  /* ---------- inclinação dos cards com o mouse ---------- */
  if (fine && !reduce) cards.forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ty", ((x - 0.5) * 18).toFixed(2) + "deg");
      c.style.setProperty("--tx", ((0.5 - y) * 14).toFixed(2) + "deg");
      c.style.setProperty("--sx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--sy", (y * 100).toFixed(1) + "%");
      c.classList.add("on");
    });
    c.addEventListener("pointerleave", function () { c.style.setProperty("--ty", "0deg"); c.style.setProperty("--tx", "0deg"); c.classList.remove("on"); });
  });

  /* ---------- laço: scroll + pincel ---------- */
  var prog = 0, target = 0, t0 = performance.now(), visible = true;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(sec);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    var r = sec.getBoundingClientRect();
    target = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
    prog += (target - prog) * (reduce ? 1 : 0.12);
    var p = prog, t = (now - t0) / 1000;

    // pincel automático enquanto ninguém mexe (só no começo)
    if (!reduce && now - last > 2600 && p < 0.12 && ready === 2) {
      var ax = W * (0.5 + 0.13 * Math.sin(t * 1.3)), ay = H * (0.24 + 0.07 * Math.sin(t * 2.1 + 1));
      if (Math.random() < 0.9) stroke(ax, ay);
    } else if (now - last > 2600) { lx = ly = null; }

    // 1 → 2: a frase entra palavra por palavra
    var wp = map(p, 0.05, 0.3) * words.length;
    words.forEach(function (w, i) { var k = clamp(wp - i, 0, 1); w.style.opacity = k; w.style.transform = "translateY(" + ((1 - k) * 0.5).toFixed(3) + "em)"; w.style.filter = "blur(" + ((1 - k) * 8).toFixed(1) + "px)"; });
    cue.style.opacity = (1 - map(p, 0.01, 0.06)).toFixed(3);
    hint.style.opacity = (1 - map(p, 0.1, 0.16)).toFixed(3);
    // 2 → 3: a frase sobe e some; Gabriel recua um pouco
    var out = easeIO(map(p, 0.36, 0.46));
    title.style.opacity = (1 - out).toFixed(3);
    title.style.transform = "translateY(" + (-out * 40).toFixed(1) + "px)";
    var g = easeIO(map(p, 0.34, 0.6));
    fig.style.transform = "translateX(-50%) scale(" + (1 - g * 0.16).toFixed(4) + ")";
    pin.style.setProperty("--glow", (0.6 + g * 0.4).toFixed(3));
    // 3: os braços saem de trás dele, um de cada vez
    cards.forEach(function (c, i) {
      var k = ease(map(p, 0.44 + i * 0.085, 0.6 + i * 0.085));
      c.style.opacity = k.toFixed(3);
      c.style.transform = "translate(" + (c._ox * (1 - k)).toFixed(1) + "px," + (c._oy * (1 - k)).toFixed(1) + "px) scale(" + (0.35 + 0.65 * k).toFixed(3) + ")";
      c.style.pointerEvents = k > 0.9 ? "auto" : "none";
      if (lines[i]) lines[i].style.strokeDashoffset = (1 - map(p, 0.52 + i * 0.085, 0.66 + i * 0.085)).toFixed(3);
    });
    // 4: o convite
    var e4 = ease(map(p, 0.84, 0.95));
    end.style.opacity = e4.toFixed(3);
    end.style.transform = "translateY(" + ((1 - e4) * 24).toFixed(1) + "px)";
    end.style.pointerEvents = e4 > 0.5 ? "auto" : "none";
    brand.style.opacity = (1 - map(p, 0.8, 0.88)).toFixed(3);

    render();
  }
  size();
  requestAnimationFrame(frame);
})();
