/* Abertura: Gabriel em destaque. Por baixo, a versão em duotone; o mouse abre um fluido
   (metaballs com borda limão) que revela a foto real. Sem mouse, uma "gota" passeia sozinha. */
(function () {
  var fig = document.getElementById("hero-fig");
  var cv = document.getElementById("hero-fluid");
  if (!fig || !cv) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ctx = cv.getContext("2d");
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) { var hint = fig.querySelector(".hero-hint"); if (hint) hint.lastChild.textContent = "Arraste o dedo no meu rosto"; }
  var imgDuo = new Image(), imgReal = new Image(), loaded = 0;
  imgDuo.src = "img/gabriel-duo.webp";
  imgReal.src = "img/gabriel-cutout.webp";
  [imgDuo, imgReal].forEach(function (im) { im.onload = function () { if (++loaded === 2) { fig.classList.add("ready"); size(); } }; });

  var W = 0, H = 0, dpr = 1, box = { x: 0, y: 0, w: 0, h: 0 };
  // campo do fluido em baixa resolução
  var S = 5, fw = 0, fh = 0, field = null, mask = document.createElement("canvas"), mctx = mask.getContext("2d"), mdata = null;
  var layer = document.createElement("canvas"), lctx = layer.getContext("2d");
  var blobs = [];

  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = fig.clientWidth; H = fig.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    layer.width = cv.width; layer.height = cv.height;
    var ar = 725 / 1400, bh = H, bw = bh * ar;
    if (bw > W) { bw = W; bh = bw / ar; }
    box = { x: (W - bw) / 2, y: H - bh, w: bw, h: bh };
    fw = Math.ceil(W / S); fh = Math.ceil(H / S);
    field = new Float32Array(fw * fh);
    mask.width = fw; mask.height = fh;
    mdata = mctx.createImageData(fw, fh);
  }
  window.addEventListener("resize", size);

  /* pointer: cada movimento deposita gotas proporcionais à velocidade */
  var px = null, py = null, last = 0, idle = true;
  function drop(x, y, r) { blobs.push({ x: x, y: y, r: r, life: 1 }); if (blobs.length > 90) blobs.shift(); }
  fig.addEventListener("pointermove", function (e) {
    var r = fig.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    var v = px === null ? 0 : Math.hypot(x - px, y - py);
    var n = Math.max(1, Math.floor(v / 14));
    for (var i = 1; i <= n; i++) {
      var t = i / n;
      drop(px === null ? x : px + (x - px) * t, py === null ? y : py + (y - py) * t, Math.min(W, H) * (0.07 + Math.min(0.06, v / 900)));
    }
    px = x; py = y; last = performance.now(); idle = false;
    fig.classList.add("touched");
  });
  fig.addEventListener("pointerleave", function () { px = py = null; });

  var visible = true;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(fig);

  var t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || loaded < 2 || !field) return;
    var t = (now - t0) / 1000;
    // gota automática passeando pelo rosto quando ninguém mexe
    if (now - last > 2600) idle = true;
    if (idle && !reduce) {
      var cx = box.x + box.w * (0.5 + 0.22 * Math.sin(t * 0.9)), cy = box.y + box.h * (0.2 + 0.1 * Math.sin(t * 1.4 + 1));
      drop(cx, cy, Math.min(W, H) * 0.075);
    }
    // campo: soma de metaballs
    field.fill(0);
    for (var b = blobs.length - 1; b >= 0; b--) {
      var o = blobs[b];
      o.life -= reduce ? 0.01 : 0.012;
      if (o.life <= 0) { blobs.splice(b, 1); continue; }
      var r = o.r * (0.55 + 0.45 * o.life) / S, r2 = r * r * 1.0, gx = o.x / S, gy = o.y / S;
      var x0 = Math.max(0, Math.floor(gx - r * 2)), x1 = Math.min(fw - 1, Math.ceil(gx + r * 2));
      var y0 = Math.max(0, Math.floor(gy - r * 2)), y1 = Math.min(fh - 1, Math.ceil(gy + r * 2));
      var k = o.life;
      for (var yy = y0; yy <= y1; yy++) {
        var dy = yy - gy, row = yy * fw;
        for (var xx = x0; xx <= x1; xx++) {
          var dx = xx - gx, d2 = dx * dx + dy * dy;
          field[row + xx] += k * r2 / (d2 + 1);
        }
      }
    }
    // limiar com borda suave + faixa limão na borda (aspecto líquido)
    var D = mdata.data, wob = reduce ? 0 : t * 2;
    for (var i = 0, p = 0; i < field.length; i++, p += 4) {
      var f = field[i] + (reduce ? 0 : 0.06 * Math.sin((i % fw) * 0.35 + wob) * Math.cos(((i / fw) | 0) * 0.3 - wob));
      var a = f < 0.85 ? 0 : f > 1.15 ? 1 : (f - 0.85) / 0.3;
      var edge = f > 0.7 && f < 1.25 ? 1 - Math.abs(f - 0.97) / 0.28 : 0;
      D[p] = 215; D[p + 1] = 228; D[p + 2] = 75;
      D[p + 3] = Math.round(a * 255);
      field[i] = edge; // reaproveita para a borda
    }
    mctx.putImageData(mdata, 0, 0);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(imgDuo, box.x, box.y, box.w, box.h);
    // camada colorida recortada pelo fluido
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lctx.globalCompositeOperation = "source-over";
    lctx.clearRect(0, 0, W, H);
    lctx.imageSmoothingEnabled = true;
    lctx.drawImage(mask, 0, 0, fw * S, fh * S);
    lctx.globalCompositeOperation = "source-in";
    lctx.drawImage(imgReal, box.x, box.y, box.w, box.h);
    ctx.drawImage(layer, 0, 0, W, H);
    // brilho na borda do fluido, só dentro da silhueta
    for (var j = 0, q = 0; j < field.length; j++, q += 4) D[q + 3] = Math.round(field[j] * 200);
    mctx.putImageData(mdata, 0, 0);
    lctx.globalCompositeOperation = "source-over";
    lctx.clearRect(0, 0, W, H);
    lctx.drawImage(mask, 0, 0, fw * S, fh * S);
    lctx.globalCompositeOperation = "destination-in";
    lctx.drawImage(imgReal, box.x, box.y, box.w, box.h);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.55;
    ctx.drawImage(layer, 0, 0, W, H);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }
  requestAnimationFrame(frame);
})();
