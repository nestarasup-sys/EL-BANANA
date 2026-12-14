# EL-BANANA Visual Lab
Laboratório artístico/técnico de estudos isolados. Objetivo: formar repertório de técnicas comprovadas por código, não uma galeria de templates. Primeiro preview geométrico independente produzido pelo orquestrador; estudos artísticos ainda não executados. Executar depois de autorização por gate e dependências; estudos conceituais podem ser pesquisados antes.

Cada estudo: hipótese, intenção narrativa, código autoral e dependências fixadas, seed, parâmetros, comandos, preview/MP4, frames, rubrica artística, métricas de desempenho e limitações. Publicar outputs via GitHub Actions artifacts (retensão proposta 14 dias) e guardar manifestos/relatórios versionados. Sem segredos, conteúdo privado ou mídia sem licença; limites de custo e tempo; revisão antes de executar código externo.
- [Backlog](BACKLOG.md)
- [Protocolo e entregáveis](PROTOCOL.md)
- [Estudos](studies/)
Não confundir plano de experimentos com resultados. CI atual valida contratos; render real depende da escolha de engine.

## Executor
[Visual Lab Agent](../agents/visual-lab-agent/README.md) é responsável pelos experimentos autorizados. [V001 aprovada com ressalvas](../agents/visual-lab-agent/missions/V001-lab-setup/REVIEW.md); [V002](../agents/visual-lab-agent/missions/V002-rendering-poc/MISSION.md) prepara PoCs B01 condicionados aos gates; estudos LAB-001–010 permanecem planejados.

R002 aceita: [protocolos propostos LAB-001/003/006 e interface 007](../agents/research-agent/missions/R002-animation-principles/results/LAB_PROTOCOLS.md). Não executar antes de missão V correspondente; V002 não autoriza estudos artísticos.

R003 aceita: [protocolos propostos LAB-002/005/008](../agents/research-agent/missions/R003-cinematography-pacing/results/QA_AND_LAB_PROTOCOLS.md). V002 permite apenas B01 condicionado aos gates; estudos artísticos permanecem planejados.

R004 aceita: [refinamentos LAB-002/006/007](../agents/research-agent/missions/R004-living-shots-choreography/results/QA_AND_LAB_PROTOCOLS.md) e caso de 600f, sem render; fonte pendente. V002 continua limitada a B01 após preflight.

V002 aceita parcialmente; [auditoria](../agents/visual-lab-agent/missions/V002-rendering-poc/REVIEW.md). [V003](../agents/visual-lab-agent/missions/V003-reproducible-render/MISSION.md) liberada para reprodução B01. Mídia do orquestrador entregue na conversa, não GitHub.

R005 aceita: [LAB-001 e interfaces B02/R004](../agents/research-agent/missions/R005-kinetic-typography/results/QA_AND_LAB_PROTOCOLS.md). Inter 4.1 e Source Sans 3 3.052R candidatas para teste futuro; V003 permanece limitada a B01.

[V003 revisão](../agents/visual-lab-agent/missions/V003-reproducible-render/REVIEW.md): render remoto pendente; [V004](../agents/visual-lab-agent/missions/V004-motion-primitives/MISSION.md) liberada para primitivas e PoC Remotion. Estudos e engine de produção ainda não aprovados.

R006 aceita: [protocolos LAB-003/006/007 e proposta B01-JOINTS](../agents/research-agent/missions/R006-animation-2d/results/QA_AND_LAB_PROTOCOLS.md). Não alterar V004; execução depende das missões V autorizadas.

V004 aceita parcialmente: [revisão](../agents/visual-lab-agent/missions/V004-motion-primitives/REVIEW.md). [V005](../agents/visual-lab-agent/missions/V005-kinetic-typography/MISSION.md) liberada; B01 remoto run 49150815473 success, artifact 16692015191 existente, conteúdo não inspecionado. Render V004 diagnóstico pendente; G2 aberto.

[R007 QA](../agents/research-agent/missions/R007-motion-graphics/results/QA_AND_LAB_PROTOCOLS.md) e [V005 revisão](../agents/visual-lab-agent/missions/V005-kinetic-typography/REVIEW.md). V006 liberada; V004 CI falhou TS2352 antes de render. Não promover arte sem preview.

[R008 QA](../agents/research-agent/missions/R008-composition-attention/results/QA_AND_LAB_PROTOCOLS.md), [V006 revisão](../agents/visual-lab-agent/missions/V006-animation-2d/REVIEW.md). V007 liberada. V004/V005 previews remotos confirmados, avaliação visual pendente.

[R009 QA](../agents/research-agent/missions/R009-visual-metaphors/results/QA_AND_LAB_PROTOCOLS.md), [V007 revisão](../agents/visual-lab-agent/missions/V007-motion-graphics/REVIEW.md). V008 liberada para LAB-002/006/007. V006 remoto falhou no pin apt, retry com candidato oficial registrado.

[R010 Taste Library](../08-design-system/taste-library/R010-INDEX.md), [V008 revisão](../agents/visual-lab-agent/missions/V008-living-shots/REVIEW.md), V009 liberada. V007 remoto success; V006 retry e V008 preview sob orquestrador.
