# V002 — Primeiros PoCs controlados de renderização por código
Orquestrador Geral → Visual Lab Agent | G2 (viabilidade parcial) | ready_conditional | [Issue #18](https://github.com/nestarasup-sys/EL-BANANA/issues/18)

## Objetivo
Produzir a primeira evidência de renderização programática por frame de uma composição autoral B01, por dois caminhos quando viáveis: SVG/Canvas + Playwright/Chromium + FFmpeg (controle independente) e Remotion/React/TS (candidato inicial, condicionado à licença e ambiente). Não fazer benchmark completo nem selecionar engine. Priorizar evidência real sobre descrição; não contornar gates.

## Leitura
AGENTS global/local, agents/COORDINATION.md, EXPERIMENT_PROTOCOL.md, V001 REVIEW e oito entregáveis, workspace V001 fixtures B01–B04, R001 REVIEW/EXPERIMENT_PLAN/LICENSES, 04-experiments/G2-PREPARATION.md, 03-benchmarks/README.md, 00-vision/dynamic-direction.md. Ler todos anexos V002.

## Autorização do orquestrador
1. Preparar e verificar ambiente isolado, fonte de dependências, lockfiles, licenças, scripts autorais e testes. Corrigir proposta CI inativa com fail-closed e testes. Não mudar arquivos históricos V001 nem workflow ativo.
2. Instalar/executar apenas dependências exatas, revisadas e justificadas do PoC, após satisfazer gates pré-execução de SECURITY_AND_GATES.md para cada componente. Não requer compra ou credencial. Se isolamento não comprovado, limitar a código autoral, validações stdlib seguras e proposta revisável; nenhuma engine executada nesse host.
3. Remotion: gate adicional da versão exata e finalidade de avaliação não comercial; documentar texto oficial que autoriza uso concreto, verificar condições de elegibilidade e termos v4/v5. Não presumir dados do proprietário. Se não demonstrável, marcar blocked_license, executar somente caminho independente se seus gates passarem. Sem contratação/licença paga, sem telemetry identificável sem autorização.
4. Executar smoke B01 reduzido e, se passar limites, sequência completa de 150 frames em 640×360. Mesma fixture, geometria, seed e semântica para ambos. Não B02 (fonte), B03/B04/B05/B06/B07, benchmarks 1080p, 3 frios/quentes ou estudos artísticos.
5. Gerar previews/frames e MP4 somente se encoder/container e direitos verificados; alternativa FFV1/MKV rotulada se MP4 indisponível. Artifacts de mídia apenas por fluxo aprovado/seguro, com tamanho, checksums, retenção e links reais. Não ativar workflow sozinho; se não houver canal aprovado, manter saídas em scratch e documentar ausência de publicação; propor workflow para revisão. Sem mídia no Git.

## Entrega
Branch lab/V002-rendering-poc a partir de main. Escrever somente results/ e STATUS.json desta missão e 12-visual-lab/infrastructure/V002/. PR referenciando Issue #18, sem fechar. R004 em paralelo; não editar pesquisa ou ADR. Se gates bloquearem ambos, entregar código/protocolo revisável e evidências do bloqueio, sem simular sucesso. Não iniciar V003.
