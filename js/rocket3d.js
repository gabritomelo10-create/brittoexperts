/* Foguete da decolagem em 3D (three.js): lançador de dois estágios com coifa, interestágio,
   aletas de grade, pernas recolhidas e base com nove motores. Gira devagar no próprio eixo
   e o brilho dos motores acompanha o empuxo (--th na chama). */
(function () {
  var host = document.getElementById("rocket");
  if (!host || !window.THREE) return;
  var T = window.THREE, flame = document.getElementById("flame");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cv = document.createElement("canvas");
  cv.className = "rk3d";
  var renderer;
  try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { return; }
  host.insertBefore(cv, host.firstChild);
  host.classList.add("is-3d");
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  var scene = new T.Scene();
  var cam = new T.PerspectiveCamera(30, 1, 0.1, 200);
  cam.position.set(0, 6, 40); cam.lookAt(0, 6, 0);

  /* pintura do primeiro estágio: branco com painéis, faixa limão, marca vertical e fuligem embaixo */
  function paint(w, h, draw) { var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; }
  var tex1 = paint(512, 2048, function (g, w, h) {
    g.fillStyle = "#eceee8"; g.fillRect(0, 0, w, h);
    var gr = g.createLinearGradient(0, h * 0.55, 0, h); gr.addColorStop(0, "rgba(40,36,30,0)"); gr.addColorStop(0.7, "rgba(40,36,30,.35)"); gr.addColorStop(1, "rgba(25,22,18,.85)");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(0,0,0,.08)"; g.lineWidth = 2;
    for (var y = 120; y < h; y += 260) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (var x = 0; x < w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.fillStyle = "#c6d63c"; g.fillRect(0, 300, w, 26);
    g.save(); g.translate(w * 0.25, h * 0.62); g.rotate(-Math.PI / 2);
    g.fillStyle = "#11130F"; g.font = "700 170px Anton, Impact, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("BRITTO*", 0, 0); g.restore();
  });
  var tex2 = paint(512, 512, function (g, w, h) {
    g.fillStyle = "#eceee8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(0,0,0,.07)"; g.lineWidth = 2;
    for (var x = 0; x < w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.fillStyle = "#11130F"; g.font = "600 46px Sora, Arial, sans-serif"; g.textAlign = "center"; g.fillText("GROUP", w * 0.25, h * 0.55);
  });

  var white1 = new T.MeshStandardMaterial({ map: tex1, roughness: 0.42, metalness: 0.12 });
  var white2 = new T.MeshStandardMaterial({ map: tex2, roughness: 0.4, metalness: 0.12 });
  var whiteP = new T.MeshStandardMaterial({ color: 0xf1f2ec, roughness: 0.35, metalness: 0.1 });
  var black = new T.MeshStandardMaterial({ color: 0x16181a, roughness: 0.55, metalness: 0.35 });
  var steel = new T.MeshStandardMaterial({ color: 0x3a3c3e, roughness: 0.35, metalness: 0.85 });
  var glowM = new T.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0 });

  var R = 0.52, rk = new T.Group();
  function cyl(r1, r2, h, y, m, seg) { var me = new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg || 48, 1, true), m); me.position.y = y + h / 2; rk.add(me); return me; }
  cyl(R, R, 7.4, 0, white1).rotation.y = Math.PI;            // primeiro estágio
  cyl(R, R, 0.9, 7.4, black);                                // interestágio
  cyl(R, R, 1.9, 8.3, white2).rotation.y = Math.PI;          // segundo estágio
  // coifa ogival (perfil girado)
  var pts = [], FH = 3.3, FR = 0.6;
  for (var i = 0; i <= 24; i++) { var t = i / 24, y = t * FH, r = FR * Math.sqrt(Math.max(0, 1 - Math.pow(t, 1.6))) * (t < 0.12 ? 1 : 1); pts.push(new T.Vector2(Math.max(0.0001, i === 0 ? R : r), y)); }
  pts.unshift(new T.Vector2(R, -0.05));
  var fair = new T.Mesh(new T.LatheGeometry(pts, 48), whiteP); fair.position.y = 10.2; rk.add(fair);
  cyl(FR, FR, 0.05, 10.18, black);
  // aletas de grade no topo do primeiro estágio
  for (var k = 0; k < 4; k++) {
    var fin = new T.Group(), finFrame = new T.Mesh(new T.BoxGeometry(0.42, 0.34, 0.04), black);
    fin.add(finFrame);
    for (var gx = -1; gx <= 1; gx++) { var bar = new T.Mesh(new T.BoxGeometry(0.02, 0.3, 0.06), steel); bar.position.x = gx * 0.12; fin.add(bar); }
    var a = k * Math.PI / 2 + Math.PI / 4; fin.position.set(Math.cos(a) * (R + 0.21), 7.15, Math.sin(a) * (R + 0.21)); fin.rotation.y = -a + Math.PI / 2;
    rk.add(fin);
    // pernas recolhidas
    var leg = new T.Mesh(new T.BoxGeometry(0.16, 2.3, 0.05), black);
    leg.position.set(Math.cos(a) * (R + 0.02), 1.35, Math.sin(a) * (R + 0.02)); leg.rotation.y = -a + Math.PI / 2; rk.add(leg);
  }
  // base e nove motores
  var base = new T.Mesh(new T.CylinderGeometry(R, R * 0.96, 0.25, 48), black); base.position.y = -0.12; rk.add(base);
  var bell = [new T.Vector2(0.04, 0), new T.Vector2(0.07, -0.08), new T.Vector2(0.11, -0.22), new T.Vector2(0.15, -0.4)];
  var bellG = new T.LatheGeometry(bell, 24), glows = [];
  [[0, 0]].concat(Array.apply(null, Array(8)).map(function (_, j) { var b = j * Math.PI / 4; return [Math.cos(b) * 0.33, Math.sin(b) * 0.33]; })).forEach(function (p) {
    var m = new T.Mesh(bellG, steel); m.position.set(p[0], -0.24, p[1]); rk.add(m);
    var gl = new T.Mesh(new T.CircleGeometry(0.13, 20), glowM); gl.rotation.x = Math.PI / 2; gl.position.set(p[0], -0.63, p[1]); rk.add(gl); glows.push(gl);
  });
  var BASE_Y = -2.2; rk.position.y = BASE_Y;
  scene.add(rk);

  scene.add(new T.HemisphereLight(0xdfe6ff, 0x1b1a16, 0.55));
  var key = new T.DirectionalLight(0xfff3e0, 1.6); key.position.set(-6, 10, 8); scene.add(key);
  var rim = new T.DirectionalLight(0xbcd6ff, 0.9); rim.position.set(7, 4, -6); scene.add(rim);
  var engine = new T.PointLight(0xff9a40, 0, 9); engine.position.set(0, -0.6, 1.4); scene.add(engine);

  function size() {
    var w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  size(); window.addEventListener("resize", size);
  var sec = document.getElementById("decolagem"), visible = false;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(sec);
  var t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    var t = (now - t0) / 1000, th = parseFloat(getComputedStyle(flame).getPropertyValue("--th")) || 0;
    var L = window.__lift || 0, e = Math.pow(L, 1.7), sk = window.__shk || [0, 0];
    rk.rotation.y = reduce ? 0.6 : 0.6 + t * 0.25 + e * 2.5;
    /* transição: entra por baixo, à esquerda, cruza a tela na diagonal e passa rente à câmera */
    /* trajetória pensada na tela: da quina de baixo à esquerda até a de cima à direita,
       chegando bem perto da câmera no meio do caminho */
    var zc = 31 * Math.sin(Math.PI / 2 * Math.min(1, L / 0.55)), dist = 40 - zc, hh = dist * Math.tan(15 * Math.PI / 180), hw = hh * cam.aspect;
    var sxN = -1.1 + 2.3 * L, syN = -1.25 + 2.3 * L;
    rk.position.set(sxN * hw + sk[0] * 0.01, 6 + syN * hh + sk[1] * 0.01, zc);
    rk.rotation.x = 0.25 * Math.min(1, L / 0.55);
    rk.rotation.z = -0.82 + (reduce ? 0 : Math.sin(t * 0.7) * 0.012);
    rk.updateMatrixWorld();
    var w = host.clientWidth, h = host.clientHeight;
    var b0 = new T.Vector3(0, -0.62, 0).applyMatrix4(rk.matrixWorld), b1 = new T.Vector3(0.5, -0.62, 0).applyMatrix4(rk.matrixWorld);
    var behind = b0.z > cam.position.z - 0.5;
    b0.project(cam); b1.project(cam);
    var fx = (b0.x + 1) / 2 * w, fy = (1 - b0.y) / 2 * h, fw = Math.min(w * 1.2, Math.abs(b1.x - b0.x) * w + Math.abs(b1.y - b0.y) * h);
    window.__nozzle = [fx, fy];
    var b2 = new T.Vector3(0, -3, 0).applyMatrix4(rk.matrixWorld).project(cam);
    var ddx = (b2.x + 1) / 2 * w - fx, ddy = (1 - b2.y) / 2 * h - fy;
    host.style.setProperty("--fa", (Math.atan2(-ddx, ddy) * 180 / Math.PI).toFixed(1) + "deg");
    host.style.setProperty("--fx", fx.toFixed(1) + "px"); host.style.setProperty("--fy", fy.toFixed(1) + "px");
    host.style.setProperty("--fw", (behind ? 0 : Math.min(fw * 0.85, Math.min(w, h) * 0.32)).toFixed(1) + "px");
    glowM.opacity = Math.min(1, th * 1.2);
    engine.intensity = th * 6 * (reduce ? 1 : 0.85 + Math.random() * 0.3);
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
})();
