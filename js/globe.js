/* Globo BRITTO*: pontos de terra em projeção ortográfica, os 4 países acesos,
   arcos saindo de Manaus e um passeio automático que centraliza cada país.
   Arrastar gira o globo; a lista ao lado também leva até o país. */
(function () {
  var cv = document.getElementById("globo-cv");
  if (!cv || !window.GLOBE_DOTS) return;
  var ctx = cv.getContext("2d"), D = window.GLOBE_DOTS;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var R2D = 180 / Math.PI, D2R = Math.PI / 180;
  var C = [
    { n: "Brasil", lon: -60.0, lat: -3.1, k: 1 },
    { n: "Japão", lon: 139.7, lat: 35.7, k: 2 },
    { n: "Estados Unidos", lon: -80.2, lat: 25.8, k: 3 },
    { n: "Portugal", lon: -9.1, lat: 38.7, k: 4 }
  ];
  var items = Array.prototype.slice.call(document.querySelectorAll("#globo-list [data-c]"));
  var W = 0, H = 0, r = 0, dpr = 1, GX = 0, GY = 0, GY0 = 0, OP = 1, SRx = 0, SRy = 0, mob = false;
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mob = W < 700;
    /* esfera inteira no centro; os experts giram numa casca 3D em volta dela */
    r = mob ? Math.min(W * 0.3, H * 0.17) : Math.min(W * 0.17, H * 0.25);
    GX = W / 2; GY0 = mob ? H * 0.55 : H * 0.58; GY = GY0;
    SRx = mob ? W * 0.42 : Math.min(W * 0.42, r * 3.1);
    SRy = mob ? H * 0.27 : Math.min(H * 0.3, r * 1.45);
  }
  size(); window.addEventListener("resize", size);

  /* experts flutuando em volta do globo, com rosto e nome sempre visíveis */
  var pinsEl = document.getElementById("gpins"), spk = (window.BRITTO && window.BRITTO.palestrantes) || [];
  function escH(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var pins = !pinsEl ? [] : spk.map(function (p, i) {
    var el = document.createElement("div");
    el.className = "gpin" + (p.foto ? "" : " no-photo");
    var ini = p.nome.replace(/^(Dr|Dra|Chef)\.?\s+/, "").split(" ").filter(function (w) { return w && !/^(d[aeo]s?|e)$/i.test(w); }).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("");
    el.innerHTML = '<span class="gpin-av">' + (p.foto ? '<img src="img/palestrantes/' + escH(p.foto) + '" alt="" loading="lazy" decoding="async">' : "<b>" + escH(ini) + "</b>") + '</span><span class="gpin-t"><b>' + escH(p.nome) + "</b><small>" + escH(p.papel.split(" · ")[0]) + "</small></span>";
    pinsEl.appendChild(el);
    if (p.top) el.classList.add("top");
    return { el: el, i: i, top: !!p.top, x: 0, y: 0, ph: Math.random() * 6.28, jx: (Math.random() - 0.5), jy: (Math.random() - 0.5) };
  });
  /* cada expert ganha um ponto fixo numa esfera (espiral de Fibonacci), que gira inteira */
  var GA = Math.PI * (3 - Math.sqrt(5)), NP = pins.length;
  /* os destaques ficam na faixa do "equador": passam sempre pelo centro da frente */
  var pts = [];
  for (var q = 0; q < NP; q++) {
    var y = 1 - (q + 0.5) / NP * 2, rr = Math.sqrt(1 - y * y), th = q * GA;
    pts.push({ x: Math.cos(th) * rr, y: y, z: Math.sin(th) * rr });
  }
  pts.sort(function (a, b) { return Math.abs(a.y) - Math.abs(b.y); });
  var order = pins.filter(function (p) { return p.top; }).concat(pins.filter(function (p) { return !p.top; }));
  order.forEach(function (pn, k) {
    var pt = pts[k];
    pn.ux = pt.x; pn.uy = pt.y * (pn.top ? 1.15 : 0.92); pn.uz = pt.z; pn.front = false;
  });
  var spin = 0;

  // rotação: lon0 (centro) e lat0 (inclinação)
  var rot = { lon: -40, lat: 10 }, goal = null, focus = 0, last = 0, drag = false, px = 0, py = 0;
  function project(lon, lat) {
    var l = (lon - rot.lon) * D2R, p = lat * D2R, p0 = rot.lat * D2R;
    var cosc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    return { x: GX + r * Math.cos(p) * Math.sin(l), y: GY - r * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)), z: cosc };
  }
  function go(i) {
    focus = (i + C.length) % C.length; last = performance.now();
    goal = { lon: C[focus].lon, lat: Math.max(-30, Math.min(40, C[focus].lat * 0.8)) };
    items.forEach(function (it, j) { it.classList.toggle("on", j === focus); });
  }
  items.forEach(function (it, j) {
    it.addEventListener("click", function () { go(j); });
    it.addEventListener("mouseenter", function () { go(j); });
  });
  cv.addEventListener("pointerdown", function (e) { drag = true; px = e.clientX; py = e.clientY; goal = null; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", function (e) {
    if (!drag) return;
    rot.lon -= (e.clientX - px) * 0.35; spin += (e.clientX - px) * 0.006; rot.lat = Math.max(-60, Math.min(60, rot.lat + (e.clientY - py) * 0.25));
    px = e.clientX; py = e.clientY; last = performance.now();
  });
  cv.addEventListener("pointerup", function () { drag = false; });

  // arco de grande círculo de Manaus até o país
  function arc(a, b, t) {
    var p1 = [a.lon * D2R, a.lat * D2R], p2 = [b.lon * D2R, b.lat * D2R];
    var v1 = [Math.cos(p1[1]) * Math.cos(p1[0]), Math.cos(p1[1]) * Math.sin(p1[0]), Math.sin(p1[1])];
    var v2 = [Math.cos(p2[1]) * Math.cos(p2[0]), Math.cos(p2[1]) * Math.sin(p2[0]), Math.sin(p2[1])];
    var om = Math.acos(Math.max(-1, Math.min(1, v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]))), so = Math.sin(om) || 1;
    var pts = [], n = 48;
    for (var i = 0; i <= n * t; i++) {
      var f = i / n, A = Math.sin((1 - f) * om) / so, B = Math.sin(f * om) / so;
      var x = A * v1[0] + B * v2[0], y = A * v1[1] + B * v2[1], z = A * v1[2] + B * v2[2];
      var lift = 1 + Math.sin(f * Math.PI) * om * 0.18;
      var pr = project(Math.atan2(y, x) * R2D, Math.atan2(z, Math.sqrt(x * x + y * y)) * R2D);
      pts.push({ x: GX + (pr.x - GX) * lift, y: GY + (pr.y - GY) * lift, z: pr.z });
    }
    return pts;
  }

  var visible = false, t0 = performance.now();
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && goal === null && !drag) go(focus); }, { threshold: 0.2 }).observe(cv);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || !W) return;
    var t = (now - t0) / 1000;
    OP = typeof window.__orbitP === "number" ? window.__orbitP : 1;
    var rise = 1 - Math.pow(1 - Math.min(1, OP * 1.4), 3);
    GY = GY0 + (1 - rise) * H * 0.6;
    if (!reduce) spin += 0.0032;
    if (goal) {
      var dl = ((goal.lon - rot.lon + 540) % 360) - 180;
      rot.lon += dl * 0.06; rot.lat += (goal.lat - rot.lat) * 0.06;
      if (Math.abs(dl) < 0.3 && !reduce && now - last > 3200) go(focus + 1);
    } else if (!drag && !reduce) {
      rot.lon += 0.08;
      if (now - last > 2600) go(focus);
    }
    ctx.clearRect(0, 0, W, H);
    // atmosfera e esfera
    var halo = ctx.createRadialGradient(GX, GY, r * 0.96, GX, GY, r * 1.14);
    halo.addColorStop(0, "rgba(215,228,75,.18)"); halo.addColorStop(1, "rgba(215,228,75,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(GX, GY, r * 1.14, 0, 6.283); ctx.fill();
    var g = ctx.createRadialGradient(GX - r * 0.3, GY - r * 0.35, r * 0.1, GX, GY, r);
    g.addColorStop(0, "#26392B"); g.addColorStop(1, "#0e110d");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(GX, GY, r, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "rgba(215,228,75,.25)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(GX, GY, r, 0, 6.283); ctx.stroke();
    // pontos
    var ds = Math.max(1.1, r / 170);
    for (var i = 0; i < D.length; i += 3) {
      var p = project(D[i], D[i + 1]);
      if (p.z <= 0) continue;
      var k = D[i + 2], on = k && k === C[focus].k;
      ctx.fillStyle = k ? (on ? "rgba(228,238,122," + (0.55 + 0.45 * p.z) + ")" : "rgba(142,184,90," + (0.4 + 0.5 * p.z) + ")") : "rgba(244,246,240," + (0.12 + 0.38 * p.z) + ")";
      var s = ds * (k ? 1.35 : 1) * (0.6 + 0.4 * p.z);
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    // volume: luz no alto à esquerda, sombra na borda oposta e brilho na borda
    var sh = ctx.createRadialGradient(GX - r * 0.38, GY - r * 0.42, r * 0.05, GX, GY, r * 1.02);
    sh.addColorStop(0, "rgba(255,255,240,.16)"); sh.addColorStop(0.35, "rgba(255,255,240,0)");
    sh.addColorStop(0.72, "rgba(0,0,0,.18)"); sh.addColorStop(1, "rgba(0,0,0,.62)");
    ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(GX, GY, r, 0, 6.283); ctx.fill();
    var rim = ctx.createLinearGradient(GX - r, GY - r, GX + r, GY + r);
    rim.addColorStop(0, "rgba(228,238,122,.55)"); rim.addColorStop(0.5, "rgba(215,228,75,.12)"); rim.addColorStop(1, "rgba(215,228,75,.03)");
    ctx.strokeStyle = rim; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(GX, GY, r, 0, 6.283); ctx.stroke();
    // arcos de Manaus
    var grow = Math.min(1, (t % 6) / 2.2);
    ctx.save(); ctx.beginPath(); ctx.arc(GX, GY, r * 1.1, 0, 6.283); ctx.clip();
    C.slice(1).forEach(function (c, j) {
      var pts = arc(C[0], c, reduce ? 1 : Math.min(1, grow + j * 0.0));
      ctx.lineWidth = 1.6; ctx.strokeStyle = c.k === C[focus].k ? "rgba(228,238,122,.95)" : "rgba(215,228,75,.4)";
      ctx.beginPath();
      var started = false;
      pts.forEach(function (q) { if (q.z > 0.02) { if (!started) { ctx.moveTo(q.x, q.y); started = true; } else ctx.lineTo(q.x, q.y); } else started = false; });
      ctx.stroke();
    });
    ctx.restore();
    // experts em órbita 3D: na frente crescem e mostram o nome; atrás encolhem e somem atrás do globo
    var cy = Math.cos(spin), sy = Math.sin(spin), tl = -0.28, ct = Math.cos(tl), st = Math.sin(tl);
    var stag = Math.min(0.012, 0.36 / Math.max(1, NP)), base = mob ? 0.95 : 1;
    pins.forEach(function (pn, k) {
      var a = Math.max(0, Math.min(1, (OP - 0.35 - k * stag) * 4));
      var x1 = pn.ux * cy + pn.uz * sy, z1 = -pn.ux * sy + pn.uz * cy;
      var y1 = pn.uy * ct - z1 * st, z2 = pn.uy * st + z1 * ct;
      var dn = (z2 + 1) / 2, per = 1 / (1 - z2 * 0.22);
      var fy = reduce ? 0 : Math.sin(t * 0.9 + pn.ph) * 3;
      var X = GX + x1 * SRx * per, Y = GY + y1 * SRy * per + fy;
      var hid = z2 < 0 && Math.hypot(X - GX, Y - GY) < r * 1.04;
      var boost = pn.top ? (mob ? 1.1 : 1.2) : 1;
      var sc = base * boost * (0.38 + 0.8 * Math.pow(dn, 1.6)) * (0.75 + 0.25 * a);
      var op = a * ((pn.top ? 0.35 : 0.18) + (pn.top ? 0.65 : 0.82) * Math.pow(dn, 1.2)) * (hid ? 0.1 : 1);
      var front = dn > (pn.top ? 0.66 : 0.8) && !hid;
      if (front !== pn.front) { pn.front = front; pn.el.classList.toggle("front", front); }
      pn.el.style.transform = "translate(" + X.toFixed(1) + "px," + (Y + (1 - a) * 40).toFixed(1) + "px) translate(-50%,-50%) scale(" + sc.toFixed(3) + ")";
      pn.el.style.opacity = op.toFixed(3);
      pn.el.style.zIndex = hid ? 1 : 10 + Math.round(dn * 900) + (pn.top ? 60 : 0);
      pn.el.style.pointerEvents = op > 0.5 ? "auto" : "none";
    });
    // marcadores e nomes
    ctx.font = "600 " + Math.min(16, Math.max(11, r / 22)) + "px Manrope, sans-serif";
    C.forEach(function (c, j) {
      var p = project(c.lon, c.lat);
      if (p.z <= 0.05) return;
      var on = j === focus, pulse = reduce ? 0 : (Math.sin(t * 3 + j) + 1) / 2;
      ctx.fillStyle = "rgba(215,228,75," + (0.25 * (1 - pulse)) + ")";
      ctx.beginPath(); ctx.arc(p.x, p.y, 6 + pulse * 10, 0, 6.283); ctx.fill();
      ctx.fillStyle = on ? "#E4EE7A" : "#D7E44B"; ctx.beginPath(); ctx.arc(p.x, p.y, on ? 5 : 3.5, 0, 6.283); ctx.fill();
      ctx.globalAlpha = Math.min(1, p.z * 2.5);
      ctx.fillStyle = on ? "#F4F6F0" : "rgba(244,246,240,.75)";
      ctx.fillText(c.n, p.x + 10, p.y - 8);
      ctx.globalAlpha = 1;
    });
  }
  requestAnimationFrame(frame);
})();
