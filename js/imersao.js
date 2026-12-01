/* MARCAS — imersão: a seção fica presa na tela e todas as páginas das marcas flutuam juntas
   num anel 3D. Ao rolar, o anel gira e traz a próxima marca para a frente: o fundo assume a
   cor dela, a frase troca e a página real rola dentro da janela da frente.
   No fim, o anel abre espaço para "Você pode ser o próximo!". */
(function () {
  var sec = document.getElementById("marcas");
  if (!sec || !sec.classList.contains("imersao")) return;
  var track = sec.querySelector(".im-track"), pin = sec.querySelector(".im-pin");
  var chs = Array.prototype.slice.call(sec.querySelectorAll(".im-ch"));
  var wins = Array.prototype.slice.call(sec.querySelectorAll(".im-win"));
  var rail = Array.prototype.slice.call(sec.querySelectorAll(".im-rail li"));
  var prog = sec.querySelector(".im-prog i");
  var N = rail.length, M = wins.length, cur = -1, visible = false, rot = 0, t0 = performance.now();
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  /* a janela da frente carrega a página de verdade (com as animações dela); as outras mostram a captura */
  var live = [], loopT0 = performance.now(), LOOP = 24;
  /* passeio automático pela página: parada no topo, desce devagar por tudo, pausa no fim e recomeça */
  function tour(now) {
    var ph = (((now - loopT0) / 1000) % LOOP) / LOOP;
    if (ph < 0.06) return 0;
    if (ph > 0.92) return 1;
    var u = (ph - 0.06) / 0.86;
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  }
  /* vídeo gravado da página real de cada marca: toca em loop só na janela da frente */
  function playFor(w) {
    wins.forEach(function (o) { var ov = o.querySelector("video"); if (ov && o !== w && !ov.paused) ov.pause(); });
    var v = w.querySelector("video");
    if (!v) return;
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    var box = v.parentNode;
    if (!v._wired) {
      v._wired = true;
      v.addEventListener("playing", function () { box.classList.add("is-video"); });
      v.addEventListener("error", function () { box.classList.remove("is-video"); });
    }
    try { v.currentTime = 0; } catch (e) {}
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  function liveFor(w) {
    var v = w.querySelector(".im-view"), href = w.getAttribute("href");
    if (!href || !v) return null;
    /* só carrega a página de verdade quando ela é do mesmo site (no ar, em github.io);
       em qualquer outro lugar a janela fica com a captura, sem erro */
    try { if (new URL(href, location.href).origin !== location.origin) return null; } catch (e) { return null; }
    var f = v.querySelector("iframe");
    if (!f) {
      f = document.createElement("iframe");
      f.src = href; f.loading = "eager"; f.tabIndex = -1; f.setAttribute("aria-hidden", "true"); f.title = "";
      f.addEventListener("load", function () {
        /* só troca a captura pela página se ela abriu de fato (sem página de erro) */
        try {
          var d = f.contentDocument;
          if (d && d.body && d.body.children.length > 1 && !/404|not found/i.test(d.title)) v.classList.add("is-live");
          else v.classList.remove("is-live");
        } catch (e) { v.classList.remove("is-live"); }
      });
      f.addEventListener("error", function () { v.classList.remove("is-live"); });
      v.appendChild(f);
    }
    var vw = v.clientWidth || 500, sc = vw / 1280;
    f.style.width = "1280px"; f.style.height = Math.ceil((v.clientHeight || 600) / sc) + "px"; f.style.transform = "scale(" + sc.toFixed(4) + ")";
    live = live.filter(function (x) { return x !== w; }); live.push(w);
    while (live.length > 1) { var old = live.shift(), of = old.querySelector("iframe"); if (of) { of.remove(); old.querySelector(".im-view").classList.remove("is-live"); } }
    return f;
  }
  function set(i) {
    if (i === cur) return;
    cur = i; loopT0 = performance.now();
    if (wins[i]) playFor(wins[i]);
    chs.forEach(function (c, k) { c.classList.toggle("on", k === i); c.classList.toggle("past", k < i); });
    wins.forEach(function (w, k) { w.classList.toggle("on", k === i); if (w.tagName === "A") w.tabIndex = k === i ? 0 : -1; });
    rail.forEach(function (li, k) { li.classList.toggle("on", k === i); li.classList.toggle("done", k < i); });
    var c = chs[i] && chs[i].style.getPropertyValue("--c");
    if (c) pin.style.setProperty("--c", c);
    pin.classList.toggle("is-last", i >= N);
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    var r = track.getBoundingClientRect(), h = Math.max(1, r.height - innerHeight);
    var p = clamp(-r.top / h, 0, 0.9999), seg = p * (N + 1), i = Math.floor(seg), local = seg - i;
    set(i);
    if (prog) prog.style.transform = "scaleX(" + p.toFixed(4) + ")";
    /* o anel gira suave até a marca atual (posição contínua, sem saltos) */
    var tr = clamp((local - 0.82) / 0.18, 0, 1); var target = clamp(i + tr * tr * (3 - 2 * tr), 0, M - 1);
    var dt = Math.min(0.1, (now - (frame.last || now)) / 1000); frame.last = now;
    rot += (target - rot) * (reduce ? 1 : Math.min(1, dt * 9));
    var t = (now - t0) / 1000, mob = innerWidth <= 900;
    var R = mob ? 300 : 430, step = 360 / M;
    wins.forEach(function (w, k) {
      var a = (k - rot) * step * Math.PI / 180, x = Math.sin(a) * R, z = (Math.cos(a) - 1) * R * 1.15;
      var bob = reduce ? 0 : Math.sin(t * 0.9 + k * 1.7) * 8;
      var front = Math.cos(a), sc = 0.4 + 0.6 * Math.pow(Math.max(0, front), 3);
      var ry = -Math.sin(a) * 34;
      w.style.transform = "translate(-50%,-50%) translate(" + x.toFixed(1) + "px," + bob.toFixed(1) + "px) perspective(1600px) rotateY(" + ry.toFixed(1) + "deg) scale(" + sc.toFixed(3) + ")";
      w.style.zIndex = Math.round(100 + front * 100);
      w.style.opacity = (0.35 + 0.65 * Math.max(0, (front + 1) / 2)).toFixed(3);
      w.style.filter = front > 0.9 ? "none" : "brightness(" + (0.45 + 0.5 * Math.max(0, front)).toFixed(2) + ") blur(" + ((1 - Math.max(0, front)) * 1.6).toFixed(1) + "px)";
    });
    /* a página da marca da frente rola de cima a baixo enquanto ela está no palco */
    var wf = wins[i];
    if (wf) {
      if (wf.querySelector(".im-view.is-video")) return;
      var fr = wf.querySelector("iframe");
      if (fr && wf.querySelector(".im-view.is-live")) {
        try {
          var d = fr.contentWindow, de = d.document.documentElement, mh = de.scrollHeight - d.innerHeight;
          var t2 = reduce ? 0 : tour(now);
          if (mh > 0) d.scrollTo(0, mh * t2);
        } catch (e) {}
      }
      var img = wf.querySelector("img");
      if (img) {
        var view = img.parentNode, vh = view.clientHeight, ih = img.offsetHeight || vh;
        var ease = reduce ? 0 : tour(now);
        img.style.transform = "translateY(" + (-(ih - vh) * ease).toFixed(1) + "px)";
      }
    }
  }
  rail.forEach(function (li, k) {
    li.querySelector("button").addEventListener("click", function () {
      var r = track.getBoundingClientRect(), h = r.height - innerHeight;
      window.scrollTo({ top: scrollY + r.top + h * ((k + 0.2) / (N + 1)) + 2, behavior: "smooth" });
    });
  });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(track);
  set(0);
  requestAnimationFrame(frame);
})();
