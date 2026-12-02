---
name: Prado FC
description: Site oficial do Prado FC, uma página dupla de revista de moda vestida com as cores do clube.
world: "brand-identity-canon-brodovitch-bazaar-spread"
colors:
  noite: "#1a1030"
  noite-profunda: "#120a22"
  roxo: "#4b2e83"
  roxo-claro: "#9b7fd4"
  turquesa: "#00b5b8"
  turquesa-claro: "#5fe3e5"
  branco: "#ffffff"
  texto-2: "#cfc6e6"
  texto-3: "#8e86a3"
  prata: "#a9aeb8"
  fio: "rgb(255 255 255 / 0.14)"
typography:
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "11rem"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0em"
  headline:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "8rem"
    fontWeight: 400
    lineHeight: 0.85
  title:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: "1rem"
    letterSpacing: "0.18em"
  button:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 800
    letterSpacing: "0.08em"
  campanha:
    fontFamily: "Cinzel, serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  strip-gap: "12px"
  gutter-mobile: "16px"
  section-top: "56px"
  resposta-desktop: "64px"
  gutter-desktop: "80px"
components:
  button-primary:
    backgroundColor: "{colors.turquesa}"
    textColor: "{colors.noite}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.turquesa-claro}"
    textColor: "{colors.noite}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.branco}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
    height: "48px"
  button-secondary-hover:
    textColor: "{colors.turquesa-claro}"
  jogo-card:
    backgroundColor: "{colors.noite}"
    textColor: "{colors.branco}"
    rounded: "{rounded.none}"
    height: "136px"
  jogo-card-faixa:
    backgroundColor: "{colors.turquesa}"
    textColor: "{colors.noite}"
    width: "44px"
  jogo-card-faixa-amistoso:
    backgroundColor: "{colors.roxo}"
    textColor: "{colors.branco}"
    width: "44px"
  result-badge:
    textColor: "{colors.noite}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    size: "32px"
  select:
    backgroundColor: "{colors.noite-profunda}"
    textColor: "{colors.branco}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 40px 0 14px"
  header:
    backgroundColor: "{colors.noite-profunda}"
    height: "84px"
---

# Design System: Prado FC

## Overview

**Creative North Star: "A Página Dupla do Bairro"**

