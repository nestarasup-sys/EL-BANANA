# Contratos
## v0.2 — direção dinâmica (proposta atual)
- [Contrato temporal e hierarquia](dynamic-timeline.md)
- [Brief automático](examples/brief-dynamic.json)
- [Storyboard dinâmico 60s / 12 planos](examples/storyboard-dynamic-60s.json) — fixture ilustrativa, dois planos vivos e rajadas; não é vídeo renderizado.
- [Schema v0.2](schemas/storyboard-dynamic.schema.json)
- [Controles criativos](creative-controls.md) e [QA](qa.md).

## v0.1 — compatibilidade / contagem explícita
- [Schema legado](schemas/storyboard.schema.json)
- [Brief 25 planos](examples/brief.json)
- [Storyboard 60s/25](examples/storyboard-60s-25.json)
Mantidos para R001 e regressão, não padrão de produção. Não alterar seus testes sem decisão.
Validadores Python verificam invariantes do exemplo; não substituem validação completa de schema, julgamento visual ou engine. Antes da implementação, completar schemas de script, art direction, áudio, ações detalhadas, transições, câmera e QA.
