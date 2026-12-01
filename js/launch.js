/* Decolagem com o scroll.
   0 → .18  contagem T-3, T-2, T-1 e fumaça crescendo na base
   .18 → .55 ignição: o foguete sobe acelerando, a tela treme e as estrelas viram riscos
   .45 → 1  no rastro, os experts sobem e se espalham em órbita */
(function () {
  var sec = document.getElementById("decolagem");
  if (!sec) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pin = document.getElementById("launch-pin");
  var cv = document.getElementById("launch-fx"), ctx = cv.getContext("2d");
  var rocket = document.getElementById("rocket"), flame = document.getElementById("flame");
  var kEl = document.getElementById("launch-k"), nEl = document.getElementById("launch-n");
  var head = document.getElementById("launch-head"), crewEl = document.getElementById("crew"), pad = sec.querySelector(".launch-pad");
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function map(v, a, b) { return clamp((v - a) / (b - a), 0, 1); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* tripulação */
  var spk = (window.BRITTO && window.BRITTO.palestrantes) || [];
  var crew = !crewEl ? [] : spk.map(function (p, i) {
    var el = document.createElement("div");
    el.className = "astro" + (p.foto ? "" : " no-photo");
    var ini = p.nome.split(" ").slice(0, 2).map(function (w) { return w[0]; }).join("");
    el.innerHTML = '<span class="astro-av">' + (p.foto ? '<img src="img/palestrantes/' + esc(p.foto) + '" alt="" loading="lazy" decoding="async">' : "<b>" + esc(ini) + "</b>") +
      '</span><span class="astro-t"><b>' + esc(p.nome) + "</b><small>" + esc(p.papel.split(" · ")[0]) + "</small></span>";
    crewEl.appendChild(el);
    return { el: el, i: i, r: Math.random() };
  });

  /* estrelas e fumaça */
  var W = 0, H = 0, dpr = 1, stars = [], smoke = [];
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = pin.clientWidth; H = pin.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = [];
    for (var i = 0; i < Math.round(W * H / 5000); i++) stars.push({ x: Math.random() * W, y: Math.random() * H, z: 0.2 + Math.random() * 0.8 });
    layoutCrew();
  }
  /* posições finais da tripulação: constelação em grade com leve desordem */
  function layoutCrew() {
    var n = crew.length, mob = W <= 700, cols = mob ? 4 : Math.min(8, Math.ceil(n / 3)), rows = Math.ceil(n / cols);
    var top = H * (mob ? 0.38 : 0.43), bottom = H * (mob ? 0.97 : 0.99), cw = W / (cols + (mob ? 0.2 : 1));
    crew.forEach(function (c, k) {
      var row = Math.floor(k / cols), inRow = Math.min(cols, n - row * cols), col = k % cols;
      var x = W / 2 + (col - (inRow - 1) / 2) * cw + (mob ? 0 : (c.r - 0.5) * 24);
      var y = top + (rows === 1 ? 0.5 : row / (rows - 1)) * (bottom - top - (mob ? 90 : 120)) + (row % 2 ? 0 : (c.r - 0.5) * 30);
      c.fx = x; c.fy = y;
    });
  }
  window.addEventListener("resize", size);

  var prog = 0, last = performance.now(), visible = false, prevRy = 0;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(sec);

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var r = sec.getBoundingClientRect(), target = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
    prog += (target - prog) * (reduce ? 1 : 0.15);
    var p = reduce ? 1 : prog, t = now / 1000;

    // contagem
    // sem contagem nem base: o foguete é a transição entre as seções
    if (kEl) kEl.style.display = "none";

    // subida: aceleração
    var pext = -r.top / Math.max(1, r.height - innerHeight), lift = reduce ? 0.5 : map(pext, -0.55, 0.62), ry = Math.pow(lift, 2.2) * (H + rocket.offsetHeight + 260);
    var is3d = rocket.classList.contains("is-3d"), e = Math.pow(lift, 1.7);
    window.__lift = reduce ? 0 : lift;
    var vel = Math.max(0, ry - prevRy); prevRy = ry;
    var thrust = 1.1;
    var pass = map(lift, 0.4, 0.5) * (1 - map(lift, 0.5, 0.62)) * 0.5;
    var shake = pass * 9 * (reduce ? 0 : 1);
    var sx = Math.sin(t * 61) * shake, sy = Math.cos(t * 47) * shake;
    if (is3d) { rocket.style.transform = ""; window.__shk = [sx, sy]; }
    else rocket.style.transform = "translate(-50%,0) translate(" + sx.toFixed(1) + "px," + (-ry * 0.6 + sy).toFixed(1) + "px) scale(" + (1 + e * 5).toFixed(3) + ")";
    flame.style.setProperty("--th", thrust.toFixed(3));
    pad.style.display = "none";
    pin.style.setProperty("--flash", (pass * 0.9).toFixed(3));
    var op = map(p, 0.22, 0.55); window.__orbitP = reduce ? 1 : op; pin.style.setProperty("--op", op.toFixed(3));
    pin.style.setProperty("--shake", shake.toFixed(2) + "px");
    pin.style.transform = shake ? "translate(" + (sx * 0.4).toFixed(1) + "px," + (sy * 0.4).toFixed(1) + "px)" : "";

    // céu: estrelas viram riscos com a velocidade
    ctx.clearRect(0, 0, W, H);
    var speed = (is3d ? lift * 26 * (1 - map(p, 0.55, 0.72)) : (vel / Math.max(dt, 0.001)) * 0.02) + 6 * map(p, 0.1, 0.35) * (1 - map(p, 0.55, 0.72));
    ctx.lineCap = "round";
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      s.y += (0.15 + speed) * s.z * (reduce ? 0 : 1);
      if (s.y > H + 20) { s.y = -20; s.x = Math.random() * W; }
      var len = Math.min(120, speed * s.z * 2.2);
      ctx.globalAlpha = 0.35 + s.z * 0.6;
      ctx.strokeStyle = i % 5 ? "#F4F6F0" : "#D7E44B";
      ctx.lineWidth = s.z * 1.6;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x, s.y - len - 0.5); ctx.stroke();
    }
    // fumaça: na base durante a ignição e no rastro enquanto sobe
    var nx, ny;
    if (is3d && window.__nozzle) { nx = window.__nozzle[0]; ny = window.__nozzle[1]; }
    else { var rr = rocket.getBoundingClientRect(), pr = pin.getBoundingClientRect(); nx = rr.left + rr.width / 2 - pr.left; ny = rr.bottom - pr.top; }
    if (!reduce && lift > 0 && lift < 1 && nx > -200 && nx < W + 200 && ny > -200 && ny < H + 200) {
      var k = Math.round(2 + thrust * 4);
      for (var j = 0; j < k; j++) {
        var ground = ny > H - 30;
        var ex = window.__exh || [0, 1], off = 40 + Math.random() * 60; smoke.push({ x: nx + ex[0] * off + (Math.random() - 0.5) * 20, y: ny + ex[1] * off + (Math.random() - 0.5) * 20, vx: ex[0] * (1.5 + Math.random() * 2) + (Math.random() - 0.5), vy: ex[1] * (1.5 + Math.random() * 2) + (Math.random() - 0.5), r: 12 + Math.random() * 18, a: 0.42 });
      }
    }
    if (smoke.length > 420) smoke.splice(0, smoke.length - 420);
    for (var q = smoke.length - 1; q >= 0; q--) {
      var o = smoke[q];
      o.x += o.vx; o.y += o.vy; o.vx *= 0.985; o.r += 0.9; o.a *= p > 0.5 ? 0.88 : 0.975;
      if (o.a < 0.02) { smoke.splice(q, 1); continue; }
      var g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      g.addColorStop(0, "rgba(230,234,222," + o.a.toFixed(3) + ")"); g.addColorStop(1, "rgba(230,234,222,0)");
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // tripulação sobe do rastro e se espalha
    var hp = ease(map(p, 0.5, 0.62));
    if (head) { head.style.opacity = hp.toFixed(3); head.style.transform = "translate(-50%," + ((1 - hp) * 30).toFixed(1) + "px)"; }
    crew.forEach(function (c, i2) {
      var a = ease(map(p, 0.46 + i2 * 0.011, 0.64 + i2 * 0.011));
      var bx = W / 2, by = H + 80;
      var x = bx + (c.fx - bx) * a, y = by + (c.fy - by) * a - Math.sin(a * Math.PI) * 60;
      var fl = reduce ? 0 : Math.sin(t * 1.2 + i2) * 4 * a;
      c.el.style.transform = "translate(" + x.toFixed(1) + "px," + (y + fl).toFixed(1) + "px) translate(-50%,-50%) scale(" + (0.4 + 0.6 * a).toFixed(3) + ")";
      c.el.style.opacity = Math.min(1, a * 1.6).toFixed(3);
    });
  }
  size();
  requestAnimationFrame(frame);
})();
