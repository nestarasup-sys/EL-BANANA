# Handoff R001
Estado: submitted (não accepted). Issue #1 aberta; branch research/R001-rendering-engine. PR de submissão deve referenciar #1, sem usar closing keyword. Base 47f82d5dfd5c1762823e2c0e92b4f4990b3ab6e4. PR de revisão: https://github.com/nestarasup-sys/EL-BANANA/pull/8. Commit do dossiê submetido: 74dc5802927ad471c2fcebe8b660d36f92c1bf61; este handoff registra a PR em commit posterior. 
 
## Recomendação e evidências
Remotion primeiro PoC (EVD-001–013); custom headless como controle (EVD-030–040,058); Motion Canvas spike headless (EVD-014–022,060); Manim especializado (EVD-023–029,061); Pixi para B03, Three se justificativa (EVD-041–051,059). Não aprovar ADR-0002. 
## Entregáveis
EXECUTIVE_SUMMARY.md, TECHNICAL_REPORT.md, EVIDENCE.csv, COMPARISON.csv, LICENSES.md, EXPERIMENT_PLAN.md, HANDOFF.md. Todos na pasta results. 
## Testes reais / lacunas
Leitura e verificação de fontes, release metadata e arquivos de licença/código por tag; revisão estrutural da matriz e IDs; nenhuma execução de engine, smoke test, CI, ffmpeg, render ou benchmark. Smoke opcional não realizado para evitar instalação/execução de código e consumo de recursos sem ambiente fixado; G2 completo não autorizado. Não há artifacts de vídeo. Lacunas: performance, QA visual, compatibilidade plugins/OS, fontes, codecs, agentes, termos v4/v5 e dependências transitivas. Sem triangulação por benchmark independente. Docs rolling precisam validação em tags. 
## Ações solicitadas
1. Revisar matriz/relatório e permissões de licença para avaliação e futuro SaaS.
2. Autorizar orçamento operacional e G2 ou devolver mudanças; priorizar E01 Remotion/custom, spike Motion Canvas, E02 e E06. 
3. Definir fonte e build FFmpeg licenciados, runner e critérios visuais com direção de arte. E03/E04/E07 continuam em backlog.
## Aceite (autoavaliação de cobertura, não aprovação)
- Cinco candidatos tratados; perguntas cobertas com lacunas declaradas.
- Registro de evidências com versões/datas, fontes e tipos; alguns docs rolling não pinados, complementos sem versão fixada.
- Matriz 7 critérios ponderados, performance unknown, sem ranking definitivo. Gates pendentes.
- Licenças, custos e contraprovas tratados separadamente; não parecer jurídico.
- E01/E02/E06 refinados, comandos não executados. 
- Sete entregáveis, sem mídia/secrets/engine; status submitted, review pending. Issue deve permanecer aberta, sem merge ou aprovação unilateral.
- Próximo passo: revisão do orquestrador.
