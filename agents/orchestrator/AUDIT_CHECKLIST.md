# Checklist de auditoria e integração
Use a checklist como roteiro, não substituto de análise. Marque pass/fail/unknown/N/A com evidência por item. Registre commit exato e data. Nunca declarar teste que não executou.

## Comum
- [ ] Missão correta, branch de main atualizada, issue e PR corretas, head auditado.
- [ ] Diff exclusivamente autorizado; nenhum segredo, asset indevido, alteração de outro agente ou CI ativo não autorizado.
- [ ] Todos os entregáveis e critérios originais conferidos; status e autorização coerentes.
- [ ] Referências, IDs, versões, links e datas consistentes; limitações e contraprovas.
- [ ] Execuções/medidas têm logs verificáveis; não confundir hipótese com prova.
- [ ] Estado de PR/checks/mergeability confirmado, sem inferir causa se desconhecida.
- [ ] Decisão fundamentada, revisão independente ou conflito de autoria declarado.
- [ ] REVIEW, status, fila, coordenação, roadmap e knowledge base atualizados somente conforme aceite real.

## Research Agent
- [ ] Evidence CSV: cabeçalho, colunas, unicidade, tipos, URL/localizador e limites; referências órfãs.
- [ ] Fontes primárias e claims críticos verificados; se só abstract, registrar.
- [ ] Perguntas cobertas, exemplos autorais, regras operacionais, matemática derivada/validada, contraindicações.
- [ ] Caso JSON: D/fps, beats contíguos, lifetimes, IDs, foco (não câmera), DAG/trigger/offset, writers, from/to, endpoint b-1 vs evento b, invariantes semânticos.
- [ ] Rig/IK, contatos, topologia, leitura, projeções e variantes reamostrados quando aplicável; diferenciar tolerância numérica de qualidade visual.
- [ ] Protocolos reproduzíveis com controles, negativos e rubrica; nenhuma engine/benchmark não autorizado; licença básica ADR-0007.
- [ ] Candidato permanece candidato; não transformar exposição planejada, pose ou bbox em percepção medida.

## Visual Lab Agent
- [ ] Escopo/autorizações de instalação, ambiente, dependências exatas/lockfile, origem básica de ativos, isolamento e orçamento.
- [ ] Código/fixtures revistos; testes efetivamente executados, exits e skips; nenhuma fixture histórica alterada sem decisão.
- [ ] Run e job IDs, commit, artifacts reais, checksums e expiração conferidos. Upload skipped != artifact.
- [ ] Raw frames, ffprobe (resolução/fps/count/duração/PTS/áudio) e repetição seq/reverse/random/fresh process conforme protocolo.
- [ ] Distinção estado determinístico vs pixels vs vídeo vs cross-renderer. Benchmark só se autorizado e comparável.
- [ ] Crítica visual: intenção, silhueta, staging, foco, leitura, continuidade, timing, repouso, composição, originalidade, conforto. Ver vídeo em velocidade normal; depois frames críticos.
- [ ] Se render bloqueado, diagnóstico preciso e aceite parcial apenas da parte provada.

## Integração
- [ ] Sem conflito de autoria; head final conferido antes de merge.
- [ ] Não alterar gates ou engine sem evidências e decisão.
- [ ] Registrar commit de merge e revisão, fechar issue conforme decisão e manter rastreio de pendências.
- [ ] Próxima missão liberada explicitamente com escopo, issue, dependências e prompts; não iniciar por conta própria.
