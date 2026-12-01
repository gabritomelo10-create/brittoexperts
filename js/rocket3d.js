/* Foguete da transição em 3D (three.js): lançador de dois estágios com coifa, interestágio,
   aletas de grade, pernas recolhidas e nove motores. Ao rolar, cruza a tela de lado,
   da quina de baixo à esquerda até a de cima à direita, com a marca BRITTO* virada
   para a câmera e uma pluma de exaustão de verdade saindo dos motores. */
(function () {
  var host = document.getElementById("rocket");
  if (!host || !window.THREE) return;
  var T = window.THREE;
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
  renderer.toneMappingExposure = 1.1;

  var scene = new T.Scene();
  var cam = new T.PerspectiveCamera(30, 1, 0.1, 400);
  cam.position.set(0, 6, 40); cam.lookAt(0, 6, 0);

  /* reflexos: um céu simples (escuro em cima, horizonte quente, chão verde) vira mapa de ambiente */
  try {
    var envScene = new T.Scene(), sky = document.createElement("canvas"); sky.width = 16; sky.height = 256;
    var sg = sky.getContext("2d"), gr0 = sg.createLinearGradient(0, 0, 0, 256);
    gr0.addColorStop(0, "#0b0e14"); gr0.addColorStop(0.42, "#39404a"); gr0.addColorStop(0.5, "#f2ead6"); gr0.addColorStop(0.56, "#6e7a52"); gr0.addColorStop(1, "#0d120c");
    sg.fillStyle = gr0; sg.fillRect(0, 0, 16, 256);
    var skyT = new T.CanvasTexture(sky); skyT.encoding = T.sRGBEncoding;
    envScene.add(new T.Mesh(new T.SphereGeometry(50, 32, 16), new T.MeshBasicMaterial({ map: skyT, side: T.BackSide })));
    var pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(envScene, 0.02).texture;
  } catch (e) {}

  function paint(w, h, draw) { var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); var t = new T.CanvasTexture(c); t.redraw = function () { var g = c.getContext("2d"); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; }; t.encoding = T.sRGBEncoding; t.anisotropy = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4; return t; }
  /* primeiro estágio: branco com painéis, faixa limão, marca BRITTO* grande ao longo do corpo e fuligem embaixo */
  var tex1 = paint(1024, 4096, function (g, w, h) {
    g.fillStyle = "#eef0ea"; g.fillRect(0, 0, w, h);
    var gr = g.createLinearGradient(0, h * 0.6, 0, h); gr.addColorStop(0, "rgba(40,36,30,0)"); gr.addColorStop(0.75, "rgba(40,36,30,.28)"); gr.addColorStop(1, "rgba(25,22,18,.8)");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(0,0,0,.07)"; g.lineWidth = 3;
    for (var y = 240; y < h; y += 520) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (var x = 0; x < w; x += 256) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.fillStyle = "#c6d63c"; g.fillRect(0, 560, w, 54);
    g.fillStyle = "#11130F"; g.fillRect(0, 640, w, 14);
    // marca: ao longo do corpo, centrada em u = .25 (o lado que vira para a câmera)
    g.save(); g.translate(w * 0.25, h * 0.6); g.rotate(-Math.PI / 2);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "#11130F"; g.font = "400 300px Anton, Impact, 'Arial Narrow', sans-serif";
    g.fillText("BRITTO", -60, 6);
    var tw = g.measureText("BRITTO").width;
    g.fillStyle = "#b6c936"; g.font = "700 220px Sora, Arial, sans-serif"; g.fillText("*", -60 + tw / 2 + 70, -40);
    g.fillStyle = "#11130F"; g.font = "600 64px Sora, Arial, sans-serif"; g.fillText("G R O U P", -60 + tw / 2 - 120, 150);
    g.restore();
  });
  var tex2 = paint(1024, 1024, function (g, w, h) {
    g.fillStyle = "#eef0ea"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(0,0,0,.06)"; g.lineWidth = 3;
    for (var x = 0; x < w; x += 256) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.fillStyle = "#11130F"; g.fillRect(0, h * 0.86, w, 10);
  });

  /* a marca usa Anton: quando a fonte terminar de carregar, repinta a textura */
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("300px Anton"), document.fonts.load("700 220px Sora")]).then(function () { tex1.redraw(); }).catch(function () {});
  var white1 = new T.MeshStandardMaterial({ map: tex1, roughness: 0.32, metalness: 0.08, envMapIntensity: 0.9 });
  var white2 = new T.MeshStandardMaterial({ map: tex2, roughness: 0.3, metalness: 0.08, envMapIntensity: 0.9 });
  var whiteP = new T.MeshStandardMaterial({ color: 0xf2f3ee, roughness: 0.25, metalness: 0.1, envMapIntensity: 1 });
  var black = new T.MeshStandardMaterial({ color: 0x15171a, roughness: 0.45, metalness: 0.4, envMapIntensity: 0.8 });
  var steel = new T.MeshStandardMaterial({ color: 0x5a5d60, roughness: 0.28, metalness: 0.95, envMapIntensity: 1.2 });
  var copper = new T.MeshStandardMaterial({ color: 0x9a5a35, roughness: 0.35, metalness: 0.9, envMapIntensity: 1, side: T.DoubleSide });

  var R = 0.52, rk = new T.Group();
  rk.rotation.order = "ZYX"; // gira no próprio eixo (Y) e só depois inclina no plano da tela (Z)
  function cyl(r1, r2, h, y, m, seg) { var me = new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg || 64, 1, true), m); me.position.y = y + h / 2; rk.add(me); return me; }
  cyl(R, R, 7.4, 0, white1).rotation.y = Math.PI;
  cyl(R, R, 0.9, 7.4, black);
  cyl(R, R, 1.9, 8.3, white2).rotation.y = Math.PI;
  var pts = [], FH = 3.3, FR = 0.6;
  for (var i = 0; i <= 32; i++) { var t = i / 32, r = FR * Math.sqrt(Math.max(0, 1 - Math.pow(t, 1.6))); pts.push(new T.Vector2(Math.max(0.0001, i === 0 ? R : r), t * FH)); }
  pts.unshift(new T.Vector2(R, -0.05));
  var fair = new T.Mesh(new T.LatheGeometry(pts, 64), whiteP); fair.position.y = 10.2; rk.add(fair);
  cyl(FR, FR, 0.05, 10.18, black);
  for (var k = 0; k < 4; k++) {
    var fin = new T.Group(), finFrame = new T.Mesh(new T.BoxGeometry(0.42, 0.34, 0.04), black);
    fin.add(finFrame);
    for (var gx = -1; gx <= 1; gx++) { var bar = new T.Mesh(new T.BoxGeometry(0.02, 0.3, 0.06), steel); bar.position.x = gx * 0.12; fin.add(bar); }
    var a = k * Math.PI / 2 + Math.PI / 4; fin.position.set(Math.cos(a) * (R + 0.21), 7.15, Math.sin(a) * (R + 0.21)); fin.rotation.y = -a + Math.PI / 2;
    rk.add(fin);
    var leg = new T.Mesh(new T.BoxGeometry(0.16, 2.3, 0.05), black);
    leg.position.set(Math.cos(a) * (R + 0.02), 1.35, Math.sin(a) * (R + 0.02)); leg.rotation.y = -a + Math.PI / 2; rk.add(leg);
  }
  var base = new T.Mesh(new T.CylinderGeometry(R, R * 0.96, 0.25, 64), black); base.position.y = -0.12; rk.add(base);
  var bell = [new T.Vector2(0.04, 0), new T.Vector2(0.07, -0.08), new T.Vector2(0.11, -0.22), new T.Vector2(0.15, -0.4)];
  var bellG = new T.LatheGeometry(bell, 32);
  [[0, 0]].concat(Array.apply(null, Array(8)).map(function (_, j) { var b = j * Math.PI / 4; return [Math.cos(b) * 0.33, Math.sin(b) * 0.33]; })).forEach(function (p) {
    var m = new T.Mesh(bellG, copper); m.position.set(p[0], -0.24, p[1]); rk.add(m);
  });

  /* pluma de exaustão: dois cones aditivos (núcleo branco-quente e envelope laranja) que tremulam */
  function plumeTex(stops) {
    return paint(64, 512, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h);
      stops.forEach(function (s) { gr.addColorStop(s[0], s[1]); });
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      var side = g.createLinearGradient(0, 0, w, 0);
      side.addColorStop(0, "rgba(0,0,0,1)"); side.addColorStop(0.5, "rgba(0,0,0,0)"); side.addColorStop(1, "rgba(0,0,0,1)");
      g.globalCompositeOperation = "destination-out"; g.fillStyle = side; g.fillRect(0, 0, w, h);
    });
  }
  function plume(r1, r2, len, tex, op) {
    var m = new T.Mesh(new T.CylinderGeometry(r1, r2, len, 32, 1, true), new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
    m.position.y = -0.62 - len / 2; rk.add(m); return m;
  }
  var outer = plume(0.42, 1.25, 9, plumeTex([[0, "rgba(255,214,150,1)"], [0.18, "rgba(255,150,60,.9)"], [0.55, "rgba(255,95,30,.35)"], [1, "rgba(255,80,20,0)"]]), 0.85);
  var core = plume(0.3, 0.55, 3.2, plumeTex([[0, "rgba(255,255,255,1)"], [0.35, "rgba(255,240,200,.9)"], [1, "rgba(255,200,120,0)"]]), 1);
  var glow = new T.Mesh(new T.CircleGeometry(0.5, 32), new T.MeshBasicMaterial({ color: 0xfff1d0, transparent: true, opacity: 0.9, blending: T.AdditiveBlending, depthWrite: false }));
  glow.rotation.x = Math.PI / 2; glow.position.y = -0.64; rk.add(glow);
  scene.add(rk);

  scene.add(new T.HemisphereLight(0xdfe6ff, 0x1b2416, 0.5));
  var key = new T.DirectionalLight(0xfff3e0, 1.7); key.position.set(-6, 12, 14); scene.add(key);
  var rim = new T.DirectionalLight(0xd7e44b, 0.8); rim.position.set(9, 2, -8); scene.add(rim);
  var engine = new T.PointLight(0xff9a40, 0, 14); scene.add(engine);

  function size() {
    var w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  size(); window.addEventListener("resize", size);
  var sec = document.getElementById("decolagem"), visible = false;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(sec);
  var t0 = performance.now(), axis = new T.Vector3(), tmp = new T.Vector3();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    var t = (now - t0) / 1000, L = window.__lift || 0, sk = window.__shk || [0, 0];
    var w = host.clientWidth, h = host.clientHeight, narrow = cam.aspect < 1;
    /* trajetória de lado: ângulo de subida, distância e comprimento do percurso dependem da tela */
    var ang = (narrow ? 62 : 32) * Math.PI / 180, z = narrow ? 14 : 20 + 3 * Math.sin(Math.PI * L), dist = 40 - z;
    var hh = dist * Math.tan(15 * Math.PI / 180), hw = hh * cam.aspect;
    var reach = Math.hypot(hw, hh) + 9; // centro do foguete percorre de fora a fora da tela
    var s = (L * 2 - 1) * reach;
    var cx = Math.cos(ang) * s, cy = 6 + Math.sin(ang) * s - (narrow ? 0.4 : 1.2);
    rk.rotation.set(0, Math.PI / 2 + (reduce ? 0 : Math.sin(t * 0.6) * 0.12), -(Math.PI / 2 - ang) + (reduce ? 0 : Math.sin(t * 0.9) * 0.01), "ZYX");
    axis.set(0, 1, 0).applyEuler(rk.rotation);
    rk.position.set(cx - axis.x * 6 + sk[0] * 0.01, cy - axis.y * 6 + sk[1] * 0.01, z - axis.z * 6);
    var fl = reduce ? 1 : 0.92 + Math.random() * 0.16;
    outer.scale.set(1, fl, 1); outer.position.y = -0.62 - 4.5 * fl; core.scale.set(1, 0.9 + (fl - 0.92), 1);
    engine.position.copy(tmp.set(0, -1.2, 0).applyMatrix4(rk.matrixWorld));
    engine.intensity = 5 * fl;
    rk.updateMatrixWorld();
    /* bocal e direção do jato na tela, para a fumaça seguir o rastro */
    var b0 = new T.Vector3(0, -0.7, 0).applyMatrix4(rk.matrixWorld).project(cam), b1 = new T.Vector3(0, -4, 0).applyMatrix4(rk.matrixWorld).project(cam);
    var fx = (b0.x + 1) / 2 * w, fy = (1 - b0.y) / 2 * h, ex = (b1.x + 1) / 2 * w - fx, ey = (1 - b1.y) / 2 * h - fy, el = Math.hypot(ex, ey) || 1;
    window.__nozzle = [fx, fy]; window.__exh = [ex / el, ey / el];
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
})();