O site é uma revista de moda (o spread de Brodovitch na Harper's Bazaar) vestida de Prado. Uma foto posa, a informação responde, e um fio turquesa de 1px faz a dobra entre as duas. A hierarquia vem só do contraste de escala: Anton enorme encostado em rótulos Montserrat minúsculos e espaçados, com muito vazio noite em volta. Nada flutua, nada é arredondado, nada brilha. Os dados do jogo são o conteúdo, e a página muda de estado com o jogo: contagem, "Em andamento", placar.

A superfície é escura e plana (noite e noite-profunda, sem listras e sem gradiente). Fotos entram sempre em duotone roxo, para unificar fotos de celular. Estrutura é feita com fios finos (branco a 14% para dividir, turquesa para marcar), nunca com caixas sombreadas. As divisas do escudo aparecem em exatamente dois papéis: o recorte em V da borda inferior da foto-pose (com a faixa roxa paralela por baixo) e a marca pequena turquesa ao lado dos títulos de seção e do item ativo no menu.

O movimento é editorial e curto: a foto se revela de baixo para cima pelo recorte, o fio se desenha antes da resposta, e entre páginas um fio turquesa varre o topo. Todo movimento declarado no CSS vive dentro de `prefers-reduced-motion: no-preference`.

**Key Characteristics:**
- Página dupla: pose (foto) à esquerda e resposta (dados) à direita no desktop; empilhadas no celular.
- Escala como hierarquia: Anton de 11rem a 1.375rem contra rótulos de 11px.
- Fios de 1px no lugar de cartões, sombras e fundos de seção.
- Cantos retos em tudo.
- Duotone roxo em toda fotografia.
- Turquesa é o único acento ativo; roxo é matéria, não sinal.

## Colors

Uma noite roxa quase preta, um turquesa elétrico como única voz ativa e lilases acinzentados para o texto secundário.

### Primary
- **Turquesa do Escudo** (turquesa): o acento único. Fios de dobra, botão primário, link, placar dos dois-pontos, último dígito da contagem (segundos), faixa da competição no card, selo de vitória, anel de foco e seleção de texto. O texto sobre turquesa é sempre noite.
- **Turquesa Aceso** (turquesa-claro): só estado: hover de botão, link e título de notícia; "Jogo adiado" e "Adiado".

### Secondary
- **Roxo do Uniforme** (roxo): matéria, não sinal. Base do duotone, fundo das capas de notícia e dos retratos, faixa da divisa sob a pose, faixa "Amistoso" no card, cor da barra de rolagem.
- **Lilás de Derrota** (roxo-claro): selo de derrota, barra de gols sofridos, escudo de papel do adversário sem escudo.

### Neutral
- **Noite** (noite): superfície dos cards de jogo; texto sobre turquesa.
- **Noite Profunda** (noite-profunda): fundo da página, cabeçalho, rodapé, menu móvel, campos de seleção, dica do gráfico.
- **Branco** (branco): texto principal e números em Anton.
- **Lilás Claro** (texto-2): texto corrido, datas e locais, rótulos de filtro.
- **Lilás Cinza** (texto-3): metadados, rótulos de contagem, datas de notícia, selo de empate.
- **Prata** (prata): só a frase de campanha da harpia, em Cinzel.
- **Fio** (fio): toda linha divisória, contorno de card, borda de campo e grade do gráfico.

### Named Rules
**The Texto-sobre-Turquesa Rule.** Qualquer texto ou ícone sobre turquesa é noite. Nunca branco.

**The Selo sem Semáforo Rule.** Vitória, empate e derrota são turquesa, texto-3 e roxo-claro. Verde, amarelo e vermelho não existem neste sistema.

**The Roxo é Matéria Rule.** Roxo preenche fotos, capas e a faixa da divisa; não marca estado, link nem destaque. Quem marca é o turquesa.

## Typography

**Display Font:** Anton (com Impact, sans-serif)
**Body Font:** Montserrat 500/600/800 (com system-ui, sans-serif)
**Campaign Font:** Cinzel 600 (com serif), só para "Alguém está de olho."

**Character:** Anton condensado e em caixa alta é a voz do clube no Instagram e carrega todo número, placar e título. Montserrat fica pequena, firme e espaçada, como o crédito de uma revista.

### Hierarchy
- **Display** (Anton 400, 6.5rem no celular / 11rem no desktop, 0.9): o letreiro PRA/DO sobre a pose. Uso único.
- **Headline** (Anton 400, 4.5rem / 8rem, 0.85): títulos de página interna (Jogos, Elenco...), "Jogue com a gente" (3.75rem / 6rem) e o confronto da home (2.75rem / 4.5rem, 0.92).
- **Title** (Anton 400, 2rem / 3rem, 1): títulos de seção com a divisa pequena; números da contagem (2.5rem / 3rem); placar do card (2rem); nome no retrato (1.75rem); títulos de notícia (1.5rem / 2.25rem, 1.05).
- **Body** (Montserrat 500, 1rem / 1.125rem no desktop, 1.5): texto corrido, data e local do jogo. Resumos limitados a 62ch.
- **Label** (Montserrat 600, 0.6875rem, 1rem, 0.18em, caixa alta): rótulos de contagem, datas de notícia, contexto do card, cabeçalhos de tabela, posição do jogador. Rótulo nomeia um dado ao lado ou abaixo dele.
- **Button** (Montserrat 800, 0.875rem, 0.08em, caixa alta): botões. Links de seção usam Montserrat 800 em 0.875rem sem caixa alta.

Todo Anton usa algarismos tabulares, para a contagem e os placares não dançarem.

### Named Rules
**The Escala-é-Hierarquia Rule.** Hierarquia se resolve com o salto de tamanho entre Anton e rótulo, não com peso, cor de fundo ou caixa. Se um nível precisa de destaque, ele cresce.

**The Número-é-Anton Rule.** Todo número que importa (placar, contagem, gols, camisa, artilharia) é Anton.

## Layout

Largura máxima de 1440px centralizada. Margem lateral de 16px no celular e 80px a partir de `md` (768px). A home abre em duas colunas iguais a partir de `lg` (1024px): a pose fica fixa (sticky sob o cabeçalho de 84px, altura de viewport menos o cabeçalho, mínimo 640px) e a resposta centraliza verticalmente com 64px de recuo. No celular a pose ocupa 38svh (mínimo 290px) e a resposta vem abaixo.

Seções começam com um fio no topo e respiram por espaço, não por fundo: 24px a 56px acima, 56px abaixo. A faixa de jogos rola na horizontal com snap ao centro, cards de 84% da largura no celular (máximo 380px) com 12px entre eles, e abre centrada no próximo jogo. Notícias formam um sumário de linhas separadas por fios (miniatura de 96px no celular; data, capa de 220px e título em três colunas no desktop). O elenco é uma grade de retratos 3:4. Estatísticas vivem numa grade de fios (borda direita e inferior em cada módulo).

## Elevation & Depth

O sistema é plano. Profundidade vem de duas camadas tonais (noite-profunda na página, noite nos cards) e de fios de 1px. Não há sombra de repouso em nenhum componente.

### Shadow Vocabulary
- **Pulso do destaque** (`0 0 0 6px rgb(0 181 184 / 0.35)`, animado uma vez): um anel turquesa que pulsa uma vez ao redor do card do próximo jogo, 1.4s depois da entrada. É movimento, não elevação.

### Named Rules
**The Fio-no-Lugar-da-Sombra Rule.** Quando algo precisa se separar do fundo, ganha um contorno de fio (ou turquesa, se for o destaque). Sombra nunca.

## Shapes

Cantos retos em tudo (0px): botões, cards, campos, selos, capas, retratos. As únicas formas não retangulares são do clube: o recorte em V na base da foto-pose (`polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - altura), 0 100%)`, altura de 44px no celular e 72px no desktop) com a faixa roxa paralela 8px abaixo (espessura de 0.28 da altura); a divisa dupla pequena (16×14px, 24×20px em `md`) desenhada como forma preenchida; o escudo de papel roxo-claro para adversário sem escudo; e o losango turquesa de 8px como marcador de lista no corpo da notícia. Setas de link são preenchidas no mesmo peso da divisa.

## Components

### Buttons
Retângulos firmes e silenciosos.
- **Shape:** cantos retos (0px), altura mínima de 48px.
- **Primary:** fundo turquesa, texto noite, Montserrat 800 em caixa alta, 16px × 28px.
- **Hover / Focus:** fundo vira turquesa-claro em 200ms; foco é o contorno global turquesa de 2px com 3px de afastamento.
- **Secondary:** contorno turquesa de 1px, texto branco; no hover contorno e texto turquesa-claro e fundo turquesa a 10%.
- **Links de seção:** texto turquesa Montserrat 800 com a seta preenchida; hover turquesa-claro.

### Cards / Containers
- **Card de jogo:** fundo noite, contorno de fio (turquesa no próximo jogo), cantos retos, altura mínima de 136px. À esquerda, uma faixa de 44px da competição: turquesa com o logo; sem logo, turquesa com o nome em rótulo vertical; amistoso, roxa com "AMISTOSO". Centro: escudos de 48px, rótulo de contexto (turquesa no destaque), placar ou data em Anton, selo de resultado em rótulo.
- **Retrato do elenco:** foto 3:4 em duotone sobre roxo, número da camisa em Anton de 7.5rem / 9rem sangrando na base; abaixo um fio turquesa e o apelido em Anton.
- **Módulo de número:** sem caixa, só fios à direita e abaixo; número em Anton (o destaque cresce e fica turquesa), rótulo abaixo.
- **Estado vazio:** uma frase centralizada entre dois fios.

### Inputs / Fields
- **Select:** fundo noite-profunda, contorno de fio, cantos retos, 48px de altura, chevron turquesa de traço à direita. Hover troca o contorno por turquesa. Rótulo acima em label texto-2.

### Navigation
- **Desktop:** cabeçalho de 84px em noite-profunda com fio na base; escudo e "Prado FC" em Anton à esquerda, links Montserrat 600 de 15px no centro com um traço turquesa de 2px sob o ativo, botão primário à direita.
- **Celular:** cabeçalho de 64px; hambúrguer de três traços (o último turquesa). O menu abre em tela cheia noite-profunda com itens em Anton de 2.25rem separados por fios; o ativo fica turquesa com a divisa pequena à direita.

### Contagem regressiva
Quatro colunas entre dois fios: número em Anton (2.5rem / 3rem), rótulo abaixo. Os segundos são turquesa. Cada valor que muda desliza de cima em 320ms. Ao zerar vira "Em andamento" em turquesa.

### Selo de resultado
Quadrado de 32px com a letra V, E ou D em Anton noite, fundo turquesa, texto-3 ou roxo-claro.

### Pose
Foto (duotone do elenco ou a harpia) recortada em V na base, com a faixa roxa paralela. No desktop é a página esquerda da dupla, separada da resposta por um fio vertical turquesa que se desenha de cima para baixo.

## Do's and Don'ts

### Do:
- **Do** separar com fios de 1px (fio para divisão, turquesa para marcar a dobra ou o destaque).
- **Do** manter cantos retos (0px) em todo elemento novo.
- **Do** passar toda foto pelo duotone roxo (escala de cinza, contraste 110%, roxo a 60% em multiply).
- **Do** usar Anton para todo número e título, e rótulos de 11px a 0.18em para nomear dados.
- **Do** usar a divisa só como recorte da base da pose ou como marca pequena turquesa ao lado de título de seção e item ativo.
- **Do** declarar toda animação dentro de `prefers-reduced-motion: no-preference`, com a curva de saída `cubic-bezier(0.16, 1, 0.3, 1)`.

### Don't:
- **Don't** colocar rótulo-sobrancelha acima de título ou do bloco do jogo; a contagem ou o placar já dizem o que o bloco é.
- **Don't** usar sombra para elevar card, botão ou painel.
- **Don't** usar verde, amarelo ou vermelho para resultado.
- **Don't** pôr texto branco sobre turquesa.
- **Don't** usar listras, gradientes ou fundos de seção coloridos; o fundo é sempre noite.
- **Don't** usar divisas como padrão decorativo, fundo ou separador de seção.
- **Don't** arredondar cantos.
