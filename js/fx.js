/* Profundidade e interação no site inteiro: bokeh com paralaxe, inclinação com brilho nos cartões
   e os trilhos de palestrantes atendidos (correm em sentidos opostos e aceleram com o scroll). */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- bokeh: camadas desfocadas em profundidades diferentes ---------- */
  var bokeh = Array.prototype.slice.call(document.querySelectorAll("#fx-bokeh i"));
  var depth = [0.12, 0.35, 0.08, 0.5, 0.65, 0.2];
  var mx = 0, my = 0, smx = 0, smy = 0;
  if (fine) window.addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  /* ---------- quem já atendemos: palestrantes em dois trilhos ---------- */
  var spk = (window.BRITTO && window.BRITTO.palestrantes) || [];
  var rows = [document.getElementById("at-row-1"), document.getElementById("at-row-2")];
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  if (rows[0] && rows[1] && spk.length) {
    var half = Math.ceil(spk.length / 2);
    [spk.slice(0, half), spk.slice(half)].forEach(function (list, r) {
      var html = list.map(function (p) {
        return '<span class="at"><b>' + esc(p.nome) + "</b><small>" + esc(p.papel) + "</small></span>";
      }).join("");
      rows[r].innerHTML = '<div class="at-track">' + html + html + html + "</div>";
    });
  }
  var tracks = Array.prototype.slice.call(document.querySelectorAll(".at-track"));
  var off = [0, 0], lastY = scrollY, boost = 0, paused = false;
  var atSec = document.querySelector(".atendidos");
  if (atSec && fine) {
    atSec.addEventListener("pointerenter", function () { paused = true; });
    atSec.addEventListener("pointerleave", function () { paused = false; });
  }

  /* ---------- inclinação com brilho nos cartões do site ---------- */
  if (fine && !reduce) {
    document.querySelectorAll(".eco-arm, .clientes li, .dor > div, .res-list li, .founder-facts li").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        el.style.transform = "perspective(800px) rotateX(" + ((0.5 - y) * 8).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 10).toFixed(2) + "deg) translateY(-4px)";
        el.style.backgroundImage = "radial-gradient(300px circle at " + (x * 100).toFixed(1) + "% " + (y * 100).toFixed(1) + "%, rgba(215,228,75,.14), transparent 60%)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; el.style.backgroundImage = ""; });
    });
  }

  /* ---------- laço único ---------- */
  function frame() {
    requestAnimationFrame(frame);
    smx += (mx - smx) * 0.06; smy += (my - smy) * 0.06;
    var y = scrollY;
    boost += (Math.min(40, Math.abs(y - lastY)) * 0.12 - boost) * 0.1;
    lastY = y;
    if (!reduce) {
      bokeh.forEach(function (b, i) {
        var d = depth[i];
        b.style.setProperty("--bx", (smx * -80 * d * 2).toFixed(1) + "px");
        b.style.setProperty("--by", (Math.sin(y * 0.0012 + i) * 260 * d + smy * -60 * d).toFixed(1) + "px");
      });
      tracks.forEach(function (t, i) {
        var w = t.scrollWidth / 3;
        if (!w) return;
        off[i] = (off[i] + (paused ? 0.08 : 0.5) + boost) % w;
        t.style.transform = "translate3d(" + (i ? off[i] - w : -off[i]).toFixed(1) + "px,0,0)";
      });
    }
  }
  requestAnimationFrame(frame);
})();
