# Coordenação de agentes
Orquestrador emite missões, audita, integra e resolve bloqueios. Proprietário define visão/autorizações.
| Frente | Missão corrente | Escrita |
|---|---|---|
| Research Agent | R010 liberada | agents/research-agent/missions/R010-aesthetic-intelligence/ |
| Visual Lab Agent | V008 liberada | agents/visual-lab-agent/missions/V008-living-shots/ e 12-visual-lab/infrastructure/V008/ |
Uma missão por agente, paralelo, branches separadas. R001–R009 aceitas documentalmente; V001 com ressalvas, V002–V007 parciais. V004/V005 remotos confirmados, V006/V007 locais reportados e reprodução remota sob orquestrador. Uso pessoal ADR-0007, sem custos/segredos, sem autoaprovação ou alteração de CI ativo por agentes. Remotion candidato, G1/G2 abertos. [Sucessão](orchestrator/README.md).

## Ambientes (decisão do proprietário)
Orquestrador: ChatGPT Web. Research: ChatGPT Web R001–R009; R010 iniciada no Web e retomada pelo Codex, por ordem do proprietário. Visual Lab: Codex. Cada agente Codex terá clone próprio do mesmo repositório, projeto/chat e branch próprios. Não criar segundo repositório, não compartilhar working tree, não iniciar R011 agora. R010 segue com o Codex na branch já existente; evitar execução concorrente no Web. [Transição](research-agent/CODEX_TRANSITION.md).
