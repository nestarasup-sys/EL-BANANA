# V002 — Preflight, licenças e gates

Registro de 2026-12-13. Nenhuma dependência nova foi instalada. Os estados abaixo são evidências observadas/procedentes, não aprovação dos gates, que cabe ao Orquestrador.

## Ambiente e segurança

| Componente | Evidência observada | Estado para execução |
|---|---|---|
| Host | Windows 11 AMD64, Python 3.12.10, Node v24.22.3, runner local da tarefa | `G-ENV measured`, não equivale a runner isolado |
| Isolamento | Inventário V001/V002 registra sandbox e egress como não verificados; Docker/Podman ausentes; limites de job-object/cgroup não aplicáveis/não medidos; usuário sem admin | `G-SEC blocked` para Chromium/Playwright, Remotion e render FFmpeg neste host |
| Chromium | Chrome 159.0.8154.58 e Edge 159.0.4402.55 aparecem no inventário. Não é a revisão Chromium fixada/empacotada por Playwright 1.66.0; sandbox efetivo não inspecionado | `not_run`; nenhum browser iniciado |
| FFmpeg/ffprobe | 8.1.2-full_build.www.gyan.dev; GPL, libx264 habilitado, nonfree desabilitado. Inventário não verificou hash/proveniência do binário | `blocked_license/security`; nenhum encode/decode V002 |
| Recursos | Alvo futuro máximo: 640×360, 30 fps, 150 frames, 1 worker, 10 min, subprocesso 120 s, scratch 250 MB, mídia 25 MB, artifact 50 MB. O host não comprova contenção desses limites | `unknown`; limite não pode ser alegado como imposto |
| Credenciais/rede | Inventário é sanitizado; não inspecionei nem divulguei variáveis de ambiente. Sem instalação ou requests de dependência | Sem rede usada para instalar; egress do processo não testado |

## Backend independente

Playwright 1.66.0 e sua licença Apache-2.0 foram candidatos documentais em R001, não instalados. Chromium e dependências nativas têm licenças/proveniência separadas; Chrome/Edge do host não substituem o browser fixado. O FFmpeg local é GPL e sua procedência exata não foi verificada. `G-SEC` e `G-LICENSE` não estão liberados para render/encode. Código stdlib autoral não executa navegador nem encoder e foi testado isoladamente.

## Remotion

R001 identificou Remotion 4.0.549 e licença própria no tag. A fonte oficial do tag v4 deve governar essa versão; a página oficial de termos v4 declara explicitamente seu escopo, enquanto os documentos v5 são uma licença distinta. A documentação de preço/licença atual descreve planos gratuitos apenas para categorias elegíveis e planos comerciais pagos para categorias que não se qualificam. Não há evidência versionada sobre a natureza jurídica, contagem de pessoas ou categoria do operador deste projeto. Assim, a elegibilidade concreta para uso sem custo permanece `unknown`, logo `blocked_license`; a missão veda assumir elegibilidade ou contratar. Não instalei nem executei Remotion, React, TypeScript ou transitivas.

Fontes primárias consultadas em 2026-12-13:

- [License Remotion v4.0.549](https://github.com/remotion-dev/remotion/blob/v4.0.549/LICENSE.md)
- [Terms v4.0](https://www.remotion.dev/docs/terms-4-0) — declara que se aplica à versão 4.0.
- [Pricing / eligibility](https://www.remotion.dev/docs/license/pricing)
- [License FAQ](https://www.remotion.dev/docs/license/faq)
- [Mudanças v5](https://www.remotion.dev/docs/license/5-0-changes) — versão separada; não usada como licença do candidato v4.
- [Playwright Docker guidance](https://playwright.dev/docs/docker) — referência de sandbox/container, não prova de isolamento deste host.
- [GitHub Actions security hardening](https://docs.github.com/en/actions/reference/security/secure-use).

Nenhum parecer jurídico é inferido. Para desbloquear Remotion é necessária confirmação documentada de qual entidade/indivíduo usa a versão e de que a finalidade e elegibilidade correspondem à licença aplicável, além de ambiente seguro.

## Gates resumidos

| Gate | Backend independente | Remotion |
|---|---|---|
| G-ENV | `pass` apenas para inventário; instalação reproduzível não preparada | Idem |
| G-SEC | `blocked` neste host | `blocked` neste host |
| G-LICENSE | `blocked` para FFmpeg local sem proveniência e cadeia Chromium/deps não fixada | `blocked_license`: categoria de elegibilidade não demonstrada |
| G-FIXTURE | `pass` estrutural herdado de V001 e validado novamente | Idem |
| G-CI | proposta inativa corrigida e testada; sem aprovação para ativar | Idem |

Como `G-SEC` bloqueia ambos, nenhum engine foi executado. Nenhum lockfile fictício foi criado: não há package install nesta missão.
