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
  var W = 0, H = 0, r = 0, dpr = 1;
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    r = Math.min(W * (W < 700 ? 0.3 : 0.25), H * 0.36);
  }
  size(); window.addEventListener("resize", size);

  /* experts em órbita: dois anéis girando em sentidos opostos, ligados a um ponto do Brasil */
  var pinsEl = document.getElementById("gpins"), spk = (window.BRITTO && window.BRITTO.palestrantes) || [];
  var br = []; for (var q = 0; q < D.length; q += 3) if (D[q + 2] === 1) br.push([D[q], D[q + 1]]);
  function escH(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var pins = !pinsEl ? [] : spk.map(function (p, i) {
    var el = document.createElement("button");
    el.type = "button"; el.className = "gpin" + (p.foto ? "" : " no-photo");
    var ini = p.nome.replace(/^(Dr|Dra)\.\s+/, "").split(" ").slice(0, 2).map(function (w) { return w[0]; }).join("");
    el.innerHTML = '<span class="gpin-av">' + (p.foto ? '<img src="img/palestrantes/' + escH(p.foto) + '" alt="" loading="lazy" decoding="async">' : "<b>" + escH(ini) + "</b>") + '</span><span class="gpin-t"><b>' + escH(p.nome) + "</b><small>" + escH(p.papel.split(" · ")[0]) + "</small></span>";
    el.setAttribute("aria-label", p.nome + ", " + p.papel);
    pinsEl.appendChild(el);
    var ring = i % 2, idx = Math.floor(i / 2), cnt = Math.ceil((spk.length - ring) / 2);
    return { el: el, ring: ring, a: (idx / cnt) * Math.PI * 2 + ring * 0.4, anchor: br[(i * 37) % br.length], x: 0, y: 0, front: false };
  });
  var orbit = 0, hoverPins = false;
  if (pinsEl) {
    pinsEl.addEventListener("pointerover", function (e) { if (e.target.closest(".gpin")) hoverPins = true; });
    pinsEl.addEventListener("pointerout", function (e) { if (!pinsEl.contains(e.relatedTarget) || !e.relatedTarget.closest(".gpin")) hoverPins = false; });
  }

  // rotação: lon0 (centro) e lat0 (inclinação)
  var rot = { lon: -40, lat: 12 }, goal = null, focus = 0, last = 0, drag = false, px = 0, py = 0;
  function project(lon, lat) {
    var l = (lon - rot.lon) * D2R, p = lat * D2R, p0 = rot.lat * D2R;
    var cosc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    return { x: W / 2 + r * Math.cos(p) * Math.sin(l), y: H / 2 - r * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)), z: cosc };
  }
  function go(i) {
    focus = (i + C.length) % C.length; last = performance.now();
    goal = { lon: C[focus].lon, lat: Math.max(-25, Math.min(35, C[focus].lat * 0.6)) };
    items.forEach(function (it, j) { it.classList.toggle("on", j === focus); });
  }
  items.forEach(function (it, j) {
    it.addEventListener("click", function () { go(j); });
    it.addEventListener("mouseenter", function () { go(j); });
  });
  cv.addEventListener("pointerdown", function (e) { drag = true; px = e.clientX; py = e.clientY; goal = null; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", function (e) {
    if (!drag) return;
    rot.lon -= (e.clientX - px) * 0.35; rot.lat = Math.max(-60, Math.min(60, rot.lat + (e.clientY - py) * 0.25));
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
      pts.push({ x: W / 2 + (pr.x - W / 2) * lift, y: H / 2 + (pr.y - H / 2) * lift, z: pr.z });
    }
    return pts;
  }

  var visible = false, t0 = performance.now();
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && goal === null && !drag) go(focus); }, { threshold: 0.2 }).observe(cv);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || !W) return;
    var t = (now - t0) / 1000;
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
    var halo = ctx.createRadialGradient(W / 2, H / 2, r * 0.96, W / 2, H / 2, r * 1.14);
    halo.addColorStop(0, "rgba(215,228,75,.18)"); halo.addColorStop(1, "rgba(215,228,75,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(W / 2, H / 2, r * 1.14, 0, 6.283); ctx.fill();
    var g = ctx.createRadialGradient(W / 2 - r * 0.3, H / 2 - r * 0.35, r * 0.1, W / 2, H / 2, r);
    g.addColorStop(0, "#26392B"); g.addColorStop(1, "#0e110d");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "rgba(215,228,75,.25)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, 6.283); ctx.stroke();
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
    // arcos de Manaus
    var grow = Math.min(1, (t % 6) / 2.2);
    ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H / 2, r * 1.1, 0, 6.283); ctx.clip();
    C.slice(1).forEach(function (c, j) {
      var pts = arc(C[0], c, reduce ? 1 : Math.min(1, grow + j * 0.0));
      ctx.lineWidth = 1.6; ctx.strokeStyle = c.k === C[focus].k ? "rgba(228,238,122,.95)" : "rgba(215,228,75,.4)";
      ctx.beginPath();
      var started = false;
      pts.forEach(function (q) { if (q.z > 0.02) { if (!started) { ctx.moveTo(q.x, q.y); started = true; } else ctx.lineTo(q.x, q.y); } else started = false; });
      ctx.stroke();
    });
    ctx.restore();
    // experts em órbita
    if (!reduce && !hoverPins) orbit += 0.0016;
    var mob = W < 700;
    pins.forEach(function (pn) {
      var a = pn.a + (pn.ring ? -orbit * 1.3 : orbit);
      var RX = pn.ring ? Math.min(W * 0.36, r * 1.75) : Math.min(W * (mob ? 0.44 : 0.46), r * 2.3);
      var RY = pn.ring ? r * (mob ? 1.3 : 1.18) : r * (mob ? 0.95 : 0.7);
      var tilt = pn.ring ? 0.35 : -0.12;
      var cx = Math.cos(a) * RX, cy = Math.sin(a) * RY;
      pn.x = W / 2 + cx * Math.cos(tilt) - cy * Math.sin(tilt) * 0.4;
      pn.y = H / 2 + cy + cx * Math.sin(tilt) * 0.25;
      var depth = Math.sin(a), front = depth > -0.15;
      pn.front = front;
      var sc = 0.72 + 0.28 * (depth + 1) / 2;
      pn.el.style.transform = "translate(" + pn.x.toFixed(1) + "px," + pn.y.toFixed(1) + "px) translate(-50%,-50%) scale(" + sc.toFixed(3) + ")";
      pn.el.style.zIndex = front ? 3 : 0;
      pn.el.style.opacity = (front ? 1 : 0.5).toFixed(2);
      if (front && pn.anchor) {
        var ap = project(pn.anchor[0], pn.anchor[1]);
        if (ap.z > 0.05) {
          ctx.strokeStyle = "rgba(215,228,75," + (0.12 + 0.2 * depth).toFixed(3) + ")"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(pn.x, pn.y); ctx.lineTo(ap.x, ap.y); ctx.stroke();
          ctx.fillStyle = "rgba(228,238,122,.9)"; ctx.fillRect(ap.x - 1.5, ap.y - 1.5, 3, 3);
        }
      }
    });
    // marcadores e nomes
    ctx.font = "600 " + Math.max(11, r / 16) + "px Manrope, sans-serif";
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
