# Handoff V002

**Estado:** `submitted` — renderização bloqueada por gate, adapter puro e proposta corrigida testados. **Branch:** `lab/V002-rendering-poc`. **Commit de entrega:** `1a3dd91462ae02ee187ee02316fac08c16e0b8d7` (relatórios finais registram a CI automática). **PR #20:** https://github.com/nestarasup-sys/EL-BANANA/pull/20. **Issue #18:** referenciada pela PR e permanece aberta. Nenhum aceite/autoaprovação registrado.

## Gates e decisão solicitada

- Backend Playwright/Chromium/FFmpeg: autorizar execução só em ambiente efêmero não privilegiado com sandbox confirmado, egress de instalação allowlisted, render offline, filesystem de código read-only, scratch separado, recursos limitados e revisão de licença/proveniência do encoder/browser.
- Remotion 4.0.549: confirmar elegibilidade concreta e sem custo para quem opera o projeto; confirmar escopo de avaliação/uso de agente e versão de termos. Sem isso, permaneça bloqueado.
- CI/artifacts: revisar a nova proposta fail-closed; não ativada por este agente.

## Evidências

- B01 SHA-256: `516fbe7ee7e20f43d96082b53c4e64959126da23d5a9bb4fb2632648eb7b88de`.
- `b01_state.py` produz state e SVG-fonte; testes stdlib passaram. Validador V001 (11) e testes existentes (14) passaram.
- Inventário V002 real em `ENVIRONMENT.json`; host Windows, Python 3.12.10, Node 24.22.3, Chrome/Edge observados, Docker/Podman ausentes, sandbox e egress não verificados. Build local FFmpeg GPL sem proveniência confirmada.
- Artefato renderizado, PNG, MP4/MKV, frames decodificados, contact sheet e QA visual: nenhum. `RENDER_MANIFEST.json` usa `not_run`/`blocked`; nenhuma métrica inventada.
- O workflow ativo preexistente rodou automaticamente na abertura da PR: run #28 success; `rd-validation`, 514 bytes, digest `sha256:4ca27c6a44cde5b718b172176c258497395fe8b38c7c3949ff548cdf4ffc4e3f`, expira 2026-12-27 18:39:19 UTC. Não contém mídia V002 e não é execução da proposta inativa.
- Teste de symlink: host negou a criação; teste skip, limitação real a verificar em ambiente Linux/Windows com symlink permitido.

## Alterações de CI

`12-visual-lab/infrastructure/V002/workflow-proposal.yml` é arquivo inativo fora da pasta de workflows. Upload só prossegue após sucesso global, validação e `budget_check`; o helper faz allowlist e teto. Não tocar workflow ativo nesta revisão.

## Sugestão para retomada da V002

1. Disponibilizar executor efêmero isolado, sem credenciais e com contenção observável.
2. Confirmar elegibilidade Remotion ou manter o candidato bloqueado; sem contratação.
3. Fixar dependências e browser exatos com integridade/licenças, instalar via origem allowlisted e render offline.
4. Produzir frames 0/37/74/112/149 e repetir em ordem diferente; comparar state/pixel hashes no mesmo ambiente. Só depois considerar 150 frames, encode autorizado, ffprobe e QA em movimento.

V003 não foi iniciada. Este handoff solicita avaliação e desbloqueio de pré-condições; não solicita merge automático.
