# Coordenação de agentes
Orquestrador geral: emite missões, define escopo e gates, revisa evidências, integra PRs e resolve conflitos. Proprietário define visão e autorizações estratégicas.

| Frente | Missão corrente | Área de escrita |
|---|---|---|
| Research Agent | R002, liberada | agents/research-agent/missions/R002-animation-principles/ |
| Visual Lab Agent | V001, liberada | agents/visual-lab-agent/missions/V001-lab-setup/ e 12-visual-lab/infrastructure/V001/ |

Trabalho paralelo autorizado, uma missão ativa por agente. Cada branch nasce de main atualizada. Nunca editar arquivo ou branch do outro agente. Handoffs só por evidências versionadas, PR e aprovação do orquestrador; não presumir que relatório em branch já é aceito. R001 é pesquisa documental aprovada; não autoriza engine definitiva. R002 não depende da V001, e V001 não depende de resultados de R002. V002 depende de revisão de V001 e licença/ambiente; estudos artísticos dependem das respectivas pesquisas. Em conflito, registrar e pedir revisão, não sobrescrever. Nenhuma execução automática de agentes configurada.
