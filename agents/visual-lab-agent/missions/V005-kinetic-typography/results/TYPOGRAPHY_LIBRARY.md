# Biblioteca experimental de tipografia cinética

Código em `12-visual-lab/infrastructure/V005/src/typography/`. API experimental; não é engine definitiva nem esquema aprovado para v0.2.

## Texto, grupos e layout

- `canonicalText(raw)` preserva a string de origem e retorna uma forma NFC. `graphemes()` usa segmentação Unicode de grafemas; `wordsPreservingWhitespace()` preserva pontuação, espaços e offsets de code units.
- `validateAnimationGroups()` valida partição, ordem e limites de grafemas; também rejeita sequências comuns `fi`, `fl`, `ffi` e `ffl` quando um grupo propõe dividi-las. Isso é um guard de fonte, não um parser OpenType e não prova o mapeamento de glyph clusters.
- `FixedTextLayout` congela origem x, baseline, caixa, alinhamento e envelope de tinta planejado. Não há autofit nem reflow por frame.
- `measureGroupRects()` mede prefixos com Canvas 2D depois da fonte carregar e devolve retângulos com padding. Os valores reais ainda não foram medidos: Canvas e SVG podem divergir e o render está bloqueado.

## Run, máscaras e movimento

`KineticRun` emite um único nó SVG `<text>` para manter shaping da linha. `clipPath` revela a linha inteira ou grupos medidos, sem montar uma letra por nó. A API aceita máscara progressiva, modo palavra/grafema, stagger, opacidade, tracking, escala e posição de baseline. Escalas usam transform em torno da baseline. O texto continua semântico e NFC; máscaras têm bounds fixos.

`motion.ts` oferece easing cúbico, reveal, hold de opacidade, stagger, escala, squash reversível, medidas de retângulos, guard de eixos variáveis e amostragem de baseline cúbica por distância. O movimento de trajetória opera sobre o run rígido e o mantém upright; não tenta distribuir glifos ao longo do path. Não há morph de outlines.

## Fontes e fallback

- Inter **4.1**, pacote oficial em [rsms/inter v4.1](https://github.com/rsms/inter/releases/tag/v4.1), licença [OFL 1.1](https://github.com/rsms/inter/blob/v4.1/LICENSE.txt). Arquivo esperado: `InterVariable.ttf`.
- Source Sans 3 **3.052R**, pacote oficial em [adobe-fonts/source-sans 3.052R](https://github.com/adobe-fonts/source-sans/releases/tag/3.052R), licença [OFL 1.1 com Reserved Font Name “Source”](https://github.com/adobe-fonts/source-sans/blob/3.052R/LICENSE.md). Arquivo esperado: `WOFF2/VAR/SourceSans3VF-Upright.ttf.woff2`.

Versão, origem, license URL e nomes de asset estão em `fonts.lock.json`. Os binários não foram baixados nem commitados. `archiveSha256`, `fontSha256`, cmap, fvar e inspeção de eixos estão nulos/pendentes; nenhum hash ou glyph ID foi inventado. `FontGate` carrega assets locais com `@remotion/fonts`, espera a carga e verifica as faces contra amostra PT-BR. Se o arquivo faltar ou a carga falhar, a renderização cancela; o fallback do sistema é proibido. Ainda falta validar cobertura real, faces/variações e ausência de `.notdef` em navegador autorizado.

## Extensão B02 separada

`b02-extension.ts` lê a fixture original `12-visual-lab/infrastructure/V001/fixtures/B02.json` em teste, mas não a edita. O adapter preserva canvas, duração, seed, palavras, baselines, tamanho, peso, stagger, máscara e string do path. Resolve uma ambiguidade de forma explícita: `VOCÊ` continua um run shaped, upright e rígido; o path SVG é uma baseline absoluta e prevalece sobre a baseline de repouso [200,780] enquanto a palavra viaja. A posição começa no P0 do path no f0 e termina no P3 no f149 por amostragem de comprimento de arco. Palavras revelam em inícios 0/6/12, cada uma em 30 frames. Esta é uma proposta de adapter; não afirma que a fixture original foi executada nem substitui seu estado bloqueado de fonte.

## Fontes técnicas

O carregamento local segue a API oficial `@remotion/fonts` e o `useDelayRender()` para falha assíncrona: [Remotion — Using fonts](https://www.remotion.dev/docs/fonts), [Remotion — delayRender](https://www.remotion.dev/docs/delay-render). O código declara Remotion 4.0.549 conforme a autorização V005. Não foi compilado neste host porque as dependências não foram instaladas.
