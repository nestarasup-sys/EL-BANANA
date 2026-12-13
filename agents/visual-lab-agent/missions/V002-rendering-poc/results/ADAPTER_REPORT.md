# V002 — Relatório do adapter B01

## Pergunta e controle

Pergunta: uma função pura `frameIndex → estado geométrico` pode representar a fixture B01 de forma reprodutível, separada de renderer e encoder? Controle: fixture imutável B01, seed 709 (sem sorteio na geometria), frames inteiros 0–149, curva `u=f/149`, `e=3u²−2u³`, target de saída 640×360 a 30 fps. Resultado limitado: os testes confirmam os estados determinísticos do código autoral neste runtime. Não há inferência de render.

## Especificação comum fixada para este PoC

- Input: bytes `12-visual-lab/infrastructure/V001/fixtures/B01.json`, SHA-256 `516fbe7ee7e20f43d96082b53c4e64959126da23d5a9bb4fb2632648eb7b88de`, sem escrita/modificação.
- Coordenadas de origem 1920×1080; SVG define dimensões externas 640×360 e viewBox original, equivalente a escala 1/3.
- Normalização `u=f/149`, easing cúbico smoothstep da fixture. Parallax, reveal e morph usam `e(u)`; offsets finais permanecem −60/120/240 unidades da fixture antes de escala.
- Morf: um segmento cúbico, interpolação pareada dos 8 valores `from`→`to` por `e(u)`.
- Stroke: path original, `pathLength=1`; reveal contínuo 0→1 por dash offset.
- Personagem: a fixture fornece três âncoras. O PoC desenha uma polyline estática ligando shoulder/elbow/wrist com nós circulares. A fixture não fornece curva temporal das juntas; não foi inventada pose variável.
- Parallax shape “circles_and_curves” não especifica geometria. O adapter escolhe centros `(360+510*i, (220,540,850)[i])`, raios `(105,155,205)[i]` e curvas Bézier codificadas no adapter. Esses valores são decisões autorais provisórias, não medidos nem validados visualmente.
- Fundo/paleta vêm da fixture. Sem fontes, texto, imagens, vídeo, áudio, CSS temporal, relógio ou RNG.

## Implementação

`12-visual-lab/infrastructure/V002/b01_state.py` contém loader com checks B01, função pura `frame_state`, serializador SVG e verificação XML estrutural. Módulos usam somente stdlib. HTML/Canvas + Playwright e Remotion não foram implementados como adapters executáveis porque o gate de execução está bloqueado; duas propostas executáveis agora correriam o risco de dar falsa impressão de validação/licença. R001 classifica o backend como stack a construir, não uma engine pronta.

## Diferenças e decisão

Este artefato cobre geração determinística de estado/SVG-fonte e não cobre rasterização, screenshots, PNG, pipeline de 150 frames, FFmpeg, MP4, ffprobe ou equivalência cross-engine. SVG como texto não é preview visual. Recomendação para V002 retomada: usar o mesmo adapter geométrico dentro de um runner isolado efêmero; instalar Playwright/Chromium em fase com egress allowlisted, validar lock/hash/licenças; render offline; FFmpeg somente depois da revisão do build/codec. Remotion depende de desbloqueio legal e de segurança independente.
