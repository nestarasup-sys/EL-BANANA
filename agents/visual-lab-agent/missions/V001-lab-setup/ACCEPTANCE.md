# Critérios de aceite — V001
- [ ] Oito entregáveis e workspace reproduzível; PR #12 referenciada (Issue #12, não número da PR).
- [ ] Inventário real ou bloqueio explícito, sem dados privados; comando/versões e ambiente distinguido de CI futuro.
- [ ] Dependências/licenças com fonte, versão e lacunas; nenhuma instalação ou contratação não autorizada.
- [ ] Segurança, limites, permissões e riscos explícitos; não declarar sandbox não comprovado.
- [ ] Fixtures B01–B04 neutras materializadas e validadas quando possível; protocolo R001 preservado; testes negativos.
- [ ] Testes reais relatados com exit codes; smoke opcional corretamente classificado e sem métricas de engines inventadas.
- [ ] Proposta de workflow inativa e artifacts seguros, orçamento e retenção definidos; nenhum segredo/binário no Git.
- [ ] Escopo de alterações respeitado; R002, engine, ADRs e CI ativo intactos; nenhuma aprovação unilateral.

Aceitar preparação com ressalvas legítimas, mantendo gates de V002 bloqueados se necessário. Bloqueantes: segredo, alteração fora de escopo, execução não autorizada, evidência fabricada, dependência/engine instalada sem gate, falsa garantia de segurança. Orquestrador registra REVIEW.md.
