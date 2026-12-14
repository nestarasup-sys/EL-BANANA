# V006 — resumo executivo

**Estado:** entrega técnica preparada para revisão do Orquestrador. **Issue:** #34. **Branch:** `lab/V006-animation-2d`. Esta missão produz uma biblioteca experimental, vinte estados de estudo, uma extensão B01-JOINTS e o filme original *A semente encontra seu lugar*.

## Entrega

- Composição Remotion de 18 s, 540 frames, 30 fps e 640×360; um único plano vivo articulado cobre todos os 18 s e contém uma pausa final de 120 frames.
- Rig 2R hierárquico, FK/IK analítica, trajetórias por frame, contatos com dono único, transferência world-space, morph com topologia validada, deformação em pivô e estado pseudoaleatório determinístico.
- Vinte microestudos LAB-003, com controles comparáveis e seis estados negativos deliberados, mais B01-JOINTS em módulo separado. O fixture original B01 continua estático e inalterado.
- Quatro variantes com a mesma duração: IK/câmera móvel (V0), controle FK por poses-chave sem IK por frame (V1), waypoint 22 px inferior (V2), e câmera fixa com o mesmo alvo IK (V3).
- Previews locais V0–V3 e galeria LAB-003 renderizados; os relatórios incluem hashes observados. Os binários estão em `12-visual-lab/infrastructure/V006/outputs/`, fora do commit.
- Oito entregáveis desta pasta e proposta de workflow fail-closed, mantida fora de `.github/workflows`.

## Verificações executadas

`npm ci --ignore-scripts --no-audit --no-fund`, `npm run typecheck`, 24 testes Node, 2 testes Python, hashes em processo novo e fora de ordem, Remotion render, FFmpeg/ffprobe, decodificação integral e comparação SHA-256 de PNGs de três frames em dois renders independentes.

O último contato da sequência foi corrigido durante a revisão em movimento: a pinça inicia separada da semente; chega ao ponto e valida o contato antes de fechar e transferir a posse em f150. Centro e borda de apoio também são medidos em campos distintos.

## Limites

O suporte de círculo e a âncora da pinça são proxies geométricos 2D, não um solver geral de colisão. O morph é ponto a ponto sobre oito marcos correspondentes; M14 muda de estado em fases explícitas. A avaliação visual observou o V0 em playback; os comparativos renderizados foram verificados por contrato/metadata, não por classificação perceptual independente. A proposta CI fica inativa até o Orquestrador preencher e revisar o pin exato do pacote FFmpeg.

O código não é engine definitiva, não há benchmark, custo, segredo ou mudança de workflow ativo. O Orquestrador deve revisar os entregáveis e os resultados reais registrados em [RENDER_MANIFEST.json](RENDER_MANIFEST.json) antes da integração.
