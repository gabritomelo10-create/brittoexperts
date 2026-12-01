/* Ícones 3D de cada braço: o desenho é empilhado em camadas (extrusão em CSS 3D).
   Seguem o mouse, balançam sozinhos e dão uma volta no hover. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var P = {
    // pena de caneta: marca
    nib: "M12 1.5 19.5 9 16.4 21.5H7.6L4.5 9ZM12 7.4a2 2 0 1 0 .01 0ZM11.35 10.6h1.3v6.4h-1.3Z",
    // megafone: marketing
    mega: "M2.5 9h4.2l9.8-5.5v17L6.7 15H2.5ZM18 8.2a4.6 4.6 0 0 1 0 7.6ZM5.4 15.8h3.1l1.4 5.2H6.7Z",
    // janela de navegador: sites
    web: "M1.5 3.5h21v17h-21ZM3.5 8.5v10h17v-10ZM3.5 5v2h1.8V5ZM6.6 5v2h1.8V5ZM9.7 5v2h1.8V5ZM5.5 10.5h7v5.5h-7ZM14 10.5h4.5v1.6H14ZM14 13.2h4.5v1.6H14Z",
    // tela de apresentação com gráfico: pitches
    deck: "M2 3h20v2h-1v11H3V5H2ZM5 5v9h14V5ZM7 12h2V9H7ZM10.5 12h2V7h-2ZM14 12h2V10h-2ZM11 16h2v3.2l3.2 2.3-1.2 1.6-3-2.2-3 2.2-1.2-1.6L11 19.2Z",
    // microfone: palestras
    // tela com play: design e motion
    motion: "M1.5 3.5h21v14h-21ZM3.5 5.5v10h17v-10ZM9.6 7.6v5.8l5-2.9ZM6 19.5h12v1.8H6Z",
    mic: "M9 1.5h6v10.3a3 3 0 0 1-6 0ZM4.8 10.8h2.1a5.1 5.1 0 0 0 10.2 0h2.1a7.2 7.2 0 0 1-6.15 7.1V20.5h3.2v2H7.75v-2h3.2v-2.6a7.2 7.2 0 0 1-6.15-7.1Z"
  };
  var N = 12;
  function build(el) {
    var d = P[el.getAttribute("data-icon")];
    if (!d || el.firstChild) return;
    var rig = document.createElement("span"); rig.className = "i3d-rig";
    for (var i = 0; i < N; i++) {
      var front = i === N - 1, s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "i3d-l" + (front ? " f" : ""));
      s.style.transform = "translateZ(" + (i - N / 2) * 1.6 + "px)";
      var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d); p.setAttribute("fill-rule", "evenodd");
      if (!front) { var k = i / (N - 1); p.setAttribute("fill", "rgb(" + Math.round(20 + 90 * k) + "," + Math.round(34 + 120 * k) + "," + Math.round(22 + 40 * k) + ")"); }
      else p.setAttribute("fill", "url(#i3d-grad)");
      s.appendChild(p); rig.appendChild(s);
    }
    el.appendChild(rig);
  }
  // gradiente compartilhado pela face da frente
  var defs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  defs.setAttribute("width", "0"); defs.setAttribute("height", "0"); defs.style.position = "absolute";
  defs.innerHTML = '<defs><linearGradient id="i3d-grad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#8EB85A"/><stop offset="1" stop-color="#E4EE7A"/></linearGradient></defs>';
  document.body.appendChild(defs);
  var icons = Array.prototype.slice.call(document.querySelectorAll(".i3d"));
  icons.forEach(build);

  var mx = innerWidth / 2, my = innerHeight / 2;
  window.addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  icons.forEach(function (el) {
    var host = el.closest("button, a") || el;
    host.addEventListener("mouseenter", function () { el.classList.remove("spin"); void el.offsetWidth; el.classList.add("spin"); });
  });
  var t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    var t = (now - t0) / 1000;
    icons.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = Math.max(-1, Math.min(1, (mx - cx) / 500)), dy = Math.max(-1, Math.min(1, (my - cy) / 500));
      var ry = (reduce ? 0 : Math.sin(t * 0.9 + i) * 18) + dx * 35, rx = (reduce ? 0 : Math.cos(t * 0.7 + i) * 8) - dy * 28;
      el.style.setProperty("--ry", ry.toFixed(1) + "deg");
      el.style.setProperty("--rx", rx.toFixed(1) + "deg");
    });
  }
  requestAnimationFrame(frame);
})();
