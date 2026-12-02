# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Em ordem de prioridade (confirmada com o Arthur em 02/12/2026):

1. **Torcida, família e amigos** que chegam pelo link da bio do Instagram (@pradofcbh), no celular, querendo saber o próximo jogo e o último resultado.
2. **Os próprios jogadores**, que entram para ver artilharia, elenco e a própria foto. São os que mais compartilham o site, então elenco e estatísticas merecem capricho acima do que o tráfego sugere.
3. **Patrocinadores** atuais e futuros, que precisam ver um clube sério.
4. **Quem quer jogar no time** ("Jogue com a gente", via WhatsApp).

## Product Purpose

Site oficial do Prado FC, time amador do bairro Prado (Belo Horizonte, MG), fundado em 2026. Joga society (F7) e futsal. Reúne próximos jogos, resultados, estatísticas, elenco e notícias. Sucesso é o torcedor achar o próximo jogo em segundos e o clube parecer "clube grande" para quem vê de fora.

## Positioning

Um time de bairro com presença de clube grande: dados reais da campanha (Champions League da Liga Mineira, Arena Caiçara), mascote própria (a harpia) e identidade coerente com o Instagram do clube.

## Operating Context

- A maioria das visitas é no celular, vinda da bio do Instagram, muitas vezes em 4G.
- O conteúdo é alimentado pelo painel do Supabase; o site revalida a cada 5 minutos (ISR).
- O site é feito pela Forge Software, sem custo para o clube.

## Capabilities and Constraints

- Next.js (App Router) + Tailwind + Supabase, hospedado na Vercel Hobby. Especificação completa em `PRADO_FC_SITE.md`.
- Páginas: Home, Jogos, Estatísticas, Elenco, Notícias, Notícia, 404.
- Só modo escuro. Português do Brasil, datas em `America/Sao_Paulo`.
- Nada de dados fixos no código; estados vazios sempre tratados.
- Seção da mascote controlada por `NEXT_PUBLIC_MASCOTE_ATIVA`.
- Fora do escopo: feed do Instagram, página de jogador, assistências/cartões, modo claro, loja.

## Brand Commitments

Mantidos no redesenho de dezembro/2026 (decisão do Arthur):

- **Paleta**: noite `#1A1030`, noite-profunda `#120A22`, roxo `#4B2E83`, turquesa `#00B5B8`, turquesa-claro `#5FE3E5`, branco, texto-2 `#CFC6E6`, texto-3 `#8E86A3`, prata `#A9AEB8`, roxo-claro `#9B7FD4`.
- **Texto sobre turquesa é sempre `noite`.** Selos V/E/D: turquesa / texto-3 / roxo-claro, nunca verde, amarelo ou vermelho.
- **Escudo** como imagem onde "PRADO FC" aparece em destaque (a fonte do escudo é comercial).
- **Anton** para números e placares (a voz do clube no Instagram).
- **A harpia** (sem nome; nunca inventar um). Frase de campanha: "ALGUÉM ESTÁ DE OLHO."
- Lema: "Foco, garra e amizade". Tom: textos curtos, linguagem do bairro.
- O site pode ter linguagem própria, mais ambiciosa que as artes do Instagram, desde que cor, escudo, Anton e harpia digam "Prado" em menos de um segundo.

## Evidence on Hand

- `public/brand/escudo-prado.png`, `public/brand/forge-logo-branca.png`
- `public/mascote/harpia.webp`, `public/mascote/harpia-olhos-teaser.webp`
- `public/fotos/elenco-amistoso-pb-roxo.webp`
- Escudos de adversários, logos de patrocinadores e da competição no Supabase Storage.
- Fotos dos uniformes em `referencias/uniformes/` (só referência, não entram no site).
- Não há depoimentos, números de público ou imprensa: não inventar.

## Product Principles

1. O próximo jogo é a informação mais importante do site; nunca fica a mais de um gesto de distância.
2. Clube grande na forma, bairro no tom.
3. Rápido no celular antes de bonito no desktop: animação nunca atrasa a informação.
4. Os jogadores são o conteúdo; elenco e estatísticas precisam dar vontade de compartilhar.

## Accessibility & Inclusion

Contraste AA em todo texto. Respeitar `prefers-reduced-motion`. Imagens decorativas com `aria-hidden`.
