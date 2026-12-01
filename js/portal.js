/* Portal giratório: as páginas dos cases flutuam num anel 3D.
   Gira sozinho, responde ao scroll, ao arrastar e às setas; a janela da frente
   rola a página inteira. Clique na da frente para abrir, nas outras para trazê-las. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var portals = Array.prototype.slice.call(document.querySelectorAll("[data-portal]"));
  if (!portals.length || !("CSS" in window) || !CSS.supports("transform-style", "preserve-3d")) return;

  portals.forEach(function (root) {
    var stage = root.querySelector(".portal-stage");
    var ring = root.querySelector(".portal-ring");
    var items = Array.prototype.slice.call(ring.children);
    var dotsEl = root.querySelector(".portal-dots");
    var N = items.length, step = 360 / N;
    root.classList.add("is-portal");
    items.forEach(function (it) { it.removeAttribute("data-reveal"); });

    var dots = items.map(function (it, i) {
      var d = document.createElement("button");
      d.type = "button"; d.setAttribute("role", "tab");
      var name = it.querySelector(".pg-cap b");
      d.setAttribute("aria-label", "Mostrar " + (name ? name.textContent : i + 1));
      d.addEventListener("click", function () { goTo(i); });
      dotsEl.appendChild(d);
      return d;
    });

    var bob = 0, R = 400, rot = 0, target = 0, vel = 0, front = -1, hover = false, drag = null, idle = 0, lastScroll = scrollY, visible = false, last = performance.now();

    function layout() {
      var w = items[0].offsetWidth || 260;
      R = Math.round((w / 2) / Math.tan(Math.PI / N) * (N > 6 ? 1.12 : 1.32));
      root.style.setProperty("--r", R + "px");
      items.forEach(function (it, i) { it.style.transform = "rotateY(" + (i * step) + "deg) translateZ(" + R + "px)"; });
    }

    function norm(a) { a %= 360; return a < 0 ? a + 360 : a; }
    function goTo(i) {
      // menor caminho até o item i
      var cur = norm(-target), want = i * step, d = want - cur;
      if (d > 180) d -= 360; if (d < -180) d += 360;
      target -= d; vel = 0; idle = 0;
    }

    function render() {
      ring.style.transform = "translateY(" + bob.toFixed(2) + "px) rotateX(-7deg) translateZ(" + (-R) + "px) rotateY(" + rot.toFixed(3) + "deg)";
      var f = Math.round(norm(-rot) / step) % N;
      items.forEach(function (it, i) {
        var a = norm(i * step + rot); if (a > 180) a -= 360;           // -180..180, 0 = frente
        var k = Math.cos(a * Math.PI / 180);                            // 1 frente, -1 atrás
        it.style.opacity = (0.18 + 0.82 * Math.max(0, (k + 0.35) / 1.35)).toFixed(3);
        it.style.filter = k > 0.92 ? "none" : "brightness(" + (0.45 + 0.4 * Math.max(0, k)).toFixed(2) + ") saturate(" + (0.6 + 0.4 * Math.max(0, k)).toFixed(2) + ")";
        it.style.pointerEvents = k > -0.2 ? "auto" : "none";
        it.style.zIndex = Math.round((k + 1) * 50);
      });
      if (f !== front) {
        if (front >= 0) items[front].classList.remove("is-front");
        front = f; items[f].classList.add("is-front");
        dots.forEach(function (d, i) { d.setAttribute("aria-selected", i === f ? "true" : "false"); });
      }
    }

    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (visible) {
        if (!drag) {
          idle += dt;
          if (!hover && !reduce && idle > 2.2) target -= dt * 9;          // gira devagar sozinho
          target += vel; vel *= Math.pow(0.04, dt);                       // inércia do arrasto/scroll
          if (Math.abs(vel) < 0.02 && idle > 0.4 && (hover || reduce)) {  // encaixa na frente
            target += (Math.round(target / step) * step - target) * (1 - Math.pow(0.02, dt));
          }
        }
        rot += (target - rot) * (reduce ? 1 : 1 - Math.pow(0.0009, dt));
        var t = now / 1000;
        bob = reduce ? 0 : Math.sin(t * 0.9) * 8;
        render();
      }
      requestAnimationFrame(frame);
    }

    // scroll gira o portal
    window.addEventListener("scroll", function () {
      var d = scrollY - lastScroll; lastScroll = scrollY;
      if (visible && !drag && !reduce) { target -= d * 0.06; idle = 0; }
    }, { passive: true });

    // arrastar
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      drag = { x: e.clientX, t: target, moved: false, last: e.clientX, time: performance.now() };
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) drag.moved = true;
      target = drag.t + dx * 0.25;
      var now = performance.now();
      vel = (e.clientX - drag.last) * 0.25 * Math.min(1, 16 / Math.max(1, now - drag.time));
      drag.last = e.clientX; drag.time = now; idle = 0;
    }, { passive: true });
    window.addEventListener("pointerup", function () {
      if (!drag) return;
      var moved = drag.moved; drag = null; idle = 0;
      if (moved) { stage.dataset.justDragged = "1"; setTimeout(function () { delete stage.dataset.justDragged; }, 50); }
    });

    // clique: na da frente abre; nas outras, traz para a frente
    items.forEach(function (it, i) {
      it.addEventListener("click", function (e) {
        if (stage.dataset.justDragged) { e.preventDefault(); return; }
        if (i !== front) { e.preventDefault(); goTo(i); }
      });
      it.addEventListener("dragstart", function (e) { e.preventDefault(); });
    });

    stage.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hover = true; });
    stage.addEventListener("pointerleave", function () { hover = false; idle = 0; });
    root.querySelectorAll(".portal-btn").forEach(function (b) {
      b.addEventListener("click", function () { goTo((front + Number(b.dataset.dir) + N) % N); hover = true; setTimeout(function () { hover = false; }, 3500); });
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { goTo((front - 1 + N) % N); e.preventDefault(); }
      if (e.key === "ArrowRight") { goTo((front + 1) % N); e.preventDefault(); }
    });

    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; lastScroll = scrollY; }, { rootMargin: "120px" }).observe(root);
    window.addEventListener("resize", layout);
    layout(); render();
    requestAnimationFrame(frame);
  });
})();
