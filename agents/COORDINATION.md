# Coordenação de agentes
Orquestrador geral: emite missões, define escopo e gates, revisa evidências, integra PRs e resolve conflitos. Proprietário define visão e autorizações estratégicas.

| Frente | Missão corrente | Área de escrita |
|---|---|---|
| Research Agent | R005, liberada | agents/research-agent/missions/R005-kinetic-typography/ |
| Visual Lab Agent | V002, liberada condicionalmente | agents/visual-lab-agent/missions/V002-rendering-poc/ e 12-visual-lab/infrastructure/V002/ |

Trabalho paralelo autorizado, uma missão ativa por agente. Cada branch nasce de main atualizada. Nunca editar arquivo ou branch do outro agente. Handoffs só por evidências versionadas, PR e aprovação do orquestrador; não presumir que relatório em branch já é aceito. R001 é pesquisa documental aprovada; não autoriza engine definitiva. R005 e V002 são independentes. V001 aceita com ressalvas. R002–R004 aceitas; protocolos só executáveis nas missões V dependentes autorizadas. V002 autoriza PoC B01 apenas após preflight de licença/ambiente/segurança por componente; estudos artísticos dependem das respectivas pesquisas. Em conflito, registrar e pedir revisão, não sobrescrever. Nenhuma execução automática de agentes configurada.
