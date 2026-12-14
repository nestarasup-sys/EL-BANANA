# Implementação, correções e testes

## Ambiente

Windows local descartável em `12-visual-lab/infrastructure/V008/`; Node `v24.22.3`, npm `12.2.2`, Python `3.12.10`, FFmpeg/ffprobe `8.1.2` (build Gyan). Dependências pinadas no lockfile: Remotion `4.0.549`, React/React DOM `18.3.1`, TypeScript `5.7.3`. Instalação executada por `npm ci --ignore-scripts --no-audit --no-fund`; browser Remotion headless shell `158.0.8127.2` preparado no workspace. Nenhum engine global foi instalado.

Inter 4.1 veio do release oficial `https://github.com/rsms/inter/releases/download/v4.1/Inter-4.1.zip`, licença SIL OFL 1.1. Arquivo ZIP: 33,707,794 bytes, SHA-256 `9883fdd4a49d4fb66bd8177ba6625ef9a64aa45899767dde3d36aa425756b11e`; `InterVariable.ttf`: 879,708 bytes, SHA-256 `4989b125924991b90d05b2d16e0e388c48f7d5bb8b30539bbf9c755278d0ccaf`. Fonte e ZIP são ignorados e não foram adicionados ao Git. `FontGate` valida carga/hash e amostras PT-BR antes de montar a cena; mede as duas linhas completas e rejeita overflow, sem fallback silencioso.

## Correções aditivas em V008

- **V004:** chegada é semifechada e alinhada ao evento do latch; o repouso exige igualdade de todos os canais consumidos pelo renderer. O teste aplica o transform desenhado antes de medir o contato.
- **V005:** a fonte oficial é carregada e verificada antes da montagem e medição do layout; título não aparece antes do gate. A correção de contraste foi feita no cartucho e revista em movimento.
- **V006:** suporte/transferência não é inferido por raio nem por teste tautológico. A asa encontra ponto de latch real e o estudo K10 mede gap de reparent; nenhuma transferência de objeto é reivindicada na narrativa.
- **V007:** lifetime é testado em `[birth,birth+lifetime)` antes da regra de settling; emitter de taxa zero retorna sem loop. O repouso é pós-lifetime e medido em canais visuais reais. Morphing não é usado, portanto winding/landmarks não são aplicáveis.

## Comandos e resultados

| Comando | Resultado observado |
|---|---|
| `npm run design:validate` | válido: 600 frames, 30 fps, 8 beats, 6 handoffs, beat relacional, plano contínuo, 2 alternativas documentadas |
| `npm run typecheck` | aprovado |
| `npm test` | **24 aprovados, 0 falhas**; câmera, DAG, writers, IK, contato consumido pelo SVG, estado causal, 20 C, 13 C baseline, 16 K e repouso |
| `npm run test:python` | **2 aprovados, 0 falhas**; validação inválida e arquivo fora da allowlist bloqueiam gate; upload só após gates |
| `npm run state:verify` | 600 estados por V0/V1/V2: sequencial, reverso, aleatório e processo novo iguais |
| `npm run output:validate` | **válido**: 5 vídeos decodificados por inteiro, streams silenciosos, dimensões, fps e duração corretos |
| `npm run artifact:guard` | **válido**: allowlist exata, arquivos regulares e 5,883,326 bytes totais (<50 MB) |

Stills `[0,89,90,179,180,239,240,329,330,419,420,479,480,539,540,599]` foram renderizados duas vezes e comparados em bytes; todos iguais. Além disso, PNGs de origem `[540,600)` foram comparados: 60 imagens, 1 hash (`29827e0b12cb638827f49eac4f116afef3326b4d100fd5fda96aeaa3356858b2`). O vídeo H.264 tem 8–9 hashes de pixels decodificados nesse trecho, um efeito observável do caminho de compressão; por isso, repouso é sustentado pelo raster PNG lossless e pelo estado frame-a-frame, não por exigir identidade de blocos comprimidos.

## Revisão audiovisual

O MP4 V0 foi inspecionado em movimento e em amostras pelos oito limites de beat. A câmera não corta; a asa chega ao latch; a projeção espera o evento; a linha de relação mantém os dois alvos; a legenda chega completa antes do retorno; e o quadro final permanece imóvel. No still de F479 a segunda linha inicialmente tinha contraste insuficiente. Ela foi colocada no cartucho de papel, novo still foi renderizado e o filme final foi revisto: texto legível sem alongar a legenda. Esta é uma revisão qualitativa de um artefato, não um teste de legibilidade com público.

## Limitações

Renders são silenciosos; a biblioteca não é engine. Cinco vídeos, galerias e três contact sheets são arquivos locais ignorados pelo Git. Não foi executado CI remoto, benchmark completo ou teste com espectadores. O nome do estudo de câmera “atenção” se refere a alvos/ROIs de direção planejada, não gaze ou resposta cognitiva.
