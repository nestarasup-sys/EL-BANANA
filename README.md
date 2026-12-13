# EL-BANANA

Diretor audiovisual autônomo: vídeo visualmente 100% produzido por código, com direção narrativa e artística, não preenchimento de templates.

**Finalidade: uso pessoal do proprietário.** Sem SaaS ou produto comercial. [ADR-0007](09-decisions/ADR-0007.md).

**Fase atual: Discovery e R&D.** Remotion é hipótese, não escolha definitiva. Nenhuma engine funcional implementada.

## Meta atual (v0.2)
A partir de “Crie um vídeo de 1 minuto sobre [tema]”, criar roteiro, direção de arte, montagem de ritmo variável, planos vivos com acontecimentos internos simultâneos, composições originais, QA e MP4. A IA escolhe quantidade e duração de planos por intenção narrativa; quantidade só é obrigatória quando explicitamente solicitada. Animação 2D, tipografia cinética e motion graphics são famílias combináveis, não quotas. Densidade de acontecimentos é independente da frequência de cortes.

## Navegação
- [Visão e requisitos](00-vision/README.md) · [Direção dinâmica](00-vision/dynamic-direction.md)
- [Pesquisa e metodologia](01-research/README.md) · [Central de agentes](agents/README.md)
- [Base de conhecimento](02-knowledge-base/README.md) · [Benchmarks](03-benchmarks/README.md)
- [Experimentos](04-experiments/README.md) · [Visual Lab](12-visual-lab/README.md)
- [Arquitetura](05-architecture/README.md) · [Especificações e exemplos](06-specifications/README.md)
- [Skills](07-skills/README.md) · [Sistema visual](08-design-system/README.md)
- [Decisões](09-decisions/README.md) · [Roadmap](10-roadmap/README.md)
- [Desenvolvimento futuro](11-development/README.md)

Leia [AGENTS.md](AGENTS.md). Execute `python3 -m unittest discover -s tests -v`, `python3 scripts/validate_rd.py` e `python3 scripts/validate_dynamic.py` para validar a base. A fixture de 25 planos permanece como caso de contagem explícita e compatibilidade v0.1; o exemplo v0.2 de direção automática é o padrão conceitual. R001 aceita como pesquisa documental com ressalvas; R002 aceita documentalmente; R003 aceita documentalmente; R004 aceita documentalmente; R005 aceita documentalmente; R006 aceita documentalmente; R007 liberada. Ver [fila de missões](agents/research-agent/MISSION_QUEUE.md). Engine ainda não escolhida.

Nenhuma credencial, documento privado ou mídia sensível deve entrar no repositório público. Não há plano de distribuição do produto; respeitar licenças básicas de dependências e ativos.
