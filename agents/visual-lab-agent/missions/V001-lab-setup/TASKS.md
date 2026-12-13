# Plano de execução V001

## A — Inventário real
Registrar UTC, commit, OS e arquitetura, CPU/threads, RAM/disco disponíveis (limites de container/cgroup se acessíveis), GPU se disponível, Node/Python, Git, browser e FFmpeg/ffprobe existentes; comando, saída sanitizada, exit code e indisponibilidade. Não coletar env completo, hostname pessoal, caminho de usuário, IP, tokens ou credenciais. Distinguir ambiente local do runner futuro; não extrapolar.
Criar script stdlib reproduzível e JSON de ambiente. Confirmar versões/checagens sem instalar software. Registrar se sandbox, egress, usuário e limites são de fato verificáveis.

## B — Dependências e licença
Mapear Remotion/React/TS, SVG/Canvas, Playwright/Chromium, FFmpeg, fontes e complementos candidatos. Registrar versões sugeridas, origem primária, licença, compatibilidade, lacunas e gate. Usar versões pesquisadas em R001 como hipótese, confirmar quando necessário; não usar latest. Não criar lockfile fictício; propor lockfile real só após autorização de instalação. Separar avaliação, comercial, SaaS, redistribuição e codecs. Nenhuma contratação; não presumir elegibilidade do proprietário.

## C — Fixtures engine-agnostic
Materializar JSON/gerador autoral neutro conforme R001: B01 geometria/parallax/morph, B02 palavras PT-BR e máscara com fonte ainda a licenciar, B03 partículas 100/1000/5000 e PRNG comum xorshift32 seed 709, B04 300 frames/10s com overlap 15 frames e PCM sintético previsto. Preservar 1920×1080/30fps de benchmark; smoke 640×360 ou menor separado. Validar IDs, frames inteiros, intervalos, seed, bounds, contagem, duração, overlap e parâmetros. Incluir testes negativos (intervalo errado, seed inconsistente, frame faltante ou contagem incorreta). Não criar adapters ou código de render de engine. B05 25 planos, B06 plano vivo 20s e B07 ritmo variável ficam para gates posteriores.

## D — Smoke técnico (opcional)
Se FFmpeg e ffprobe já existirem e forem autorizados no ambiente, executar caso pequeno de 2s, 30fps, 60 frames, até 640×360, com padrões sintéticos de formas/cores e áudio seno autoral opcional, sem imagem externa. Escolher encoder disponível/licenciado, registrar build/config, comando exato e exit code; usar timeout. Conferir streams, CFR, 60 frames decodificados, duração e checksum; se codec não for MP4 compatível, marcar limitação. Não baixar binários nem usar opções de rede. Se indisponível, declarar not_run e motivo. O resultado não mede engine, qualidade artística ou performance comparativa.
Binários somente em scratch ignorado ou artifact autorizado; não adicionar ao Git. Limpar apenas scratch próprio após checksums.

## E — CI e artifacts
Propor workflow inativo em workspace, por exemplo workflow-proposal.yml, com workflow_dispatch após aprovação, contents:read, checkout sem persistência de credenciais, actions revisadas/pinadas, timeout, limites, sem secrets nem pull_request_target, outputs sanitizados e allowlist, retenção 7 dias proposta, tamanho máximo 50 MB total por job de setup. Não colocar proposta em .github/workflows. Não prometer run/artifact que não existe. Se CI não disponível, apresentar comando local e proposta revisável.

## F — Verificação e handoff
Executar testes disponíveis, registrar resultados e bloqueios. Entregar arquivos definidos, PR e status. Recomendar V002 somente se gates atendidos ou com condições explícitas.
