# Protocolo proposto para G2 — E01/E02/E06

O pesquisador R001 deve refinar este protocolo, não apresentar resultados hipotéticos como executados. Usar mesmos requisitos e entradas autorais; documentar diferenças inevitáveis.

## Ambiente e controle
Linux/runner equivalente, registrar CPU, RAM, GPU, OS, runtime, browser, fontes, encoder, commit, dependências fixadas, comandos, seed e concorrência. Comparar CPU e GPU separadamente; não misturar hardware. Resolução 1920×1080, 30 fps, seed 709 como padrão provisório. Para smoke test, 640×360 permitido, sem extrapolar performance.

## Casos equivalentes
B01: 5s/150 frames, ilustração 2D SVG com três camadas, parallax, stroke reveal e morph.
B02: 5s/150 frames, tipografia com acentos PT-BR, três palavras, reveal por máscara, stagger e texto em trajetória.
B03: 5s/150 frames, formas e partículas determinísticas (100/1000/5000), onda e gráfico com dados sintéticos.
B04: 10s/300 frames, três planos, corte seco e transição com overlap controlado, áudio sintetizado opcional, sincronia.
B05: 60s/1800 frames, 25 planos; somente após casos anteriores e gate de viabilidade.

## Medição
3 execuções frias e 3 quentes por caso e candidato quando viável; controlar cache, concorrência e ambiente. Registrar tempo de setup/bundle, render, encode, total, ms/frame, p95 quando houver amostras suficientes, pico RSS, tamanho de saída, erros, complexidade de código e dependências. Medir hashes de frames decodificados em ambiente fixo; separar diferenças de encoding das diferenças visuais. Verificar contagem e duração via ffprobe. Capturar início/meio/fim, transições e preview em movimento. Usar rubrica visual sem confundir avaliação artística com desempenho.

## Artefatos
Manifesto de ambiente, comandos reproduzíveis, logs sem segredo, métricas CSV/JSON, contact sheets, PNGs e MP4 autorais, hashes e relatório. Em Actions, armazenamento temporário com retenção explícita e links de run/artifact; conservar resumo e manifestos no Git. Usar limites de tempo, tamanho e concorrência. Propor workflow para G2; não alterar CI nesta missão.

## Critérios prévios
Obrigatórios: controle exato de frames, suporte plausível a três famílias (nativo ou composição), exportação MP4, execução reproduzível e licença compatível. Detalhar orçamento de desempenho após coleta de baseline, sem inventar limiar arbitrário. Avaliar qualidade equivalente antes de comparar tempo. Se candidato não reproduzir cena, registrar razão e alternativa; não eliminar silenciosamente.
