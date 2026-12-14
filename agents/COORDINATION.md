# Coordenação de agentes
Orquestrador geral: emite missões, define escopo e gates, revisa evidências, integra PRs e resolve conflitos. Proprietário define visão e autorizações estratégicas.

| Frente | Missão corrente | Área de escrita |
|---|---|---|
| Research Agent | R008, liberada | agents/research-agent/missions/R008-composition-attention/ |
| Visual Lab Agent | V006, liberada | agents/visual-lab-agent/missions/V006-animation-2d/ e 12-visual-lab/infrastructure/V006/ |

Trabalho paralelo autorizado, uma missão ativa por agente. Cada branch nasce de main atualizada. Nunca editar arquivo ou branch do outro agente. Handoffs só por evidências versionadas, PR e aprovação do orquestrador; não presumir que relatório em branch já é aceito. R001 é pesquisa documental aprovada; não autoriza engine definitiva. R008 e V006 são independentes. V001 aceita com ressalvas. R002–R007 aceitas; protocolos só executáveis nas missões V dependentes autorizadas. V002 aceita parcialmente; V003 autoriza fluxo CLI B01 revisado em VM efêmera, sem instalação/browser/benchmark; estudos artísticos dependem das respectivas pesquisas. Em conflito, registrar e pedir revisão, não sobrescrever. Nenhuma execução automática de agentes configurada.

ADR-0007: uso pessoal declarado; elegibilidade individual Remotion resolvida. Simplificar verificações de licenças nas próximas missões. R008 segue ADR-0007; V003 mantém escopo original; nenhum agente precisa reiniciar trabalho.

V003 aceita parcialmente, correção do B01 remoto pelo orquestrador. V004 segue ADR-0007 e autorização experimental explícita; não alterar CI ativo.

V004 aceita parcialmente; V005 tipografia e patch corretivo. Workflow V004 promovido pelo orquestrador.

R007 aceita; V005 parcial; V006 liberada, CI V004/V005 sob orquestrador.
