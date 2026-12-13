# E01/E02/E06 — protocolo G2 proposto, não executado
Gate: autorização do orquestrador antes de executar. Nenhum smoke/benchmark neste G1. Sem pagamento ou alteração de workflows. Fontes EVD-003–009,016–020,024–028,030–049,056–060.

## Ambiente, entradas e orçamento
Linux runner isolado, CPU-only baseline e GPU separado; fixar OS image digest, CPU modelo/threads, RAM, GPU vendor/driver/renderer, disk, Node/Python, browser revision, ffmpeg build, font file hash/license, lockfiles e commit. Registrar UTC, seed 709, resolução 1920×1080, DPR=1, 30 fps CFR, sRGB, alpha/background fixos, codec/pixel format e concorrência 1 primeiro, depois 2/4 se memória permitir. Para fumaça 640×360 sem extrapolação. Antes de rodar, estimar espaço: 1920×1080×4 = 8.294.400 bytes/frame RGBA sem compressão; 1800 ≈14,93 GB por sequência, sem overhead. PNG tamanho desconhecido; limitar disco e apagar somente scratch descartável após checksums. Proposta de limite operacional (não performance gate): 15 min por tentativa curta, 2 workers até baseline, interromper em 80% RAM/disco e preservar logs; ajustar pelo orquestrador. Nenhum recurso pago; B05 só após G2 parcial. Repetições 3 frias (novo processo/cache de projeto limpo; OS cache registrado) e 3 quentes (mesmo bundle, processo reutilizável quando suportado), registrar diferenças inevitáveis. Nunca comparar cache quente de um com frio do outro. 
Fixtures autorais: gerar JSON neutro com funções de movimento e coordenadas; hash de inputs. B01–B03 150 frames cada. Definir u=f/149, easing e(u)=3u²−2u³; unidades em px e valores fixados. 
- B01: fundo #101820, três camadas de círculos/curvas e personagem de 3 juntas; parallax x=(−60,120,240)*e(u); stroke path M200 700 C400 200 800 900 1500 300, reveal por comprimento; morph entre dois paths cúbicos com mesma quantidade de segmentos, pontos de controle interpolados; paleta #f4d35e/#37b6a0/#f7f4e9; sem assets.
- B02: texto NFC 'AÇÃO', 'CIÊNCIA', 'VOCÊ'; posição de baseline (200,300), (200,540), (200,780), font-size 100, weight 600, stagger 6 frames por palavra; máscara retangular reveal em 30 frames, último texto em curva cúbica B01. Fonte única a licenciar e fixar; conferir diacríticos/ligaturas e legibilidade. Se não reproduzir textPath, registrar aproximação e não equiparar tempo sem validação.
- B03: partículas 100/1000/5000 em subcasos distintos, seed 709, posições iniciais em JSON geradas uma vez por PRNG comum (especificação xorshift32, unsigned e normalizado por 2^32; fixar ordem e exportar array); posição x=mod(x0+vx*f,1920), y=mod(y0+vy*f,1080); círculos raio 3, cor fixa. Onda y=540+80sin(2π(x/960−f/150)); gráfico de barras [12,40,25,55,32] escalado 8 px/unidade. Medir draw e readback separadamente.
- B04: 300 frames, três planos A [0,120), B [120,225), C [210,300); overlap B/C 15 frames, A/B corte seco. Duração 120+105+90−15=300. C opacity progress (f−210)/14 nos frames 210..224, B inverso; sem frame duplicado. PCM 48kHz mono gerado localmente, 1600 amostras/frame; impulsos a 0,120,210,225,299 (de 10 ms, amplitude controlada); seno 440 Hz para música sintética e 660 Hz para SFX, mix com headroom; duração 480000 amostras. Marcas visuais simultâneas, medir alinhamento após decode e AAC priming. 
- B05: 60s/25 planos, 1800 frames, fixture storyboard distinta, overlaps e soma validados; só depois de B01–B04 e autorização. G2 não implementa engine definitiva. 

## E01 — determinismo e acesso
Remotion e custom primeiro; demais na sequência. Para cada B01/B02/B03: render sequência completa duas vezes (dentro das 3+3), depois amostrar frames 0,1,74,75,148,149 em ordem 149,0,75,1,148,74 e workers 1/2/4. Comparar RGBA decodificado, não bytes comprimidos; usar SHA256 por frame e manifesto numerado. Testar mudança de seed (B03) produz diferença esperada e mesma seed repete. Testar fonte disponível, fonte ausente deve falhar explicitamente, screenshot before readiness, CSS temporal/Math.random como controle negativo isolado. Se generator/Manim só replay, documentar custo/limite e comparar chunk render por cena; não falsificar independência. Gate: igualdade exata em ambiente fixado para mesma implementação/inputs, contagem exata e ausência de frames faltantes, ou falha registrada e remediação. Cross-engine pixel equality não exigida; cross-hardware diferença relatada.

