# Decisões de design: Prado FC

> Decisões combinadas com o Arthur em 12/11/2026, numa sessão de perguntas e respostas sobre o `PRADO_FC_SITE.md`.
> **A fonte da verdade é sempre o `PRADO_FC_SITE.md`.** Este arquivo só registra o que o documento deixava em aberto.

## Ferramenta

- O design é feito no **FigCraft** (github.com/storytold/figcraft), não no Figma. Ele é open source e gratuito.
- O Arthur abre o app com `figcraft --control 7979`, e o Claude se conecta pelo MCP `figcraft-app` (`figcraft-cli mcp --attach 7979`, registrado no escopo de usuário). Assim o Arthur vê as mudanças acontecendo.
- O arquivo é novo, chamado **"Prado FC — Site"**, com as páginas **Tokens**, **Componentes** e **Telas**.
- Se faltar alguma informação no MD, o Arthur pode mandar a identidade visual do Prado como complemento.

## Aprovação em 3 etapas

1. Tokens (cores e tipografia) e biblioteca de componentes → **parar e pedir aprovação**.
2. Home mobile, que define a linguagem visual → **parar e pedir aprovação**.
3. As demais telas (desktop 1440 px e mobile 390 px) → **parar e pedir aprovação** antes de qualquer código.

## Referências de qualidade

- A skill `styles.refero.design` não está instalada; o trabalho segue sem ela.
- Usar como referência o site do Cavalry FC e a skill **frontend-design** da Anthropic, sempre abaixo das regras e da identidade do Prado.

## Fontes

- Anton, Montserrat e Cinzel estão instaladas no Windows do Arthur.

## Decisões por tela e componente

| Tema | Decisão |
|---|---|
| Próximo jogo | Ainda não há data, horário nem adversário da Rodada 2. No design, usar um **jogo de exemplo** (só no Figma) para desenhar o card do próximo jogo e a contagem regressiva. O Arthur passa os dados reais depois. |
| Hero (desktop) | **Dividido**: texto e card do próximo jogo à esquerda; imagem (harpia ou foto do elenco, ambas verticais) à direita, esvaindo no fundo `noite`. |
| Hero (mobile) | Imagem em cima e card do próximo jogo sobreposto embaixo. |
| Header | Escudo pequeno com "PRADO FC" em Anton ao lado. Itens: Home, Jogos, Estatísticas, Elenco, Notícias. Botão turquesa "Jogue com a gente"; no mobile, ele vai para dentro do menu. |
| Jogos | **Seções empilhadas** (não abas): Próximos primeiro, Resultados abaixo, como no Cavalry. |
| Elenco: agrupamento | Pela **primeira posição** do campo `posicao`, em ordem fixa: Goleiros → Fixos → Alas → Meias → Pivôs → **Comissão técnica**. O card mostra a posição completa (ex.: "Ala/Pivô"). Com o seed atual: Goleiros (2), Fixos (5), Alas (3), Meias (2), Pivôs (2), Comissão técnica (1). |
| Elenco: card sem foto | **Escudo em marca-d'água** com o número grande em Anton por cima (não usar silhueta). |
| Elenco: técnico | Felipe Trigueiro (Técnico, sem número) fica no grupo "Comissão técnica", com o mesmo card, sem número e só com o escudo. |
| Uniformes | As fotos de `referencias/uniformes/` servem só como referência visual; não entram no site. |

## Redesign "Revista de Moda" (02/12/2026)

> Combinado com o Arthur numa sessão de perguntas e respostas (skills impeccable e grilling). **Substitui** as linhas de Hero (desktop e mobile) acima; o resto continua valendo. O contrato da direção está em `.impeccable/surfaces/src-app-page-tsx.md` e o produto em `PRODUCT.md`.

| Tema | Decisão |
|---|---|
| Objetivo | Site mais moderno e chamativo, com animações, mantendo todas as funções e as cores. Não pode ficar corporativo nem com cara de template de startup; tem que manter o jeito de bairro. |
| Direção | **Revista de Moda** (página dupla estilo Brodovitch/Bazaar): a foto "posa", o conteúdo "responde" e um fio turquesa faz a dobra. Os cards de jogos vêm emprestados da direção "Cartaz Recortado" (referência: site do Bayern de Munique). |
| Fundo | `noite`/`noite-profunda` liso. Sem listras diagonais e sem divisas de fundo. |
| Divisas | Sempre formas preenchidas com as pontas inteiras (as exportadas do FigCraft vinham cortadas). Usadas só em dois lugares: o recorte da borda de baixo da foto (com uma faixa roxa paralela) e a marca pequena turquesa nos títulos de seção. |
| Hero (home) | Mobile: foto em cima (~38% da tela) com PRA/DO em Anton enorme e recorte em divisas; abaixo, "Próximo jogo", escudos Prado × adversário, data, local e contagem. Desktop: foto à esquerda em altura total, dobra vertical turquesa, resposta à direita. |
| Próximo jogo | Mostra os dois escudos (como no site do Bayern). Contagem com dias, horas, minutos e **segundos**; ao zerar vira **"Em andamento"**. |
| Cards de jogo | Escuros, contorno fino, faixa da competição à esquerda: **turquesa com a logo** do campeonato (subida no Supabase); sem logo, turquesa com o nome; **amistoso, faixa roxa escrito "AMISTOSO"**. O próximo jogo tem borda turquesa pulsando. |
| Agenda (home) | Faixa horizontal com os 2 últimos resultados e os próximos jogos, centrada no próximo. |
| Notícias | Lista estilo sumário de revista (capa, data, título em Anton, resumo), não grade de cartões. |
| Estatísticas | Números numa grade de fios, aproveitamento em destaque turquesa; os números contam de 0 ao entrar na tela. |
| Elenco | Retrato 3:4 em duotone com o número gigante na base; sem foto, escudo em marca-d'água. |
| Patrocinadores | Continuam, como "créditos" da edição ("Quem joga com a gente"). No hover, a logo **aumenta 1.3×**. O "Powered by Forge" continua no rodapé. |
| Cantos | Retos em botões, cards e imagens (sem arredondamento). |
| Animações | Só CSS, leves, e todas desligam com "reduzir movimento": foto revelada pelo recorte, fio que se desenha, letras do PRA/DO, linha turquesa que varre o topo na troca de página. |
