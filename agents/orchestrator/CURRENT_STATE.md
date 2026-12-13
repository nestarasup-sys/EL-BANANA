# Handoff inicial — 2026-12-13
Snapshot observado na criação da pasta, não substitui estado atual do GitHub. Base main: 3ac4ca8090b37e90fefc144d09be4a6d8d3d47a6. Reconciliar no início de cada sessão.

## Estado estratégico
Discovery/R&D. Direção v0.2 aprovada; uso pessoal ADR-0007. Remotion 4.0.549 candidato prioritário aos PoCs, backend próprio como controle, outros candidatos condicionais. Nenhuma engine definitiva escolhida. G1/G2 abertos, G3/G4/G5 futuros. Não reiniciar R001–R005.

## Research Agent
R001–R005 aceitas documentalmente com ressalvas. R006 liberada na main, mas a entrega já está submetida na branch research/R006-animation-2d: [PR #26](https://github.com/nestarasup-sys/EL-BANANA/pull/26), [Issue #24](https://github.com/nestarasup-sys/EL-BANANA/issues/24), head e7eb51848e2aefffe586f962213205747b37f0c8. PR aberta, não merged, mergeable=false conforme API anterior (causa desconhecida). A main ainda diz ready; branch STATUS submitted/review pending. Onze entregáveis, 32 evidências, 42 técnicas, manifesto 540f/3 variantes, verificações documentais relatadas (1.620 amostras); não auditoria independente nesta pasta. Não confundir os números do autor com validação do sucessor.
Próximo passo: orquestrador/revisor distinto audita R006 pelos critérios originais. Verificar IK FK, limites e ramo, timeline, attachment/apoio, colisão simplificada, CSV/JSON, fontes, limites, extensão B01-JOINTS. Aceitar documentalmente, pedir correção ou bloquear de acordo com a evidência. Não alegar render. R007–R012 planned; nenhuma liberada por este handoff.

## Visual Lab Agent
V001 aceita com ressalvas; V002/V003 accepted_partial. V004 [Issue #25](https://github.com/nestarasup-sys/EL-BANANA/issues/25), branch esperada lab/V004-motion-primitives; main status ready, sem PR V004 aberta na consulta de PRs. Isso não prova que não há trabalho em curso. V004 autorizada para primitivas e PoC Remotion 4.0.549 em ambiente descartável adequado, dependências exatas e sem gastos; CI ativo não autorizado a alterar pelo agente. V005–V010 planned. Não interferir em V004.
## Pendência própria do orquestrador: B01 remoto
V003 REVIEW: run 49148959272 falhou antes do render (dpkg-query ffmpeg exit 1); upload skipped, zero artifacts. Divergência LF/CRLF da fixture explicada, não alterar fixture histórica. Prova anterior do orquestrador CairoSVG/FFmpeg foi separada, não artifact GitHub nem execução Remotion. REVIEW atribui correção do fluxo remoto ao orquestrador, com ffmpeg Ubuntu assinado, ambiente efêmero e guardas. Verificar se há retry/PR/run mais recente; não presumir sucesso. Não repetir análise comercial.
## Pendências gerais
E02/E06, comparação de engine, fontes exatas/hash/shaping, B02/B03/B04, áudio, pixels cross-process, qualidade artística, perf, schemas candidatos e estudos LAB. R005 aprovou Inter 4.1 e Source Sans 3.052R para testes futuros autorizados; nenhum arquivo adquirido na R005. R004/R005/R006 v0.3 candidatos, v0.2 autoridade. G2 segue técnico.
## Primeira ação do sucessor
1. Ler main, branches, PRs/issues, status e ADRs.
2. Verificar PR de criação desta pasta; usar branch se ainda não integrada.
3. Auditar R006 independentemente se autorizado; conferir V004 sem editar; conferir estado do B01 remoto.
4. Escolher próxima ordem pela evidência, registrar decisões. Não liberar R007 ou V005 antecipadamente.
