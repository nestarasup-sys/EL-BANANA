# Research Agent — transição para Codex
Decisão do proprietário em 2026-12-14. R010 continua no ChatGPT Web. R011 planejada para Codex, ainda não liberada. Não iniciar nem criar branch da missão até auditoria e ordem do orquestrador.
## Preparação local (uma vez)
1. Criar pasta vazia exclusiva, por exemplo EL-BANANA-Research, fora do clone do LAB.
2. Dentro dela, com Git instalado e autenticação normal do proprietário, executar:
```sh
git clone https://github.com/nestarasup-sys/EL-BANANA.git .
git status --short
git branch --show-current
git remote -v
```
O destino `.` exige pasta vazia. Não executar `git init`, criar outro repositório remoto, copiar node_modules do LAB ou inserir tokens em comandos/documentos. Se já houver clone, verificar remote e working tree antes de atualizar; não apagar alterações.
3. Abrir projeto local Codex apontando para a raiz desse clone; chat exclusivo Research. O LAB mantém seu próprio projeto/pasta. Usar permissões normais com menor acesso necessário; rede apenas para GitHub e pesquisa oficial conforme autorização. Sem full access indiscriminado, segredos ou gastos.
## Prompt de preparação (não executa missão)
Você é o Research Agent do EL-BANANA. Este é seu clone exclusivo. Confira git remote, branch e estado local; leia AGENTS.md da raiz, agents/research-agent/AGENTS.md, README.md, RESEARCH_PROTOCOL.md, MISSION_QUEUE.md, agents/COORDINATION.md e ADR-0007. Reconheça o estado das missões a partir da main e prepare-se para a R011. Não crie branch, commit, PR, não altere arquivos, não execute R011/R012. Aguarde a ordem de missão formal. Informe SHA e se há bloqueio de acesso. Não altere o trabalho do Lab.
## Após liberação
A ordem formal R011 fornecerá branch, issue, diretório, entregáveis e testes autorizados. Atualizar main com fast-forward somente se working tree limpa, criar branch exclusiva a partir de main atualizada, registrar SHA de base. Ler índices curados e referências relevantes R001–R010; não repetir pesquisa aprovada. Pesquisa com fontes rastreáveis e pequenos ensaios analíticos/mocks conforme missão. Submeter resultados no escopo, testes reais e lacunas, push e PR para main, sem autoaprovação/merge/force push. O orquestrador audita. R011 não é autorização para construir a engine, executar APIs pagas ou acionar agentes automaticamente.
## Referência operacional
Codex pode utilizar AGENTS.md para orientação de repositório; ver documentação OpenAI https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex e https://developers.openai.com/blog/mastering-codex-remote-for-engineering . Clone separado é escolha operacional do EL-BANANA para reduzir conflito local e facilitar onboarding; worktree separado é alternativa, não exigência. Nenhuma pasta local foi criada pelo orquestrador.
