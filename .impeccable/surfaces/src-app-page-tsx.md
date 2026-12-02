---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Home (`/`)

Mode: Persuade. Visitor: torcida vinda da bio do Instagram, no celular. Ação: saber o próximo jogo (e ver o último resultado); secundária: "Jogue com a gente" (WhatsApp).
Constraints: PRODUCT.md brand commitments; contagem com segundos até zerar, depois "EM ANDAMENTO"; mascote via NEXT_PUBLIC_MASCOTE_ATIVA; animações leves, todas desligam com prefers-reduced-motion.

## Direction contract

THESIS: A home é uma página dupla de revista: a foto "posa" e o próximo jogo "responde", separados por um fio turquesa que faz a dobra. Recusa o hero dividido com cartão roxo e as seções empilhadas de cartões iguais.

OWN-WORLD: Fundo noite/noite-profunda, sem listras; foto em duotone roxo; Anton gigante contra rótulos Montserrat minúsculos e espaçados; fios finos (1px) turquesa e branco/15%; muito vazio. Divisas só como recorte da borda inferior da foto (pontas inteiras) e marca pequena turquesa nos rótulos. Cartões de jogo escuros com contorno fino e faixa da competição à esquerda (turquesa com logo; sem logo, turquesa com nome; amistoso, roxa com "AMISTOSO").

STORY: Em um segundo: é o Prado, e o próximo jogo é contra X, em tal dia e hora, faltando tanto. Rolando: o último resultado e a agenda na faixa de jogos, notícias como sumário, os patrocinadores como créditos da edição e o convite "Jogue com a gente".

FIRST VIEWPORT: Celular: pose (foto do elenco ou harpia) ~45% da altura com PRA/DO em Anton enorme e a borda inferior recortada em divisas; fio turquesa; escudos Prado × adversário, confronto, data/hora, local · rodada · competição e contagem D/H/M/S (sem rótulo-sobrancelha: a contagem ou o placar já dizem se é o próximo jogo ou o último). Desktop 1440: página esquerda = foto em altura total; dobra vertical turquesa; página direita = resposta. Ação primária: o próprio próximo jogo e a faixa de jogos logo abaixo.

FORM: Revista de Moda (Brodovitch/Bazaar spread fundido ao Prado), carta sorteada da rodada "bolder" 1, com a faixa de cartões de jogo emprestada do Cartaz Recortado por escolha do usuário. seed:bf00902ba4d739c1. Raises: hierarquia só por contraste de escala; a página muda de estado com o jogo. Signature motion: a foto se revela pelo recorte da divisa, o fio se desenha antes da resposta; transição única entre páginas é o fio varrendo.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
