# Próximo plano experimental após liberação

V003 não concluiu baseline pixel/encode, então não iniciar E02 comparativo. O próximo passo para retomar esta missão é primeiro corrigir o preflight com revisão do Orquestrador e identificar uma imagem Ubuntu 24.04 que já contenha o pacote FFmpeg Debian autorizado. Não instalar pacote no workflow sem nova autorização. Um run futuro deve preservar fail-closed e provar `dpkg-query`, `-version`, `-buildconf`, `-L`, librsvg decoder, FFV1 encoder e rejeição de nonfree antes de escrever outputs.

## E01 — B01 determinismo (ainda pendente)

1. Em execução aprovada, fixar runner image/commit, pacotes/versões/flags, fixture Git blob SHA-256, seed 709, geometria/arc-length, 640×360, 30 fps, worker 1, protocolo file/pipe, tempo limite 120 s, scratch/outputs caps.
2. Capturar frames críticos 0/37/74/112/149 em dois processos independentes, uma rodada forward e outra reverse. Hash raw RGB24 por frame após decodificação; reportar process IDs/run metadata sem credenciais. Comparar hashes apenas para mesmo backend/build/ambiente.
3. Render 150 frames e FFV1/MKV sem áudio; ffprobe deve confirmar 640×360, 30/1, 150 frames, 5.000 s. Decode completo, checksum SHA-256 do container e cap de mídia. Retestar somente se autorizado.

## E02 — comparação

Permanece não autorizado nesta missão. Depois de aceite E01/G2, revisão de licença e isolamento para cada engine; comparar render-only e encode comum com pelo menos controles de cache e versões definidas. Nenhum score por mera compilação; rubrica visual cega antes de throughput. Nada de comparar CairoSVG/librsvg como mesmo raster backend.

## E06 — áudio/transições

Não executar em V003. Só após missão dependente autorizar B04: 300 frames/10 s, impulsos PCM, 48 kHz, precisão de marcas, PTS/priming/clipping e tolerâncias no protocolo R001. Nenhum áudio em B01.

## Outros gates

1080p, múltiplas engines, Reinício de runner/cross-run determinism, fontes, B02/B03/B04 e produção ficam fora do V003. Resolver hash newline sem alterar fixture: usar SHA-256 do blob e registrar separadamente o hash do checkout; manter `.gitattributes` fora deste escopo até revisão. V004 depende de aceite pelo Orquestrador.
