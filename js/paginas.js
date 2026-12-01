/* MARCAS — paredão de janelas: o vídeo da página real de cada marca toca em loop, todas ao mesmo
   tempo, enquanto a seção está na tela. Sem vídeo (ou se ele falhar) fica a captura da página. */
(function () {
  var sec = document.getElementById("marcas");
  if (!sec || !sec.classList.contains("paginas")) return;
  var vids = Array.prototype.slice.call(sec.querySelectorAll(".pw-view video"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  vids.forEach(function (v, i) {
    var box = v.parentNode;
    v.addEventListener("playing", function () { box.classList.add("is-video"); });
    v.addEventListener("error", function () { box.classList.remove("is-video"); });
  });
  function playAll(on) {
    vids.forEach(function (v, i) {
      if (on) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        if (reduce) return;
        /* começa cada uma num ponto diferente para o paredão não andar em sincronia */
        if (!v._seeded) { v._seeded = true; v.addEventListener("loadedmetadata", function () { try { v.currentTime = (v.duration || 20) * ((i * 0.37) % 1); } catch (e) {} }, { once: true }); }
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      } else if (!v.paused) v.pause();
    });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { playAll(es[0].isIntersecting); }, { rootMargin: "200px 0px" }).observe(sec);
  } else playAll(true);
})();
