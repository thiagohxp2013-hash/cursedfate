# Molduras guardadas (30/12/2026)
Fora do jogo a pedido do Thiago. O jogo usa as molduras antigas.

| Versão | Código | Imagens | Commit |
|---|---|---|---|
| Anel antigo + símbolos (ficou no ar por pouco tempo) | codigo/com-anel-antigo.js | imagens/com-anel-antigo/ | feaf90d (main) |
| Anel de metal (a primeira) | codigo/anel-de-metal.js | imagens/anel-de-metal/ | 74f96d0 |
| Anel de metal nas gerais | codigo/anel-de-metal-gerais.js | imagens/grade-gerais-anel-de-metal.png | sem commit |
| Anel antigo + joias | codigo/com-joias.js | imagens/grade-com-joias.png | 3b1e48b |

## Como recolocar
1. Em `index.html` e `game-exe.html`, troque a função `charFrameCSS` inteira pelo conteúdo do arquivo escolhido.
2. Suba juntos: `cf-vNNN` (sw.js), `window.CF_BUILD` (index.html e game-exe.html) e `BUILD` (atividade.js).
3. Publique só com ordem do Thiago.

## Como são feitas
- `CFR` (no jogo) dá o anel de cada personagem: cores, brilho e animação.
- Com anel antigo: o anel é o CSS de sempre; `FSIM` dá [cor, brasão, enfeite lateral]; `FI` tem os desenhos dos símbolos.
- Anel de metal: SVG em camadas (contorno, metal em degradê, textura, enfeites, brasão); tabela `FR`.
- Anel de metal nas gerais: tabela `GF`. Precisa também que `frameSVG` aceite a tabela como 3º parâmetro e cores próprias no 9º campo, e que `charFrameCSS` vire `molduraCSS(id,f,pl)`, com seletor `.avatar.<id>`.
- Personagem novo (ex.: Zoe) precisa de uma linha na tabela da versão escolhida.
