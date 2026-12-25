# BRITTO* GROUP — site interativo

Site estático (HTML + CSS + JS puro, sem build e sem dependências), baseado no artefato da BRITTO* Experts.

## Identidade visual

Segue o *Guia de Identidade Visual BRITTO\* GROUP, vol. 02*:

- Paleta: Limão BRITTO\* `#D7E44B` (em degradê a partir de `#8EB85A`), Carvão `#11130F`, Porcelana `#F4F6F0`, Verde profundo `#26392B`, Névoa verde `#E3EBCB`. Tokens no topo de `css/style.css`.
- Tipografia: Sora 600/700 em títulos e chamadas, Manrope 400/500 em textos e rótulos.
- Logo e símbolo em `img/brand/`, extraídos em vetor do próprio guia (principal GROUP, EXPERTS, compacta e asterisco, nas versões limão e clara). Não redigitar a logo com fonte.
- O site se apresenta como **BRITTO\* Experts**, uma empresa BRITTO\* GROUP, como define o guia.
- Imagem de compartilhamento (WhatsApp, Instagram etc.): `img/brand/og-image.jpg`. As etiquetas `og:*` no `index.html` apontam para o endereço do GitHub Pages; troque quando houver domínio próprio.
- Imagens 3D do asterisco (`img/brand/asterisco-*.jpg`) vêm do guia.

## Abertura em 3D (scroll)

`js/stage.js` desenha em `<canvas>` uma cena em perspectiva controlada pelo scroll:

1. **Plateia cheia** vista do palco, com feixes de luz e celulares acesos.
2. A **câmera recua**, atravessa o palestrante e revela a **silhueta escrita VOCÊ** sob o foco de luz.
3. **Atrás dele**, pendurada sobre a plateia, surge a frase **NÃO DESPERDICE O POTENCIAL DA SUA PRÓXIMA APRESENTAÇÃO.** e a plateia se agita.

O mouse move levemente a câmera (parallax). Respeita `prefers-reduced-motion`.

## Palestrantes (logo após a abertura)

Trilho horizontal que anda com o scroll no desktop (no celular, deslize para o lado). Os cards giram de leve e endireitam no centro; no hover a foto ganha cor.

**Fotos:** salve cada foto em `img/palestrantes/` (retrato, ~800×1000) e preencha o campo `foto` da pessoa em `js/data.js` com o nome do arquivo (o nome sugerido está no comentário de cada linha, ex.: `icaro-gaspar.jpg`). Com `foto` vazio, o card mostra as iniciais e nenhuma imagem é buscada.

## Apresentações (MacBook 3D)

Ao rolar, um MacBook entra girando e abre a tampa com um brilho verde atrás, liga com a logo BRITTO* e passa as apresentações. Os slides atuais são maquetes em HTML dos projetos reais. Para usar os slides de verdade, exporte cada um como imagem 16:9 em `img/slides/` e preencha o campo `img` em `js/data.js`.

## Quem é Gabriel Brito

Retrato que acende com um foco de luz conforme a seção entra na tela, com o nome correndo em letras gigantes ao fundo. Retrato em `img/gabriel-brito.jpg` (800×1000) e faixa de fotos "Em cena" em `img/gabriel/`, que desliza com o scroll. O texto fica em `index.html`, na seção `id="gabriel"`.

## Método C.N.V. (scroll)

`js/flow.js`: uma ideia feita de partículas viaja pela tela, absorve palavras do repertório (Conteúdo), vira um roteiro (Narrativa), depois um slide (Visual) e por fim a silhueta de quem apresenta, brilhando. O texto ao lado acompanha a mentoria ativa.

## Para cada tipo de palco

Quatro painéis com cenas animadas em CSS (palestra, pitch, abertura/convenção, espetáculo). O painel em foco se abre no hover, no clique ou no teclado.

## Animações no resto da página

- Revelação no scroll (títulos palavra por palavra, cards em cascata, contadores).
- Cards com inclinação 3D e luz que segue o mouse; botões magnéticos.
- Linhas de palestras com preenchimento verde no hover; iniciais que giram.
- Barra de progresso, header que se esconde ao rolar, menu que marca a seção atual.

## Propostas

`proposta/otorhinus/` é a proposta interativa do rebranding do ecossistema Otorhinus (Dr. Jandrio Campos, Dra. Mônica Pinheiro e Otorhinus Manaus). A página segue o Guia de Identidade Visual BRITTO* GROUP (vol. 02): paleta Limão, Carvão, Porcelana, Verde profundo e Névoa verde, Sora + Manrope, logo vetorial em `img/britto-group.svg` e fundos tirados dos renders do guia em `img/`. CSS e JS ficam no próprio `index.html`. Abra em `/proposta/otorhinus/`. Ela não aparece em buscadores (`noindex`).

`proposta/cynthia/` é a proposta de marketing para saúde da Dra. Cynthia Cardoso, no mesmo padrão visual. Foi pensada primeiro para o celular: cartões em trilho deslizável, barra fixa com o preço e o botão de WhatsApp, e investimento de R$ 5.278,97/mês, com a seção "Investimento, não custo". Abra em `/proposta/cynthia/`.

`proposta/waymaker/` é a proposta de realidade aumentada da Editora WayMaker, no mesmo padrão: 6 blocos, sem abas, com um livro em CSS que ganha vida (demonstração de abrir, apontar a câmera e ver o 3D saltar) e um seletor de pacotes (1 a 20 experiências) que mostra o total, o valor por experiência e a economia sobre o avulso. Abra em `/proposta/waymaker/`.

`proposta/milevinte/` é a proposta de identidade corporativa da Mil & Vinte Logística, no mesmo padrão: 7 blocos sem abas, com a rede de pontos de contato na abertura, a logo atual deles, um caminhão da marca rodando pela cidade, as 4 semanas, as 6 frentes de entrega, a ancoragem R$ 28.000 → R$ 10.000 (10x R$ 1.000) e o Guardião da Marca. Abra em `/proposta/milevinte/`.

## Portfólio

`portfolio/` é o portfólio de eventos da BRITTO* GROUP: abre com os vídeos dos eventos (ALL IN Hub, São Paulo e Arena da Amazônia, tocados pelo player do Google Drive; cada arquivo precisa estar como "qualquer pessoa com o link"), seguidos de marcas com página no ar (a captura rola no hover e, nas que têm, abre as aplicações), campanhas, palestras com os slides num visualizador, experts e sites e sistemas, com filtros por categoria. Os dados ficam no próprio `index.html` (listas `EVENTOS`, `MARCAS`, `CAMPS`, `DECKS`, `EXPERTS`, `SYS`) e as imagens vêm de `img/`. O menu do site tem o link **Portfólio**.

## Rodar localmente

```bash
npx http-server -p 8080   # ou qualquer servidor estático
```

Abra `http://localhost:8080`. Para publicar, basta subir a pasta em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel).

## Portal giratório (Marcas e Design & Motion)

`js/portal.js` transforma cada `[data-portal]` num anel 3D de janelas de navegador. Gira sozinho, com o scroll, ao arrastar e pelas setas; a janela da frente rola a captura da página (`img/marcas/page-*.webp`, 720px de largura). Clique na da frente abre o link; nas outras, traz para a frente. Sem JS, vira a grade normal.
