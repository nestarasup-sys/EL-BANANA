# R010 — Inteligência estética, direção de arte e crítica visual

**Estado:** entregue para auditoria documental; Issue #41; branch research/R010-aesthetic-intelligence. Base: 1a1525438f1150725243f857446c04f845da2fe0. **Não é aprovação de ADR, contrato, preferência do proprietário nem fechamento de G1.**

## Síntese

A pesquisa reuniu regras condicionais para transformar intenção e contexto em decisões visuais explicáveis, sem converter estilo em preset ou gosto em métrica. A direção de arte deve separar quatro classes de decisão: preferência subjetiva, convenção contextual, invariantes semânticos e defeitos técnicos. Só as duas últimas admitem gates objetivos; preferência requer feedback declarado, e convenções precisam de público, gênero e meio definidos. A literatura de cor não sustenta uma paleta emocional universal: os estudos disponíveis relatam contexto, associações e moderadores, além de limites de generalização (EVD-R010-005–006).

A proposta de Visual DNA registra papéis e relações — composição, forma, paleta funcional, tipografia, material, câmera, timing, densidade, motivos, invariantes, tolerâncias e exceções — em vez de nomear um estilo por adjetivos. Uma ficha pode evoluir entre sequências desde que preserve a semântica e explique o que muda. “Unidade na variedade” e “novidade aceitável” são princípios discutidos para experiência de design de produto, não leis que predizem a recepção de um filme (EVD-R010-007).

A Taste Library contém 30 princípios autorais, cada qual com intenção, condições, contraindicações, atributos de DNA, evidência e um teste proposto. São hipóteses de direção, não estilos aprovados nem preferências atribuídas ao proprietário. As fichas priorizam relações espaciais, hierarquia, ritmo, continuidade e estrutura; mudar apenas a cor não conta como direção nova.

A crítica proposta é um registro de problemas com localização temporal, evidência observada, gravidade operacional, diagnóstico, alternativa e trade-off. Gate técnico, preservação semântica, crítica artística e observação humana ficam separados. Não se calcula média geral: uma falha bloqueante não deve ser compensada por pontos em outro eixo. Sem mídia renderizada, foco, legibilidade, beleza, originalidade percebida e eficácia permanecem desconhecidos (EVD-R010-014–017, 024–029).

## Caso autoral

“A pausa no compasso da chuva” é um briefing fictício sobre escoamento urbano e um pátio permeável. O caso descreve três estruturas visuais para as mesmas cinco proposições e 900 frames a 30 fps. A direção principal é um Living Shot de 900 frames, com oito beats e pausas. As alternativas são uma sequência de três planos e uma página-diagrama tipográfica em plano contínuo. O JSON registra identidades, focos, mapeamentos semânticos, DNA, ações e câmera. Dois patches analíticos mantêm duração e proposições: um reduz onsets decorativos simultâneos durante a leitura; outro corrige uma descontinuidade de coordenada causada por aplicar o deslocamento de câmera duas vezes.

Verificação local de JSON e invariantes passou. Ela valida somente os dados conceituais e os cálculos descritos; não é render, avaliação perceptual, teste de legibilidade nem prova de preferência.

## Recomendações condicionais

- Se a intenção é informativa, validar primeiro conteúdo, hierarquia, legibilidade e encoding; usar posição e comprimento para comparações quantitativas quando aplicável (EVD-R010-012–013).
- Se a intenção depende de associação ou afeto, tratar a paleta como hipótese contextual, comparar alternativas autorais e não alegar efeito sem teste com o público pertinente (EVD-R010-005–006).
- Se há simultaneidade, declarar foco pretendido e suporte; proxies de onset, área ou saliência são diagnóstico de composição, não gaze (EVD-R010-014–015, EVD-R010-028).
- Se uma direção muda, preservar IDs semânticos, duração e proposições; comparar assinaturas estruturais, não só valores de cor ou densidade (EVD-R010-023, 026, 029).
- Se a crítica não observou a mídia, registrar “planejado” ou “unknown”; não escrever achados perceptuais em voz de observação.

## Limites

Pesquisa documental e análise determinística de manifesto. Não houve render, teste de engine, estudo humano, consulta ao proprietário sobre gosto, CI manual ou avaliação de audiência. Fontes e limites estão em [EVIDENCE.csv](EVIDENCE.csv); recomendações e protocolos futuros estão no [relatório](TECHNICAL_REPORT.md) e em [QA_AND_LAB_PROTOCOLS.md](QA_AND_LAB_PROTOCOLS.md).