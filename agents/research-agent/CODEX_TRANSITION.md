# Research Agent — transição para Codex
Decisão do proprietário em 2026-12-14. Migração antecipada para R010: conversa Web travou, R010 já estava liberada. Proprietário informa que preparou projeto Codex e enviou R010. R011 permanece planned, não liberada.
## Estado verificado na transição
Main observada: 1a1525438f1150725243f857446c04f845da2fe0. Branch research/R010-aesthetic-intelligence existe no SHA 12bee5da3e86e02be0ac249fc9652950ea9bafcf (estado inicial); results/README.md diz Aguardando execução, STATUS ready, Issue #41 aberta, nenhuma PR R010 observada. Não sabemos se houve texto não publicado no chat antigo. R001–R009 integradas e preservadas. Não afirmar perda de texto local ou aprovação R010.
## Ambiente
Clone exclusivo EL-BANANA-Research, separado do Lab, mesmo GitHub. Se ainda não existir clone, em pasta vazia usar git clone https://github.com/nestarasup-sys/EL-BANANA.git . ; se já existe, verificar remote e working tree. Não criar outro repositório, apagar alterações, compartilhar working tree, inserir tokens ou usar força. Permissões normais e rede autorizada.
## Retomada R010
O Codex é o executor responsável; não iniciar segunda entrega no Web. Verificar git status, remote, branch e fetch; atualizar a base quando seguro, sem sobrescrever trabalho local/remoto. Usar a branch existente research/R010-aesthetic-intelligence e Issue #41; se já está trabalhando nela, continuar. Se surgirem resultados publicados, inspecionar e aproveitar os válidos. Ler AGENTS global/local, RESEARCH_PROTOCOL, MISSION_QUEUE, missão R010 e índices R001–R009. Entregar os onze resultados originais da R010, escopo documental, sem engine, render, instalação ou serviço pago. Push normal e PR para main, Refs #41. Não iniciar R011 nem autoaprovar.
## Missões seguintes
Após auditoria e liberação formal da R011, seguir instruções específicas, branch/issue/escopo/testes permitidos. Separar equipe atual de P&D da futura arquitetura interna de produção. Ensaios locais com mocks somente quando autorizados. Não chamar outros agentes ou APIs pagas automaticamente.
## Observação
Proprietário informa preparação local; orquestrador não inspecionou filesystem ou chat Codex. GitHub é fonte do estado publicado.

## Atualização após R010
PR44 integrada, aceite documental com ressalvas. R011 liberada Issue45, branch research/R011-agent-orchestration, [missão](missions/R011-agent-orchestration/MISSION.md). Não repetir R010. Mock local stdlib autorizado exclusivamente conforme R011; R012 futura.
