/* Conteúdo editável do site.
   FOTOS: salve a foto de cada palestrante em img/palestrantes/ (retrato, de preferência 800×1000)
   e preencha "foto" com o nome do arquivo, como sugerido no comentário de cada linha (ex.: foto: "icaro-gaspar.jpg").
   Enquanto "foto" estiver vazio, o card mostra as iniciais e nenhuma imagem é buscada.
   SLIDES: para trocar uma maquete por um slide real, exporte o slide como imagem 16:9
   (ex.: 1920×1080) em img/slides/ e preencha "img" no item correspondente. */
window.BRITTO = {
  palestrantes: [
    { top: true, nome: "Ícaro Gaspar", papel: "CEO All In Consultoria · Mentor All In Club", palestra: "All In Faixa Preta", foto: "icaro-gaspar.jpg" },
    { top: true, nome: "Djalma Neto", papel: "Founder Sushi Ponta Negra, Joya Sushi e Mori Izakaya", palestra: "História e bastidores do Sushi Ponta Negra", foto: "djalma-neto.jpg" },
    { top: true, nome: "Luiz Eduardo Leal", papel: "Diretor RUMO MKT e FCDL Amazonas", palestra: "IA gera vendas e eu posso provar", foto: "luiz-eduardo-leal.jpg" },
    { nome: "Jacqueline Guedes", papel: "Founder ENPOWER Palestras de Sucesso e Clube das CEOs", foto: "jacqueline-guedes.jpg" },
    { top: true, nome: "Rafael Amorim", papel: "CSO Pará Cabos · Host Wow Cast", foto: "rafael-amorim.jpg" },
    { top: true, nome: "Ricardo Feitoza", papel: "Founder Mr. Feitoza Barbearia · Mentor GDV", foto: "ricardo-feitoza.jpg" },
    { top: true, nome: "Marcus Evangelista", papel: "CEO Exithus Consultoria e Build Atlas", palestra: "Domine as redes sociais e venda mais", foto: "marcus-evangelista.jpg" },
    { top: true, nome: "Luis Cunha", papel: "CSO All In Consultoria · Mentor All In Club", foto: "luis-cunha.jpg" },
    { top: true, nome: "Roberta Gaspar", papel: "Mentora All In Club", foto: "roberta-gaspar.jpg" },
    { nome: "Rodrigo Omena", papel: "Advogado trabalhista · A Nova Advocacia", palestra: "A Nova Advocacia: quem não vende, desaparece", foto: "rodrigo-omena.jpg" },
    { nome: "Dra. Alana Oliveira", papel: "Harmonização facial · Clínica Alana Oliveira", foto: "alana-oliveira.jpg" },
    { top: true, nome: "Morgana Leal", papel: "Estrategista de marca pessoal", foto: "morgana-leal.jpg" },
    { top: true, nome: "Alberto Martin", papel: "Linguagem de Influência", foto: "alberto-martin.jpg" },
    { nome: "Blenda Abrahão", papel: "Expert BRITTO*", foto: "blenda-abrahao.jpg" },
    { nome: "Fábio Castello", papel: "Fundador VX Consultoria", foto: "fabio-castello.jpg" },
    { nome: "Antônio Lúcio", papel: "Sócio MLP Law Advocacia", foto: "antonio-lucio.jpg" },
    { nome: "Jorge Henrique", papel: "Sócio MLP Law Advocacia", foto: "jorge-henrique.jpg" },
    { nome: "Wanderleia Perdigão", papel: "JAN PRO", foto: "wanderleia-perdigao.jpg" },
    { top: true, nome: "Robin Rodriguez", papel: "La Vaca Negra", foto: "robin-rodriguez.jpg" },
    { nome: "Fabio Wesen", papel: "Critério Energia Solar", foto: "fabio-wesen.jpg" },
    { nome: "Jordhan Dias", papel: "Critério Energia Solar", foto: "jordhan-dias.jpg" },
    { top: true, nome: "Dr. Angelo Pagotto", papel: "Médico · Avaliação Metabólica 360°", foto: "angelo-pagotto.jpg" },
    { nome: "Levi Xavier", papel: "ALL IN Consultoria", foto: "levi-xavier.jpg" },
    { nome: "Ivan Vidinha", papel: "+Proteção · Segurança contra incêndio", foto: "ivan-vidinha.jpg" },
    { nome: "Tiago Paolilo Borges", papel: "CEO RSM Saúde · Vivaxon", foto: "tiago-paolilo.jpg" },
    { nome: "Allan Tedesco", papel: "Sócio e COO · Vivaxon", foto: "allan-tedesco.jpg" },
    { nome: "Lorena Santarém", papel: "KNN Idiomas", foto: "lorena-santarem.jpg" },
    { top: true, nome: "Tetê Gomes", papel: "TT Ateliê Sucré", foto: "tete-gomes.jpg" },
    { nome: "Felipe Carvalho", papel: "Diretor executivo · Editora Way Maker", foto: "waymaker-logo.jpg" },
    { nome: "Raquel Cabral", papel: "Founder VÍDERA", foto: "raquel-cabral.jpg" },
    { nome: "Ana Vitória", papel: "Founder VÍDERA", foto: "ana-vitoria.jpg" },
    { nome: "Manu Rodrigues", papel: "Manu Spa & Bronze", foto: "manu-rodrigues.jpg" },
    { nome: "Felipe Carvalho", papel: "Carvalho Veículos", foto: "carvalho-veiculos-logo.jpg" },
    { nome: "Dra. Raquel Barbosa", papel: "Fonoaudióloga · Especialista em voz", foto: "raquel-barbosa.jpg" },
    { nome: "Associação Belarte", papel: "Belas Artes do Amazonas", foto: "" },
    { nome: "Alencar Gregório", papel: "Diretor administrativo · Denizard Rivail", foto: "denizard-logo.jpg" },
    { nome: "Lívia Serqueira", papel: "Diretora · Denizard Rivail", foto: "livia-serqueira.jpg" },
    { top: true, nome: "Tetsuo Takeno", papel: "Chef · Suysei", foto: "tetsuo-takeno.jpg" },
    { nome: "Luana Dávila", papel: "LD Comunicação · Assessoria de Imprensa", foto: "luana-davila.jpg" },
    { top: true, nome: "Dra. Marina Pagotto", papel: "Médica · AnMar Lovers", foto: "marina-pagotto.jpg" },
    { top: true, nome: "Deucilene Carvalho", papel: "Farmácia Artesã", foto: "deucilene-carvalho.jpg" },
    { nome: "Elizangela Hiroiaque", papel: "Gestora · Supermercados Yroyak", foto: "yroyak-logo.jpg" },
    { nome: "Marcelo Marcene", papel: "Líder internacional Hinode", foto: "marcelo-marcene.jpg" },
    { top: true, nome: "Chef João Batista", papel: "Liora", foto: "joao-batista.jpg" },
    { nome: "José de Freitas", papel: "JF Clinic · Palestra Dor vs. Performance", foto: "jose-de-freitas.jpg" },
    { nome: "Igor Mikki", papel: "CEO Miki's Daiippo", foto: "igor-mikki.jpg" },
    { nome: "Adriana Verão", papel: "Arquiteta · Fast Frame Manaus · K Verão", foto: "adriana-verao.jpg" },
    { nome: "Encontro da Fé Reformada", papel: "EFR Jovem · IPCN", foto: "efr-jovem.jpg" },
    { nome: "Workshop Trilateral", papel: "UEA · Universidade do Estado do Amazonas", foto: "uea-logo.jpg" },
    { nome: "Patricia", papel: "Prarquivar · Organização de Arquivos", foto: "prarquivar-logo.jpg" },
    { nome: "EmPower Palestras de Sucesso", papel: "Formação de palestrantes", foto: "empower-logo.jpg" },
    { top: true, nome: "Angel Davis", papel: "Barbeiro · Método PDV, Performance de Verdade", foto: "angel.jpg" },
  ],

  /* "tema" escolhe a maquete desenhada em css/style.css (.sl-<tema>) */
  slides: [
    { cliente: "Rodrigo Omena", titulo: "O advogado que não vende está desaparecido", tema: "crime", img: "" },
    { cliente: "Grupo Gerber · 25 anos", titulo: "Abertura De Volta para o Futuro", tema: "futuro", img: "" },
    { cliente: "Luiz Eduardo Leal", titulo: "IA gera vendas e eu posso provar", tema: "ia", img: "" },
    { cliente: "Ícaro Gaspar", titulo: "All In Faixa Preta", tema: "faixa", img: "" },
    { cliente: "Djalma Neto", titulo: "História e bastidores do Sushi Ponta Negra", tema: "sushi", img: "" },
    { cliente: "Marcus Evangelista", titulo: "Domine as redes sociais e venda mais", tema: "redes", img: "" },
    { cliente: "Medprev Manaus", titulo: "Pitch para franqueado", tema: "pitch", img: "" }
  ]
};