## E02 — comparação
Cada candidato implementa somente fixture mínima isolada com equivalente visual; timebox de integração e registrar LOC autorais excluindo lockfiles, deps diretas, dificuldades e tempo humano/agent (se medido). Remotion Composition e Sequence; Motion Canvas generator e plugin; Manim Scene Cairo e OpenGL separados; custom SVG/Canvas adapter; Pixi/Three via host, medir host overhead. EVD-060 headless spike antes de bateria Motion Canvas. EVD-061 replay Manim. Separar render-only de encode comum, além de end-to-end nativo. Rubrica cega proposta 0/1/2 por geometria/composição, movimento/tempo, legibilidade, cor/aliasing, artefatos/continuidade (0 falha,1 aceitável com diferença registrada,2 equivalente); nenhuma dimensão 0 e pelo menos 8/10 para comparar tempo, sujeito à revisão. Não considerar gosto estético como throughput. QA de primeiro/meio/último frames e vídeo em movimento; registrar casos não reproduzidos. 
Métricas por run: setup/download (fora do render), bundle, render wall time, encode, total, throughput = frames/wall render, p50/p95 latência por frame (somente se instrumentação suficiente, registrar n e definição nearest-rank), peak RSS agregado de árvore/cgroup, GPU VRAM se disponível (unknown caso contrário), bytes, falhas, retries, LOC, hashes, ffprobe. Mediana e amplitude dos 3 runs por classe, sem p95 de 3 runs. Não confundir throughput paralelo com latência individual. Calcular custo somente com tarifa verificada e tempo real. Falha != zero. 

## E06 — áudio e transições
B04: validar intervalos e marcas antes do render; inspeção frames 0,119,120,209,210,217,224,225,299. Conferir corte e progressão alpha, 300 frames, CFR, PTS monotônicos, áudio 48kHz, amplitude sem clipping, duração alvo 10 s. Comparar timestamps de impulsos decodificados com marcas, tolerância proposta ±1 frame (33,33ms) no MP4 e sample exact na referência PCM; explicar priming/padding, não cortar áudio silenciosamente. Verificar mono/stereo, mix/volume, concat e fallback de codec. Testar falta de trilha, frame extra e falha de chunk como negativos. 

## Comandos previstos (não executados)
Após aprovação, criar ambiente descartável e lockfile revisado; não rodar npx @latest. Exemplo de invocações a validar com --help da versão fixada:
```sh
node --version; python --version; uname -a; lscpu; free -b
ffmpeg -version; ffmpeg -buildconf; ffmpeg -L
# Remotion: dependências 4.0.549 fixadas previamente
./node_modules/.bin/remotion render src/index.ts B01 out/B01.mp4 --concurrency=1 --codec=h264
./node_modules/.bin/remotion still src/index.ts B01 out/f074.png --frame=74
# Manim: 0.22.1 e deps fixadas
manim render --renderer=cairo --fps 30 -r 1920,1080 --format=png-sequence fixture.py B01
# Custom/WebGL: scripts a escrever somente no G2
node capture.mjs --case B01 --frames 0:149 --workers 1 --seed 709
# Motion Canvas: Vite e browser do lockfile, adapter headless a implementar/testar
./node_modules/.bin/vite --host 127.0.0.1
node motion-canvas-spike.mjs --case B01 --seed 709
# Common encode (somente com libx264 autorizado no build)
ffmpeg -framerate 30 -start_number 0 -i frames/%06d.png -c:v libx264 -pix_fmt yuv420p -r 30 -frames:v 150 out.mp4
ffprobe -v error -count_frames -show_streams -show_format -of json out.mp4
ffmpeg -v error -i out.mp4 -map 0:v:0 -pix_fmt rgba -f framehash -hash sha256 framehash.txt
ffmpeg -v error -i B04.mp4 -map 0:a:0 -ar 48000 -ac 1 -c:a pcm_s16le decoded.wav
```
Hash raw PNGs via decode to RGBA separately, validate color transform; hash MP4 decoded frames only within identical encode settings. Commands are proposals, not proof of availability; record actual commands and exit codes. 
Artifacts: env.json, fixture.json, lockfile hash, commands.sh, metrics.csv/JSON, stderr/stdout, framehash, ffprobe.json, contact sheet, PNG, MP4, visual scores, failure notes. CI proposed after G2 authorization: permissions contents:read, no secrets, no fork code with credentials, timeout, capped uploads, retention 7 days subject to approval; links to actual run/artifact only. No workflow created. 
Gate review: frame count, quality rubric, deterministic replay in fixed environment, MP4, license and headless automation; performance budget only after baseline. If any fails record why, retest if authorized, do not silently exclude.
