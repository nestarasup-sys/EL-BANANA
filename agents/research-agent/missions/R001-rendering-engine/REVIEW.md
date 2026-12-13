# R001 — Revisão do orquestrador, 2026-12-13
**Decisão: accepted (pesquisa documental com ressalvas).** PR #8, head auditado a84894d8a01ceadb03ac0efcb54524237b9c6a5e, merge 568a7f098e2af8cbce7a750bc52a952c0416a7b7. Não constitui escolha da engine, aceite de licença ou fechamento do G1.

## Auditoria
- [x] Cinco candidatos tratados; complementos distinguidos de engines.
- [x] Perguntas técnicas cobertas em relatório, lacunas e não aplicabilidade declaradas.
- [x] 61 IDs de evidência únicos: 56 documented, 2 inferred, 3 unknown. Fontes primárias, versões, datas e localizadores; auditoria amostral, não revalidação independente de todos os links.
- [x] Matriz 35 linhas, 7 critérios × 5 candidatos; pesos 100% para cada, nenhum ID de evidência órfão nas referências da matriz. Cobertura pontuada: Remotion 80%, demais 85%; performance unknown para todos.
- [x] Contraprovas e limitações: licença, flicker, seek/replay, headless, custo de construir backend e GPU.
- [x] Licenças e custos separados; confirmação comercial ainda pendente. Conferência amostral independente: https://www.remotion.dev/docs/license/pricing ; https://www.remotion.dev/docs/terms ; https://www.remotion.dev/docs/license/faq ; https://github.com/motion-canvas/motion-canvas/issues/415 ; https://github.com/motion-canvas/motion-canvas/blob/main/CHANGELOG.md . Não inferir elegibilidade nem contratação.
- [x] Protocolo E01/E02/E06 com entradas, medidas, ambiente, comandos previstos, controles e riscos; zero execução de engine alegada.
- [x] Sete entregáveis, handoff e escopo de arquivos da PR limitado à missão; nenhuma mídia ou binário grande no diff.
- [x] PR vinculada à Issue #1; pesquisador não aprovou ADR.

## Ressalvas e decisão técnica
Remotion + React/TS + SVG/Canvas é candidato prioritário ao PoC; backend próprio Playwright + FFmpeg como controle/fallback. Motion Canvas necessita spike headless; Manim candidato especializado; Pixi/Three extensões condicionais. Não há ranking definitivo. ADR-0002 continua proposed.
Lacunas: desempenho, determinismo real, qualidade visual, fontes, codecs, compatibilidade e segurança; versões de docs rolling devem ser verificadas nas dependências fixadas. Confirmar licença aplicável (v4/v5, elegibilidade, comercial/SaaS) e termos antes de uso; sem compra ou contratação. Não é parecer jurídico.
A R001 usou a base anterior à v0.2 por desenho: o caso de 25 planos permanece regressão; adicionar B06 (20s plano vivo) e B07 (60s ritmo variável) após baseline e autorização, sem refazer a pesquisa.

## Próximo passo
Liberar R002 ao pesquisador. Abrir frente de preparação de G2 (ambiente, fontes/licenças, fixtures, orçamento, lockfiles e segurança); a execução completa de benchmark fica bloqueada até revisão do ambiente/licença. Nenhum desenvolvimento de engine de produção autorizado. Gates G1/G2 permanecem abertos. Preservar documentos originais da submissão; este REVIEW é fonte de status atual.
