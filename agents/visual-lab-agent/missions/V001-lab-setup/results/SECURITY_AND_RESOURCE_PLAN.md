# V001 — Segurança e orçamento de recursos

## Ambiente efetivamente usado

O inventário mediu Windows 11 AMD64, PowerShell 7.6.9, Python 3.12.10, 12 threads lógicas, 16.526.802.944 bytes de RAM total e 2.949.152.768 bytes disponíveis no momento do snapshot. O volume do workspace tinha 16.820.801.536 bytes disponíveis. O processo não estava elevado. `nvidia-smi`, Docker e Podman não foram encontrados; isso não prova ausência física de GPU. O inventário não registra nomes de usuário, hostname, caminhos, IP, env completo ou credenciais.

O sandbox e os limites de job do Windows não foram verificados. Não há cgroup aplicável neste host. Uma clonagem HTTPS do repositório funcionou durante a configuração; egress geral não foi medido. O checkout local não é um runner efêmero nem comprova isolamento. A proposta futura usa runner hospedado `ubuntu-24.04`, mas o modelo de segurança/isolamento desse runner ainda precisa de revisão.

## Código e permissões

- Os scripts V001 são autorais e usam apenas biblioteca padrão. O inventário é somente leitura, não faz requisições de rede e não enumera o ambiente completo.
- Probes executados: versões de Git, GitHub CLI, Node, PowerShell, browsers, FFmpeg/ffprobe; consulta pontual de GPU via `nvidia-smi`. Nenhum pacote foi instalado e nenhuma engine foi executada.
- O smoke chamou apenas a CLI preexistente de FFmpeg/ffprobe com filtros sintéticos locais. Sem entrada remota, arquivos externos, credenciais, administrador, paralelo ou arquivo persistente.
- O build reportou GPL e libx264 habilitado, `nonfree` desabilitado. O caso usou FFV1 em Matroska e PCM, sem libx264/AAC. O binário e o vídeo não foram distribuídos. Procedência exata/checksum do binário instalado são desconhecidos; por isso ele não é proposto como dependência de produção.
- A proposta CI limita `contents: read`, não persiste credenciais do checkout e não declara secrets. Usa apenas um token de execução do GitHub com escopo de leitura para o checkout; nenhum PAT é proposto. Não usa `pull_request_target` e não é workflow ativo.

## Limites observados e propostos

| Item | Limite V001 | Controle/evidência |
|---|---:|---|
| Smoke | 120 s por processo | `subprocess` com timeout; resultado real abaixo do limite |
| Imagem | 640×360 | filtros locais do FFmpeg |
| Duração | 2 s a 30 fps | esperado e medido: 60 frames |
| Worker | 1 | `-threads 1`; sem concorrência criada pelo script |
| Arquivo de mídia | até 90.000.000 bytes | `-fs` do FFmpeg; arquivo observado: 256.812 bytes |
| Scratch total | 100.000.000 bytes | medido: 256.812 bytes; TemporaryDirectory removido ao sair |
| CI proposto | 10 min | `timeout-minutes: 10`; não executado |
| Artifact de setup | 50.000.000 bytes total | verificador stdlib e allowlist de dois JSON; não enviado |
| Retenção proposta | 7 dias | parâmetro de upload; não validado por execução |

Os limites locais de memória/CPU do processo e de disco do diretório temporário não são impostos pelo host; o teste manteve uma única imagem pequena e aplicou timeout e teto de arquivo. O resultado observado é pequeno, mas não prova contenção para outro input.

## Riscos e pendências para G-SEC/G-LICENSE

1. Sandbox local, isolamento entre jobs, egress e limite de recursos continuam não verificados. Para PoC futura: runner/job efêmero, usuário não privilegiado, filesystem de código somente leitura, scratch isolado, egress negado salvo allowlist, sem secrets, limites de CPU/mem/disco/tempo e cleanup verificável.
2. O build local FFmpeg é GPL; não reutilizar/redistribuir sem revisão de origem, flags, encoder e uso. O smoke foi um CLI local efêmero e não alterou licença de engine nem validou exportação de MP4.
3. Remotion, fontes, transitivas, Chromium/OS e licenças comerciais/SaaS precisam de decisão independente. R001 não é parecer jurídico.
4. A proposta de artifact deixa passar apenas `environment.json` e `fixture-validation.json`; não inclui logs crus, caminhos locais, mídia ou frames. Qualquer artifact audiovisual futuro requer gates, allowlist, retenção, custo, consentimento e revisão próprios.

## Uso de CI e gastos

Nenhuma compra, contratação ou runner grande foi solicitado. A abertura da PR acionou o workflow ativo `R&D validation`, que usou um runner hospedado padrão `ubuntu-latest` por alguns segundos e publicou 514 bytes em artifact por 14 dias. A [documentação atual do GitHub](https://docs.github.com/en/billing/concepts/product-billing/github-actions) informa que runners hospedados padrão são gratuitos para repositórios públicos; armazenamento de artifacts é compartilhado com a franquia da conta. O repositório é público, mas não consultei a franquia/dashboard de cobrança do proprietário. Não houve benchmark nem acionamento manual de CI.
