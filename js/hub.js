/* Palco único da abertura.
   Estados: 0 frase por trás do astronauta · 1 os quatro boxes · 2..5 dentro de cada braço.
   O scroll anda pelos estados na ordem; setas, teclado e cliques pulam direto.
   Dentro de um braço, o box vai para o centro e os cases aparecem ao redor; cada case abre uma galeria. */
(function () {
  var sec = document.getElementById("inicio");
  if (!sec) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var pin = document.getElementById("intro-pin");
  var fig = document.getElementById("intro-fig");
  var cv = document.getElementById("intro-brush");
  
  var satsEl = document.getElementById("sats");
  var cards = Array.prototype.slice.call(sec.querySelectorAll(".icard"));
  var hint = document.getElementById("intro-hint"), cue = document.getElementById("intro-scroll");
  var bar = document.getElementById("focus-bar"), more = bar.querySelector(".fb-more");
  var svg = document.getElementById("intro-lines"), NS = "http://www.w3.org/2000/svg";
  var nav = document.getElementById("armnav"), dots = Array.prototype.slice.call(nav.querySelectorAll(".an-dots button"));
  var ARMS = ["branding", "marketing", "palestras", "pitches", "design", "sites"], N = 8;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var WA = "5592991218255";
  function wa(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); }
  if (!fine) hint.querySelector("span").textContent = "Arraste o dedo no capacete";

  /* ================= conteúdo de cada braço ================= */
  var A = "https://claude.ai/artifact/";
  /* Para editar: "video" aceita um link do YouTube/Vimeo (embed) ou um .mp4; "onde" é o evento ou cidade. */
  var DATA = {
    branding: [
      { t: "Suysei", link: "https://gabritomelo10-create.github.io/suysei/", go: "Ver a página ↗", k: "Restaurante japonês", logo: "img/logos/suysei.svg", brand: "suysei", bg: "#BC1621", fg: "#F2E9E4", gal: ["suysei-1", "suysei-2", "suysei-3", "suysei-4"], caps: ["Fachada", "Sacola take away", "Cardápio", "Dólmã"], d: "Do manifesto à lenda da carpa: uma travessia do Japão ao Brasil virou marca, com selo, paleta, pattern e todas as aplicações.", list: ["Conceito e manifesto", "Logotipo em 4 versões", "Paleta, tipografia e pattern", "Aplicações em 3D"], url: A + "Be13QYdzxBhyNq77YZWPmJ" },
      { t: "AVRA", link: "https://gabritomelo10-create.github.io/avra/", go: "Ver a página ↗", k: "Incorporadora · Boa Vista", logo: "img/logos/avra.svg", brand: "avra", bg: "#263B32", fg: "#F2EBDD", gal: ["avra-1", "avra-2", "avra-3", "avra-4"], caps: ["Pavilhão de vendas", "Recepção", "Portfólio", "Placa de obra"], d: "Nome, conceito e assinatura de uma incorporadora de alto padrão, com o pattern BR20 e um guia de identidade interativo.", list: ["Nome e conceito", "Assinatura revisada", "Pattern BR20", "Aplicações físicas e digitais"], url: A + "8chGvoZNMAMJ2tT4Hkow6w" },
      { t: "AnMar Lovers", link: "https://gabritomelo10-create.github.io/anmarlovers/", go: "Ver a página ↗", k: "Love store", logo: "img/logos/anmar.svg", brand: "anmar", bg: "#880D1B", fg: "#EAD7CF", gal: ["anmar-1", "anmar-2", "anmar-3", "anmar-4"], caps: ["Letreiro", "Presente", "Loja", "Cartão"], d: "Do primeiro traço do coração à cereja que vira o “O” de LOVERS: brandbook, estúdio 3D e kit com 80 peças.", list: ["Construção do logo", "Símbolo em 3D", "Pattern e ícones", "Kit com 80 peças"], url: A + "VaAQndQ4W439EeGCAFvQdd" },
      { t: "Clínica AnMar", link: "https://gabritomelo10-create.github.io/clinicaanmar/", go: "Ver a página ↗", k: "Saúde da mulher · rebranding", brand: "anmarclin", d: "Rebranding da Clínica AnMar: monograma, tipografia e papelaria com a assinatura Plenitude.", list: ["Imersão e estratégia", "Identidade visual", "Desdobramentos", "Guia de marca"] },
      { t: "VÍDERA", link: "https://gabritomelo10-create.github.io/clinicaanmar/videra/", go: "Ver a página ↗", k: "Publicidade · produtora", brand: "videra", d: "Identidade da VÍDERA, com o degradê laranja-roxo que atravessa as letras e o sistema de papelaria, crachás e brindes.", list: ["Imersão e estratégia", "Identidade visual", "Desdobramentos", "Guia de marca"] },
      { t: "All In Consultoria", link: "https://gabritomelo10-create.github.io/anmarlovers/allin-consultoria/", go: "Ver a página ↗", k: "Consultoria · rebranding", brand: "allincons", d: "Rebranding da All In Consultoria: símbolo, logotipo, aplicações e templates para o time.", list: ["Imersão e estratégia", "Identidade visual", "Desdobramentos", "Guia de marca"] },
      { t: "All In Educação", link: "https://gabritomelo10-create.github.io/avra/allin/", go: "Ver a página ↗", k: "Educação · identidade", brand: "allinedu", d: "Identidade da All In Educação: brasão, tipografia e aplicações em apostilas, plataforma e materiais.", list: ["Imersão e estratégia", "Identidade visual", "Desdobramentos", "Guia de marca"] },
      { t: "All In Hub", link: "https://gabritomelo10-create.github.io/suysei/allinhub/", go: "Ver a página ↗", k: "Hub de negócios · rebranding", brand: "allinhub", d: "Rebranding do All In Hub: monograma AH, brandbook e sinalização do espaço.", list: ["Imersão e estratégia", "Identidade visual", "Desdobramentos", "Guia de marca"] },
      { t: "A sua marca", k: "Próximo case", cta: true, d: "Imersão, moodboard, identidade, desdobramentos e guia de marca, como nos cases ao lado.", wa: "Olá! Quero criar (ou renovar) a minha marca com a BRITTO*." }
    ],
    marketing: [
      { t: "Artesã", link: "https://www.instagram.com/artesa.farmacia/", go: "Ver no Instagram ↗", k: "Farmácia de manipulação", brand: "artesa" },
      { t: "Supermercados Yroyak", k: "Supermercados", brand: "yroyak" },
      { t: "Dr. Angelo Pagotto", k: "Saúde · médico", brand: "pagotto" },
      { t: "Você", k: "Próximo cliente", cta: true, wa: "Olá! Quero que a BRITTO* cuide do marketing da minha empresa." }
    ],
    sites: [
      { t: "Site de alto nível", k: "Rápido e feito para o celular", ui: "site" },
      { t: "Agendamentos", k: "Agenda online + WhatsApp", ui: "agenda" },
      { t: "CRM", k: "Cada contato vira lead", ui: "crm" },
      { t: "Gestão", k: "Números do negócio ao vivo", ui: "gestao" },
      { t: "Plataforma de ensino", k: "Cursos e área de membros", ui: "ead" },
      { t: "Pagamentos", k: "Pix, cartão e assinatura", ui: "pag" },
      { t: "Realidade aumentada", k: "Livros, embalagens e eventos que ganham vida", ui: "ar" }
    ],
    palestras: [
      { t: "Ícaro Gaspar", k: "CEO All In Consultoria · Mentor All In Club", img: "img/palestrantes/icaro-gaspar.jpg", speaker: true, talk: "All In Faixa Preta", about: "Fundador e CEO do Grupo All In, advisor, mentor de negócios, palestrante e escritor.", onde: "", video: "" },
      { t: "Roberta Gaspar", k: "Mentora All In Club", img: "img/palestrantes/roberta-gaspar.jpg", speaker: true, talk: "", about: "Mentora do All In Club.", onde: "", video: "" },
      { t: "Luis Cunha", k: "CSO All In Consultoria · Mentor All In Club", img: "img/palestrantes/luis-cunha.jpg", speaker: true, talk: "", about: "CSO da All In Consultoria e mentor do All In Club.", onde: "", video: "" },
      { t: "Angel Davis", k: "Barbeiro · Método PDV", img: "img/palestrantes/angel.jpg", speaker: true, talk: "Método PDV: Performance de Verdade", about: "Barbeiro e mentor de barbeiros, criador do Método PDV e da Imersão G.A.P. Barbeiros.", onde: "", video: "" },
      { t: "Ricardo Feitoza", k: "Mr. Feitoza Barbearia · Mentor GDV", img: "img/palestrantes/ricardo-feitoza.jpg", speaker: true, talk: "", about: "Founder da Mr. Feitoza Barbearia e mentor GDV, ao lado de Angel Davis na Imersão G.A.P. Barbeiros.", onde: "", video: "" },
      { t: "Dra. Alana Oliveira", k: "Harmonização facial", img: "img/palestrantes/alana-oliveira.jpg", speaker: true, talk: "", about: "Especialista em harmonização facial, à frente da clínica Alana Oliveira.", onde: "", video: "" },
      { t: "Morgana Leal", k: "Marca pessoal", img: "img/palestrantes/morgana-leal.jpg", speaker: true, talk: "", about: "Estrategista de marca pessoal.", onde: "", video: "" },
      { t: "Djalma Neto", k: "Founder Sushi Ponta Negra", img: "img/palestrantes/djalma-neto.jpg", speaker: true, talk: "História e bastidores do Sushi Ponta Negra", about: "Founder do Sushi Ponta Negra, Joya Sushi e Mori Izakaya.", onde: "", video: "" },
      { t: "Marcus Evangelista", k: "CEO Exithus Consultoria e Build Atlas", img: "img/palestrantes/marcus-evangelista.jpg", speaker: true, talk: "Domine as redes sociais e venda mais", about: "CEO da Exithus Consultoria.", onde: "", video: "" },
      { t: "Rafael Amorim", k: "CSO Pará Cabos", img: "img/palestrantes/rafael-amorim.jpg", speaker: true, talk: "", about: "Chief Sales Officer da Pará Cabos.", onde: "", video: "" },
      { t: "Luiz Eduardo Leal", k: "Diretor RUMO MKT e FCDL Amazonas", img: "img/palestrantes/luiz-eduardo-leal.jpg", speaker: true, talk: "IA gera vendas e eu posso provar", about: "Co-founder da RUMO MKT, estratégias em marketing digital.", onde: "", video: "" },
      { t: "Rodrigo Omena", k: "Advogado · tráfego para advogados", img: "img/palestrantes/rodrigo-omena.jpg", speaker: true, talk: "O advogado que não vende está desaparecido", about: "Advogado e especialista em redes sociais e tráfego para advogados.", story: "A palestra inteira contada como um caso policial: o desaparecimento é anunciado como uma ocorrência, a plateia investiga as pistas e o caso é resolvido com o método de captação.", onde: "", video: "" },
      { t: "Jacqueline Guedes", k: "ENPOWER · Clube das CEOs", img: "img/palestrantes/jacqueline-guedes.jpg", speaker: true, talk: "", about: "Founder da ENPOWER Palestras de Sucesso e do Clube das CEOs.", onde: "", video: "" },
      { t: "Alberto Martin", k: "Linguagem de Influência", img: "img/palestrantes/alberto-martin.jpg", speaker: true, talk: "", about: "Especialista em linguagem de influência e liderança.", onde: "", video: "" },
      { t: "+50 turbinados", k: "Brasil · Japão · EUA · Portugal", cta: true, d: "Mais de 50 especialistas em 4 países (Brasil, Japão, Estados Unidos e Portugal) já subiram ao palco com a BRITTO*: conteúdo, narrativa, material educacional e visual até o dia da palestra.", wa: "Olá! Quero levar a minha palestra ao palco com a BRITTO*." }
    ],
    pitches: [
      { t: "JAN PRO", k: "Wanderleia Perdigão", brand: "jampro", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "Critério Energia Solar", k: "Apresentação comercial", brand: "criteria", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "Medprev", k: "Pitch · franquia Manaus", brand: "medprev", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "VX Consultoria", k: "Fábio Castello", brand: "vx", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "Mary Kay", k: "Apresentação de venda", brand: "marykay", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "+Proteção", k: "Apresentação comercial", brand: "protecao", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "KNN Idiomas", k: "Proposta comercial", brand: "knn", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "MLP Law", k: "Apresentação comercial", brand: "mlplaw", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "Rumo MKT", k: "Apresentação comercial", brand: "rumo", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "Editora Waymaker", k: "Pitch", brand: "waymaker", d: "Apresentação de venda com roteiro, design dos slides e ensaio, construída com as três mentorias do Método C.N.V.", list: ["Conteúdo", "Narrativa", "Visual"] },
      { t: "A sua apresentação", k: "Próximo pitch", cta: true, d: "Pitches, apresentações comerciais e convenções que convencem em poucos minutos.", wa: "Olá! Quero uma apresentação de venda ou pitch com a BRITTO*." }
    ],
    design: [
      { t: "Denizard Rivail", link: "https://gabritomelo10-create.github.io/suysei/denizard/", go: "Ver o case ↗", k: "Campanha de matrículas · outdoors", img: "img/palestrantes/denizard-logo.jpg", d: "Campanha de matrículas 2027 com conceito “Pense grande. Seja Denizard.”: outdoors, social e peças animadas.", list: ["Direção de arte", "Design das peças", "Motion e animação", "Entrega em todos os formatos"] },
      { t: "Noël Sucré", link: "https://gabritomelo10-create.github.io/clinicaanmar/noel/", go: "Ver o case ↗", k: "TT Ateliê Sucré · identidade de Natal", img: "img/design/card-noel-tete.jpg", d: "A linha de Natal Noël Sucré: logotipo em ouro, perfil, catálogo e peças em movimento.", list: ["Direção de arte", "Design das peças", "Motion e animação", "Entrega em todos os formatos"] },
      { t: "Editora Waymaker", link: "https://editorawaymaker.com.br/", go: "Ver a página ↗", k: "Coleção de livros · dezenas de títulos", img: "img/design/waymaker-livros.webp", d: "Dezenas de livros desenvolvidos para a coleção Educação para a Vida, como “Olha o Trânsito!”, “Carol, já escovou os dentes?” e “Detetives do Dinheiro”: capa, ilustração, diagramação, realidade aumentada e o pitch para escolas e órgãos públicos.", list: ["Direção de arte", "Design das peças", "Motion e animação", "Entrega em todos os formatos"] },
      { t: "LIORA", link: "https://gabritomelo10-create.github.io/altavista/liora/", k: "Chef João Batista", img: "img/logos/liora-card.jpg", go: "Ver o case →", d: "Rótulos, design premium e motion da LIORA, a marca de geleias artesanais do Chef João Batista.", list: ["Direção de arte", "Design das peças", "Motion e animação", "Entrega em todos os formatos"] },
      { t: "Encontro da Fé Reformada", link: "https://gabritomelo10-create.github.io/avra/efr25/", go: "Ver o case ↗", k: "25 anos · Nosso Deus faz história", img: "img/design/card-efr.jpg", d: "Identidade comemorativa dos 25 anos do Encontro da Fé Reformada (IPCN): selo, tema \u201cNosso Deus faz história\u201d, peças e animações para o evento.", list: ["Direção de arte", "Design das peças", "Motion e animação", "Entrega em todos os formatos"] },
      { t: "A sua marca", k: "Em movimento", cta: true, d: "Campanhas, peças e animações de alto nível para a sua marca parar o scroll.", wa: "Olá! Quero design e motion de alto nível com a BRITTO*." }
    ]
  };
  var SITE_D = {
    ar: "Experiências em realidade aumentada: o celular aponta para o livro, a embalagem ou o palco e o conteúdo ganha vida em 3D.",
    site: "Design de alto nível que carrega rápido, funciona no celular e leva o visitante até o contato.",
    agenda: "O cliente escolhe o horário no site; a agenda confirma e avisa pelo WhatsApp.",
    crm: "Cada formulário e conversa vira um lead com histórico, etapa do funil e lembretes.",
    gestao: "Painéis com vendas, agendamentos e indicadores atualizados, num só lugar.",
    ead: "Cursos, aulas em vídeo, área de membros e certificados, com a cara da sua marca.",
    pag: "Pix, cartão e assinaturas direto no site, com recibo automático."
  };
  function uiMini(kind) {
    var m = { site: '<i class="u-hero"></i><i class="u-btn"></i>', agenda: '<i class="u-cal">' + new Array(15).join("<b></b>") + "</i>", crm: '<i class="u-rows"><b></b><b></b><b></b></i>', gestao: '<i class="u-bars"><b></b><b></b><b></b><b></b><b></b></i>', ead: '<i class="u-course"><b></b><b></b><b></b></i><i class="u-prog"></i>', pag: '<i class="u-card"></i><i class="u-btn"></i>', ar: '<i class="u-phone"><b></b></i><i class="u-cube"></i>' };
    return '<span class="sat-ui">' + (m[kind] || "") + "</span>";
  }

  /* ================= cases ao redor ================= */
  var sats = [];
  function buildSats(arm) {
    satsEl.innerHTML = ""; sats = [];
    (DATA[arm] || []).forEach(function (it, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sat sat-" + arm + (it.cta ? " sat-cta" : "") + (it.speaker ? " sat-p" : "") + (it.case ? " sat-case" : "") + (it.brand ? " sat-brand" : "");
      b.style.setProperty("--i", i);
      var lb = it.brand && window.Logo3D && window.Logo3D.brands[it.brand];
      var media = lb ? '<span class="sat-logo" style="--bg:' + lb.bg + ';--fg:' + lb.fg + '">' + window.Logo3D.html(it.brand) + "</span>"
        : it.img ? '<span class="sat-img" style="background-image:url(' + it.img + ')"></span>'
        : it.ini ? '<span class="sat-ini">' + esc(it.ini) + '</span>'
        : it.ui ? uiMini(it.ui) : it.cta ? '<span class="sat-plus">+</span>'
        : it.case ? '<span class="sat-tone t1"><i></i></span>' : '<span class="sat-tone t' + (it.tone || 0) + '"><i></i></span>';
      b.innerHTML = '<span class="sat-in">' + media + '<span class="sat-txt"><b>' + esc(it.t) + "</b><small>" + esc(it.k) + "</small></span>" + (it.cta ? "" : it.go ? '<span class="sat-btn">' + esc(it.go) + '</span>' : it.speaker || arm === "pitches" ? '<span class="sat-btn">▶ Ver vídeo</span>' : (arm === "branding" || arm === "design") ? '<span class="sat-btn">Ver o case →</span>' : "") + "</span>";
      b.addEventListener("click", function () { if (it.link) window.open(it.link, "_blank", "noopener"); else openGal(arm, it); });
      if (fine && !reduce) {
        b.addEventListener("pointermove", function (e) {
          var r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          b.style.setProperty("--ty", ((x - 0.5) * 20).toFixed(1) + "deg"); b.style.setProperty("--tx", ((0.5 - y) * 16).toFixed(1) + "deg");
        });
        b.addEventListener("pointerleave", function () { b.style.setProperty("--ty", "0deg"); b.style.setProperty("--tx", "0deg"); });
      }
      satsEl.appendChild(b); sats.push(b);
    });
  }

  /* ================= galeria ================= */
  var gal = document.getElementById("gal"), gMedia = document.getElementById("gal-media"), lastFocus = null;
  function openGal(arm, it) {
    lastFocus = document.activeElement;
    document.getElementById("gal-k").textContent = it.k;
    document.getElementById("gal-t").textContent = it.t;
    gal.classList.toggle("is-speaker", !!it.speaker);
    if (it.speaker) return openSpeaker(it);
    if (arm === "pitches" && !it.cta) return openSlides(it);
    var d = it.d || (arm === "sites" ? SITE_D[it.ui] : arm === "marketing" ? (it.cta ? "Estratégia, produção de conteúdo, design de alto nível e animações para a sua empresa." : "Estratégia de marketing, produção de conteúdo, design de alto nível e animações, todo mês.") : "");
    document.getElementById("gal-d").textContent = d;
    var list = it.list || (arm === "marketing" ? ["Estratégia de marketing", "Produção de conteúdo", "Design de alto nível", "Animações"] : []);
    document.getElementById("gal-list").innerHTML = list.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("");
    if (it.gal) {
      gMedia.innerHTML = '<div class="gm-main gm-cover gm-lg" style="--bg:' + it.bg + ';--fg:' + it.fg + '">' + (window.Logo3D ? window.Logo3D.html(it.brand) : "") + '<img src="img/marcas/' + it.gal[0] + '.webp" alt="' + esc(it.t + ": " + it.caps[0]) + '"></div><div class="gm-thumbs">' +
        it.gal.map(function (g, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-i="' + i + '"><img src="img/marcas/' + g + '.webp" alt="' + esc(it.caps[i]) + '"></button>'; }).join("") + "</div>";
      gMedia.querySelectorAll(".gm-thumbs button").forEach(function (tb) {
        tb.addEventListener("click", function () {
          var i = +tb.dataset.i, im = gMedia.querySelector(".gm-main img"); gMedia.querySelector(".gm-main").classList.add("shot");
          im.classList.remove("in"); void im.offsetWidth;
          im.src = "img/marcas/" + it.gal[i] + ".webp"; im.alt = it.t + ": " + it.caps[i]; im.classList.add("in");
          gMedia.querySelectorAll(".gm-thumbs button").forEach(function (o) { o.classList.toggle("on", o === tb); });
        });
      });
    } else if (it.img) gMedia.innerHTML = '<div class="gm-main gm-p"><img src="' + it.img + '" alt="' + esc(it.t) + '"></div>';
    else if (it.ui) gMedia.innerHTML = '<div class="gm-main gm-ui">' + uiMini(it.ui) + "</div>";
    else if (it.brand && window.Logo3D) gMedia.innerHTML = '<div class="gm-main gm-cover gm-lg" style="--bg:' + window.Logo3D.brands[it.brand].bg + '">' + window.Logo3D.html(it.brand) + "</div>";
    else gMedia.innerHTML = '<div class="gm-main gm-ast"><img src="img/brand/simbolo-limao.svg" alt=""></div>';
    var links = "";
    if (it.url) links += '<a class="btn magnet" href="' + it.url + '" target="_blank" rel="noopener">Ver a apresentação da marca <span class="arr">↗</span></a>';
    links += '<a class="btn ghost" href="' + wa(it.wa || "Olá! Vim pelo site da BRITTO* GROUP e quero conversar sobre " + it.t + ".") + '" target="_blank" rel="noopener">' + (it.cta ? "Quero começar" : "Falar com a BRITTO*") + "</a>";
    document.getElementById("gal-links").innerHTML = links;
    gal.hidden = false;
    requestAnimationFrame(function () { gal.classList.add("on"); gal.querySelector(".gal-x").focus(); });
  }
  /* case do palestrante: quem é, a palestra, onde foi e o vídeo dos slides */
  function videoEmbed(v) {
    if (!v) return '<div class="gv-empty"><span class="gv-play">▶</span><b>Vídeo dos slides</b><small>Em breve</small></div>';
    var yt = /(?:youtu\.be\/|v=)([\w-]{6,})/.exec(v), vm = /vimeo\.com\/(\d+)/.exec(v);
    if (yt) return '<iframe src="https://www.youtube-nocookie.com/embed/' + yt[1] + '" title="Vídeo dos slides" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    if (vm) return '<iframe src="https://player.vimeo.com/video/' + vm[1] + '" title="Vídeo dos slides" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    return '<video src="' + esc(v) + '" controls playsinline preload="metadata"></video>';
  }
  function openSlides(it) {
    gal.classList.add("is-speaker");
    document.getElementById("gal-k").textContent = "Case · Apresentações e pitches";
    document.getElementById("gal-t").textContent = it.t;
    document.getElementById("gal-d").textContent = it.d || it.k;
    document.getElementById("gal-list").innerHTML = (it.list || []).map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("");
    gMedia.innerHTML = '<div class="gm-video">' + videoEmbed(it.video) + "</div>";
    document.getElementById("gal-links").innerHTML = '<a class="btn ghost" href="' + wa("Olá! Vi a apresentação de " + it.t + " no site da BRITTO* e quero a minha.") + '" target="_blank" rel="noopener">Quero a minha apresentação</a>';
    gal.hidden = false;
    requestAnimationFrame(function () { gal.classList.add("on"); gal.querySelector(".gal-x").focus(); });
  }
  function openSpeaker(it) {
    document.getElementById("gal-k").textContent = "Case · Palestras e mentorias";
    document.getElementById("gal-t").textContent = it.t;
    document.getElementById("gal-d").textContent = it.k;
    var rows = '<li class="gs-row"><span>Quem é</span><p>' + esc(it.about) + "</p></li>";
    rows += '<li class="gs-row"><span>A palestra que desenvolvemos</span><p>' + (it.talk ? "<b>" + esc(it.talk) + "</b>" : "Conteúdo, narrativa e visual com o Método C.N.V.") + (it.story ? "<br>" + esc(it.story) : "") + "</p></li>";
    if (it.onde) rows += '<li class="gs-row"><span>Para onde foi</span><p>' + esc(it.onde) + "</p></li>";
    document.getElementById("gal-list").innerHTML = rows;
    gMedia.innerHTML = '<div class="gm-video">' + videoEmbed(it.video) + '</div><div class="gm-sp">' + (it.img ? '<img src="' + it.img + '" alt="' + esc(it.t) + '">' : '<span class="gm-ini">' + esc(it.ini) + "</span>") + "</div>";
    document.getElementById("gal-links").innerHTML = '<a class="btn ghost" href="' + wa("Olá! Vi o case de " + it.t + " no site da BRITTO* e quero a minha palestra.") + '" target="_blank" rel="noopener">Quero a minha palestra</a>';
    gal.hidden = false;
    requestAnimationFrame(function () { gal.classList.add("on"); gal.querySelector(".gal-x").focus(); });
  }
  function closeGal() {
    var vf = gMedia.querySelector("iframe, video"); if (vf) gMedia.innerHTML = "";
    gal.classList.remove("on");
    setTimeout(function () { gal.hidden = true; if (lastFocus) lastFocus.focus(); }, 380);
  }
  gal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeGal(); });

  /* extrusão: camadas de espessura atrás de cada box, giradas junto com ele */
  cards.forEach(function (c) {
    var inn = c.querySelector(".icard-in");
    for (var k = 8; k >= 1; k--) { var sl = document.createElement("i"); sl.className = "icard-x"; sl.setAttribute("aria-hidden", "true"); sl.style.setProperty("--z", k); c.insertBefore(sl, inn); }
  });
  /* ================= estados ================= */
  var state = -1, W = 0, H = 0;
  function cardSize() { var c0 = cards.filter(function (c) { return !c.classList.contains("focus"); })[0] || cards[0]; var d = c0.classList.contains("dock"); if (d) c0.classList.remove("dock"); var r = { w: c0.offsetWidth, h: c0.offsetHeight }; if (d) c0.classList.add("dock"); return r; }
  function place(el, x, y, s, o, z) {
    el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) scale(" + s.toFixed(3) + ")";
    el.style.opacity = o;
    el.style.zIndex = z || "";
  }
  /* celular: um plano só para o card em foco e os cases ao redor — mesmo tamanho para todos,
     fileiras repartidas acima e abaixo e o conjunto centralizado na altura livre */
  function mobPlan(W, H, fhh) {
    var n = sats.length, cw = 78, chh = sats.reduce(function (m, e2) { return Math.max(m, e2.offsetHeight); }, 80);
    var top = 66, bot = H - 150, best = null;
    [2, 3, 4].forEach(function (per) {
      if (per > Math.max(2, n)) return;
      var R = Math.ceil(n / per), sc = Math.min(1.45, ((W - 12) / per - 12) / cw, (bot - top - fhh - 40 - R * 12) / (R * chh));
      if (!best || sc > best.s + 0.02) best = { per: per, R: R, s: sc };
    });
    if (!best) best = { per: 3, R: 1, s: 1 };
    best.s = Math.max(0.55, best.s); best.chh = chh; best.cw = cw;
    best.Ru = Math.ceil(best.R / 2); best.nUp = Math.min(n, best.Ru * best.per);
    var rowH = chh * best.s + 12, T = best.R * rowH + fhh + 40;
    var start = top + Math.max(0, (bot - top - T) / 2);
    best.cTop = start + Math.ceil(best.nUp / best.per) * rowH + 20; best.rowH = rowH;
    return best;
  }
  function layout() {
    W = pin.clientWidth; H = pin.clientHeight;
    pin.style.setProperty("--pw", W + "px"); pin.style.setProperty("--ph", H + "px");
    var c = cardSize(), mob = W <= 900, g = mob ? 16 : Math.max(24, (W - 1200) / 2 + 24);
    var cx = W / 2 - c.w / 2, cy = H * 0.42 - c.h / 2;
    var focus = state >= 2 ? state - 2 : -1;
    cards.forEach(function (el, i) {
      el.classList.toggle("focus", i === focus);
      el.classList.toggle("dock", focus >= 0 && i !== focus);
      el.tabIndex = state === 0 ? -1 : 0;
      if (state <= 0) { el.style.setProperty("--by", "0deg"); el.style.setProperty("--bx", "0deg"); place(el, cx, cy, 0.4, 0); return; }
      if (state === 1) {
        var left = i % 2 === 0, row = Math.floor(i / 2), x, y;
        if (mob) {
          x = left ? g : W - g - c.w; y = H * 0.07 + row * (c.h + 8);
          el.style.setProperty("--by", (left ? 7 : -7) + "deg"); el.style.setProperty("--bx", "0deg");
        } else {
          /* em roda ao redor do Gabriel: cada box numa elipse e virado para o centro (dentro de uma esfera) */
          var A = [[-128, 180, 128], [-52, 0, 52]][left ? 0 : 1][row] * Math.PI / 180;
          var ecx = W / 2, ecy = H * 0.46, rx = W / 2 - g - c.w / 2, ry = Math.min(H * 0.36, (H - 150) / 2 - c.h / 2 + 40);
          x = ecx + rx * Math.cos(A) - c.w / 2; y = ecy + ry * Math.sin(A) - c.h / 2;
          el.style.setProperty("--by", (-Math.cos(A) * 34).toFixed(1) + "deg");
          el.style.setProperty("--bx", (-Math.sin(A) * 20).toFixed(1) + "deg");
        }
        place(el, x, y, 1, 1); return;
      }
      el.style.setProperty("--by", "0deg"); el.style.setProperty("--bx", "0deg");
      if (i === focus) {
        var fw = el.offsetWidth, fh = el.offsetHeight;
        if (mob) { var mp0 = mobPlan(W, H, fh); place(el, W / 2 - fw / 2, sats.length ? mp0.cTop : Math.max(64, (H - 80) / 2 - fh / 2), 1, 1, 5); return; }
        place(el, W / 2 - fw / 2, Math.max(70, H * 0.44 - fh / 2), 1, 1, 5); return;
      }
      // dock embaixo
      var others = cards.map(function (_, k) { return k; }).filter(function (k) { return k !== focus; }), j = others.indexOf(i);
      var ds = mob ? 0.5 : 0.56, dw = c.w * ds, gap = 8, tot = others.length * dw + (others.length - 1) * gap;
      place(el, W / 2 - tot / 2 + j * (dw + gap) - (c.w - dw) / 2, H - c.h * ds - (mob ? 80 : 92) - (c.h - c.h * ds) / 2, ds, 0.85, 4);
    });
    // cases ao redor: em colunas dos dois lados do braço em foco (no celular, grade embaixo)
    var n = sats.length, cps = mob ? 1 : n > 10 ? 3 : n > 6 ? 2 : 1;
    satsEl.classList.toggle("dense", cps > 1); satsEl.classList.toggle("dense3", cps > 2); satsEl.classList.toggle("ring", mob);
    var fEl = sec.querySelector(".icard.focus"), fwid = fEl ? fEl.offsetWidth : c.w;
    var nl = Math.ceil(n / 2), colH, rowH;
    function measure() {
      colH = [0, 0]; rowH = [[], []];
      sats.forEach(function (e, i) { var side = i < nl ? 0 : 1, j = side ? i - nl : i, r = Math.floor(j / cps); rowH[side][r] = Math.max(rowH[side][r] || 0, e.offsetHeight); });
      [0, 1].forEach(function (sd) { rowH[sd].forEach(function (h) { colH[sd] += h + 14; }); });
    }
    measure();
    /* área livre: do topo até um respiro acima do dock */
    var dockTop = H - c.h * (mob ? 0.5 : 0.56) - (mob ? 80 : 92), TOP = 70, avail = dockTop - 26 - TOP;
    /* se a coluna não cabe acima do dock, divide em mais colunas */
    while (!mob && cps < 3 && Math.max(colH[0], colH[1]) > avail) {
      cps++; satsEl.classList.toggle("dense", cps > 1); satsEl.classList.toggle("dense3", cps > 2); measure();
    }
    /* e, se ainda assim não couber, encolhe as colunas por igual: nada fica por cima do dock */
    var ss = mob ? 1 : Math.min(1, avail / Math.max(colH[0], colH[1], 1));
    sats.forEach(function (el, i) {
      var sw = el.offsetWidth, x, y;
      if (mob) {
        /* celular: o card fica no centro e os cases em arcos acima e abaixo dele */
        var fhh = fEl ? fEl.offsetHeight : 240, mp = mobPlan(W, H, fhh), cTop = mp.cTop, cBot = cTop + fhh;
        var nUp = mp.nUp, up = i < nUp, k = up ? i : i - nUp, cnt = up ? nUp : n - nUp, per = mp.per, msc = mp.s, cw = mp.cw, chh = mp.chh;
        var rowsHere = Math.ceil(cnt / per), row = Math.floor(k / per), inRow = Math.min(per, cnt - row * per), col = k % per;
        var step = (W - 12) / per, cxp = W / 2 + (col - (inRow - 1) / 2) * step, dx = (cxp - W / 2) / (W / 2);
        x = cxp - cw * msc / 2;
        y = up ? cTop - 20 - (rowsHere - row) * mp.rowH : cBot + 20 + row * mp.rowH;
        el.style.setProperty("--ss", msc.toFixed(3));
        el.style.setProperty("--dim", (1 - 0.18 * row - 0.1 * Math.abs(dx)).toFixed(2));
        el.style.setProperty("--yaw", (dx * -14).toFixed(1) + "deg");
      } else {
        var side = i < nl ? 0 : 1, j = side ? i - nl : i, col = j % cps, row = Math.floor(j / cps), gapX = Math.min(64, W * 0.035);
        var top = TOP + Math.max(0, (avail - colH[side] * ss) / 2), yy = 0;
        for (var r = 0; r < row; r++) yy += (rowH[side][r] + 14) * ss;
        var swS = sw * ss, off = col * (swS + 22 * ss);
        x = side ? W / 2 + fwid / 2 + gapX + off : W / 2 - fwid / 2 - gapX - swS - off;
        y = top + yy;
        /* profundidade: as colunas curvam em volta do braço em foco, as de fora recuam */
        var dep = col / Math.max(1, cps - 1);
        el.style.setProperty("--ss", ss.toFixed(3));
        el.style.setProperty("--yaw", ((side ? -1 : 1) * (8 + 12 * dep) * (cps > 1 ? 1 : 0.7)).toFixed(1) + "deg");
        el.style.setProperty("--dim", (1 - 0.14 * dep).toFixed(2));
      }
      el.style.setProperty("--x", x.toFixed(1) + "px"); el.style.setProperty("--y", y.toFixed(1) + "px");
    });
    drawLines(focus, c, mob);
  }
  function focusH() { var f = sec.querySelector('.icard.focus .icard-in'); return f ? f.offsetHeight : cards[0].offsetHeight; }
  function drawLines(focus, c, mob) {
    svg.innerHTML = "";
    if (mob) return;
    var pts = [], from;
    if (state === 1) {
      var fr = fig.getBoundingClientRect(), pr = pin.getBoundingClientRect();
      from = [fr.left + fr.width / 2 - pr.left, fr.top + fr.height * 0.42 - pr.top];
      cards.forEach(function (el, i) {
        var m = /translate3d\(([-\d.]+)px,([-\d.]+)px/.exec(el.style.transform); if (!m) return;
        var left = i % 2 === 0;
        pts.push([+m[1] + (left ? c.w : 0), +m[2] + c.h / 2]);
      });
    } else if (focus >= 0) {
      var fr2 = sec.querySelector(".icard.focus").getBoundingClientRect(), pr2 = pin.getBoundingClientRect();
      from = [fr2.left + fr2.width / 2 - pr2.left, fr2.top + fr2.height / 2 - pr2.top];
      sats.forEach(function (el) { pts.push([parseFloat(el.style.getPropertyValue("--x")) + el.offsetWidth / 2, parseFloat(el.style.getPropertyValue("--y")) + el.offsetHeight / 2]); });
    }
    pts.forEach(function (p, i) {
      var path = document.createElementNS(NS, "path"), mx = (p[0] + from[0]) / 2;
      path.setAttribute("d", "M" + from[0] + " " + from[1] + " C" + mx + " " + from[1] + " " + mx + " " + p[1] + " " + p[0] + " " + p[1]);
      path.setAttribute("pathLength", "1"); path.style.transitionDelay = (0.25 + i * 0.08) + "s";
      svg.appendChild(path);
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { svg.querySelectorAll("path").forEach(function (p) { p.classList.add("on"); }); }); });
  }
  function setState(s) {
    s = clamp(s, 0, N - 1);
    if (s === state) return;
    var prevArm = state >= 2 ? ARMS[state - 2] : null;
    state = s;
    sec.dataset.state = s;
    var arm = s >= 2 ? ARMS[s - 2] : null;
    if (arm !== prevArm) {
      sats.forEach(function (el) { el.classList.add("out"); });
      var old = sats;
      if (arm) {
        setTimeout(function () {
          if (state - 2 !== ARMS.indexOf(arm)) return;
          buildSats(arm); layout(); setTimeout(layout, 60);
          requestAnimationFrame(function () { sats.forEach(function (el) { el.classList.add("in"); }); });
        }, old.length ? 320 : 0);
      } else setTimeout(function () { if (state < 2) { satsEl.innerHTML = ""; sats = []; } }, 320);
      var dest = { palestras: "decolagem" }[arm];
      more.setAttribute("href", "#" + (dest || "inicio"));
      more.textContent = dest ? (arm === "palestras" ? "Ver os +50 turbinados ↓" : "Ver tudo deste braço ↓") : "";
    }
    layout();
    dots.forEach(function (d, i) { d.classList.toggle("on", i === s - 2); if (i === s - 2) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    nav.querySelector(".an-prev").disabled = s <= 0;
    nav.querySelector(".an-next").disabled = false;
  }
  /* scroll ↔ estado */
  function stateTop(s) { var h = sec.offsetHeight - innerHeight; return sec.offsetTop + (s + 0.5) / N * h; }
  /* navegação por setas, pontos e teclado: cada clique anda um passo na hora (sem esperar a
     rolagem suave alcançar), então vários cliques seguidos avançam vários braços */
  var pending = null, pendT = 0;
  function cur() { return pending !== null && performance.now() - pendT < 1200 ? pending : state; }
  function go(s) {
    if (s >= N) { pending = null; window.scrollTo({ top: sec.offsetTop + sec.offsetHeight, behavior: reduce ? "auto" : "smooth" }); return; }
    s = clamp(s, 0, N - 1);
    pending = s; pendT = performance.now();
    setState(s);
    var near = Math.abs(stateTop(s) - scrollY) < innerHeight * 2.5;
    window.scrollTo({ top: stateTop(s), behavior: reduce || !near ? "auto" : "smooth" });
  }
  cards.forEach(function (el, i) { el.addEventListener("click", function () { go(2 + i); }); });
  dots.forEach(function (d, i) { d.addEventListener("click", function () { go(2 + i); }); });
  nav.querySelector(".an-prev").addEventListener("click", function () { go(cur() - 1); });
  nav.querySelector(".an-next").addEventListener("click", function () { go(cur() + 1); });
  bar.querySelector(".fb-back").addEventListener("click", function () { go(1); });
  document.addEventListener("keydown", function (e) {
    if (!gal.hidden) { if (e.key === "Escape") closeGal(); return; }
    if (e.target.closest("input, textarea, select, [contenteditable]") || e.altKey || e.ctrlKey || e.metaKey) return;
    var r = sec.getBoundingClientRect(); if (r.bottom < innerHeight * 0.5 || r.top > 0) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(cur() - 1); }
  });
  // cards 3D: inclinação
  if (fine && !reduce) cards.forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ty", ((x - 0.5) * 18).toFixed(2) + "deg"); c.style.setProperty("--tx", ((0.5 - y) * 14).toFixed(2) + "deg");
      c.style.setProperty("--sx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--sy", (y * 100).toFixed(1) + "%");
      c.classList.add("on");
    });
    c.addEventListener("pointerleave", function () { c.style.setProperty("--ty", "0deg"); c.style.setProperty("--tx", "0deg"); c.classList.remove("on"); });
  });

  /* ================= pincel: rastro fluido com respingos ================= */
  var ctx = cv.getContext("2d");
  var mask = document.createElement("canvas"), mctx = mask.getContext("2d");
  var layer = document.createElement("canvas"), lctx = layer.getContext("2d");
  var base = new Image(), face = new Image(), ready = 0;
  base.src = "img/astronauta.webp"; face.src = "img/gabriel-hero.webp";
  [base, face].forEach(function (im) { im.onload = function () { if (++ready === 2) { fig.classList.add("ready"); sizeBrush(); } }; });
  var FW = 0, FH = 0, dpr = 1, R = 18, dirty = true, alive = 0;
  function sizeBrush() {
    dpr = Math.min(1.6, window.devicePixelRatio || 1);
    FW = fig.clientWidth; FH = fig.clientHeight;
    [cv, mask, layer].forEach(function (c) { c.width = Math.round(FW * dpr); c.height = Math.round(FH * dpr); });
    mctx.fillStyle = "#fff"; R = Math.max(22, FW * 0.05); dirty = true;
  }
  // aquarela: manchas de contorno irregular que se espalham em camadas translúcidas, como tinta na água
  var blots = [];
  function blot(x, y, r) {
    var pts = 18 + Math.floor(Math.random() * 8), ph = [], k;
    for (k = 0; k < pts; k++) ph.push(0.72 + Math.random() * 0.5);
    blots.push({ x: x, y: y, r: r * (0.75 + Math.random() * 0.5), age: 0, max: 46 + Math.random() * 30, ph: ph, rot: Math.random() * 6.283,
      sx: (Math.random() - 0.5) * 0.35, sy: 0.08 + Math.random() * 0.22 });
    if (blots.length > 160) blots.splice(0, blots.length - 160);
  }
  function wash() {
    // cada mancha cresce devagar, desce um pouco (escorre) e deposita uma camada fina de pigmento
    for (var i = blots.length - 1; i >= 0; i--) {
      var b = blots[i], t = b.age / b.max, rr = b.r * (0.55 + 0.9 * Math.sqrt(t)) * dpr, n = b.ph.length;
      b.x += b.sx; b.y += b.sy;
      mctx.globalAlpha = 0.11 * (1 - t * 0.7);
      mctx.beginPath();
      for (var k = 0; k <= n; k++) {
        var j = k % n, a = b.rot + j / n * 6.283, w = b.ph[j] * (1 + 0.12 * Math.sin(b.age * 0.15 + j));
        var px = b.x * dpr + Math.cos(a) * rr * w, py = b.y * dpr + Math.sin(a) * rr * w;
        if (k === 0) mctx.moveTo(px, py); else {
          var pa = b.rot + (j - 0.5) / n * 6.283, pw = (b.ph[j] + b.ph[(j + n - 1) % n]) / 2 * 1.06;
          mctx.quadraticCurveTo(b.x * dpr + Math.cos(pa) * rr * pw, b.y * dpr + Math.sin(pa) * rr * pw, px, py);
        }
      }
      mctx.closePath(); mctx.fill();
      // borda: pigmento acumulado na margem, típico da aquarela
      if (b.age % 6 === 0) { mctx.globalAlpha = 0.07; mctx.lineWidth = Math.max(1, rr * 0.05); mctx.strokeStyle = "#fff"; mctx.stroke(); }
      // de vez em quando uma gota escapa e abre uma flor
      if (b.age === 8 && Math.random() < 0.35) blot(b.x + (Math.random() - 0.5) * b.r * 2.2, b.y + (Math.random() - 0.2) * b.r * 1.8, b.r * 0.45);
      b.age++;
      if (b.age >= b.max) blots.splice(i, 1);
      dirty = true; alive = 1;
    }
  }
  function dab(x, y) { blot(x, y, R * (0.9 + Math.random() * 0.5)); }
  var tx = null, ty = null, bx = null, by = null, last = 0, inside = false, pvx = 0, pvy = 0, acc = 0;
  fig.addEventListener("pointermove", function (e) {
    var r = fig.getBoundingClientRect(), s = r.width / FW || 1;
    tx = (e.clientX - r.left) / s; ty = (e.clientY - r.top) / s;
    if (bx === null) { bx = tx; by = ty; }
    inside = true; last = performance.now(); hint.classList.add("off");
  });
  fig.addEventListener("pointerleave", function () { inside = false; });
  function brushStep() {
    if (tx !== null) {
      // mola: o pincel acelera e desacelera atrás do ponteiro
      pvx = (pvx + (tx - bx) * 0.22) * 0.62; pvy = (pvy + (ty - by) * 0.22) * 0.62;
      var nx = bx + pvx, ny = by + pvy, dx = nx - bx, dy = ny - by, d = Math.hypot(dx, dy);
      if (d > 0.3) {
        acc += d;
        while (acc > R * 0.5) { acc -= R * 0.5; var f = 1 - acc / Math.max(d, 1); dab(bx + dx * f + (Math.random() - 0.5) * R * 0.5, by + dy * f + (Math.random() - 0.5) * R * 0.5); }
      }
      bx = nx; by = ny;
      if (!inside && d < 0.3) tx = ty = bx = by = null;
    }
    wash();
  }
  var suit = 0;
  function render() {
    if (ready < 2 || !FW) return;
    var st = state >= 1 ? 1 : 0;
    if (Math.abs(st - suit) > 0.001) { suit += (st - suit) * (reduce ? 1 : 0.16); if (Math.abs(st - suit) < 0.01) suit = st; dirty = true; }
    if (alive > 0) {
      // a tinta seca devagar e o capacete volta
      mctx.save(); mctx.globalCompositeOperation = "destination-out"; mctx.globalAlpha = reduce ? 0.06 : 0.02;
      mctx.fillRect(0, 0, mask.width, mask.height); mctx.restore();
      alive -= 0.0035; dirty = true;
      if (alive <= 0) { mctx.clearRect(0, 0, mask.width, mask.height); alive = 0; }
    }
    if (!dirty) return;
    dirty = false;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (suit < 1) { ctx.globalAlpha = 1; ctx.drawImage(base, 0, 0, cv.width, cv.height); }
    if (suit > 0) { ctx.globalAlpha = suit; ctx.drawImage(face, 0, 0, cv.width, cv.height); ctx.globalAlpha = 1; }
    if (alive > 0 && suit < 1) {
      // onde há tinta: o astronauta some (capacete incluído) e aparece o Gabriel
      lctx.globalCompositeOperation = "source-over";
      lctx.clearRect(0, 0, layer.width, layer.height);
      // borda difusa de aquarela
      lctx.filter = "blur(" + Math.round(R * 0.09 * dpr) + "px)";
      lctx.drawImage(mask, 0, 0); lctx.drawImage(mask, 0, 0);
      lctx.filter = "none";
      lctx.globalCompositeOperation = "source-in";
      lctx.drawImage(face, 0, 0, layer.width, layer.height);
      ctx.drawImage(layer, 0, 0);
    }
  }

  /* ================= laço ================= */
  var amx = 0, amy = 0, sax = 0, say = 0, t0 = performance.now(), visible = true;
  if (fine) window.addEventListener("pointermove", function (e) { amx = e.clientX / innerWidth - 0.5; amy = e.clientY / innerHeight - 0.5; }, { passive: true });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(sec);
  function frame(now) {
    requestAnimationFrame(frame);
    var r = sec.getBoundingClientRect(), h = Math.max(1, r.height - innerHeight), p = clamp(-r.top / h, 0, 0.9999);
    var inIntro = r.top <= 1 && r.bottom > innerHeight * 0.6;
    nav.classList.toggle("on", inIntro && state >= 1 && gal.hidden);
    if (!visible) return;
    var ps = Math.floor(p * N);
    if (pending !== null) { if (ps === pending || performance.now() - pendT > 1200) pending = null; else ps = pending; }
    setState(ps);
    var t = (now - t0) / 1000;
    if (!reduce && ready === 2 && now - last > 2800 && state === 0) {
      tx = FW * (0.5 + 0.12 * Math.sin(t * 1.3)); ty = FH * (0.26 + 0.07 * Math.sin(t * 2.3 + 1));
      if (bx === null) { bx = tx; by = ty; }
    }
    brushStep();
    sax += (amx - sax) * 0.06; say += (amy - say) * 0.06;
    cue.style.opacity = state === 0 ? 1 : 0;
    render();
  }
  window.addEventListener("resize", function () { sizeBrush(); layout(); });
  sizeBrush();
  setState(0);
  requestAnimationFrame(frame);
})();
