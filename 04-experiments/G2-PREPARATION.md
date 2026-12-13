# Preparação de G2 após R001
Status: planejado; autorização de benchmark completo pendente. Não iniciar produto.
1. Confirmar licença Remotion aplicável à avaliação e uso previsto (versão, elegibilidade, automação, SaaS eventual); revisar fontes/codecs/FFmpeg/Chromium e dependências. Sem compra ou contratação.
2. Fixar versões, lockfiles, imagem runner, browser, ambiente de CPU, fonte licenciada e hash, build FFmpeg; documentar segurança, recursos e limites. Sem segredos, scripts desconhecidos ou recursos pagos.
3. Revisar fixtures equivalentes B01–B04 e protocolo E01/E02/E06 em results/EXPERIMENT_PLAN.md da R001.
4. Priorizar Remotion e backend custom como controle; Motion Canvas headless spike; Manim/Pixi/Three condicionais. Não escolher engine antes de evidências.
5. Acrescentar B06 (20s plano vivo) e B07 (60s direção dinâmica) após baseline. B05 25 planos permanece stress/regressão.
6. Propor workflow e orçamento operacional, enviar para revisão. Somente após liberação: executar, publicar artifacts, comparar qualidade antes de desempenho e registrar ADR. G1 e G2 abertos.
Fonte: [REVIEW R001](../agents/research-agent/missions/R001-rendering-engine/REVIEW.md).

## Execução da preparação
V001 liberada ao Visual Lab Agent: agents/visual-lab-agent/missions/V001-lab-setup/MISSION.md. Preparação e smoke técnico limitado, sem engine, em paralelo à R002. O orquestrador revisará gates antes de V002. Estado de execução ainda não verificado.

## Revisão V001 e missão V002
[V001 aceita com ressalvas](../agents/visual-lab-agent/missions/V001-lab-setup/REVIEW.md). G-SEC/G-LICENSE/G-CI ainda pendentes para execução/ativação experimental. [V002](../agents/visual-lab-agent/missions/V002-rendering-poc/MISSION.md) autoriza PoCs B01 limitados após preflight por componente; sem benchmark completo. Backend independente primeiro; Remotion somente com licença verificada. R004 independente.

## V002 / V003
V002 aceita parcialmente: [revisão](../agents/visual-lab-agent/missions/V002-rendering-poc/REVIEW.md). Prova independente CairoSVG/FFmpeg 150f/5s verificada, sem engine definitiva. [V003](../agents/visual-lab-agent/missions/V003-reproducible-render/MISSION.md) reproduz B01 no runner hospedado via fluxo CLI revisado. G2 e licença comercial pendentes.

## Atualização ADR-0007
Uso exclusivamente pessoal informado pelo proprietário. A pendência de elegibilidade individual Remotion da V002 está resolvida (licença tag v4.0.549: https://github.com/remotion-dev/remotion/blob/v4.0.549/LICENSE.md). Licenciamento comercial/SaaS fora de escopo. Registrar licença/origem básica de ferramentas e ativos, aprofundar somente impedimentos concretos. V003 segue sem alteração; próximos PoCs podem incluir Remotion após autorização técnica proporcional. Não confundir elegibilidade com instalação, render ou escolha da engine.

## V003/V004
V003 parcial: run B01 falhou antes do render, upload bloqueado; orquestrador autorizou instalação oficial Ubuntu ffmpeg no runner efêmero e nova execução limitada. V004 desenvolve primitivas e PoC Remotion sem esperar benchmark. ADR-0007 resolve elegibilidade pessoal. G2 continua aberto.

V004 aceita parcialmente: [revisão](../agents/visual-lab-agent/missions/V004-motion-primitives/REVIEW.md). [V005](../agents/visual-lab-agent/missions/V005-kinetic-typography/MISSION.md) liberada; B01 remoto run 49150815473 success, artifact 16692015191 existente, conteúdo não inspecionado. Render V004 diagnóstico pendente; G2 aberto.
