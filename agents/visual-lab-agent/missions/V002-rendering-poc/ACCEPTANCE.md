# Aceite V002
- [ ] Oito entregáveis e workspace; PR #18 referenciada (Issue #18).
- [ ] Gates de licença/isolamento/recursos por componente antes de instalação/execução; bloqueios explícitos, nenhum serviço pago.
- [ ] Fixture B01 imutável, desenho comum e adapter(s) independentes, deterministic state por frame, sem mídia externa.
- [ ] Se preflight passou, smoke de frames críticos e ordem arbitrária; se passou limites, 150f/5s/640×360 com ffprobe e checksums. Se bloqueado, evidência concreta e trabalho independente; não alegar render.
- [ ] Testes reais e negativos, separação de pixel/state hash, métricas sem extrapolação, crítica visual apenas se preview observado.
- [ ] Proposta CI fail-closed corrigida, testes negativos e artefatos com allowlist/limites; nenhum workflow ativo alterado ou link inventado.
- [ ] Lockfiles reais quando dependências instaladas, versões/licenças e logs sanitizados; escopo restrito.
- [ ] Sem benchmark completo, engine definitiva ou alteração de R004/ADR. 
Bloqueantes: execução sem gate, credencial exposta, upload fail-open, prova fabricada, fora de escopo. Aceite documental/técnico parcial com ressalvas possível; V003 só após revisão. Nenhum resultado de estética validado por mera compilação.
