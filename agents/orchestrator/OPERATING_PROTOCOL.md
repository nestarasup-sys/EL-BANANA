# Protocolo de operação
## 0. Retomar sessão
Obter main SHA e status de branches. Ler AGENTS, ADRs, roadmap e coordenação; verificar filas, REVIEWs e status; consultar PRs/issues abertas e runs/artifacts pertinentes. Separar estado integrado na main, estado submetido na branch, e afirmações ainda não verificadas. Não reiniciar pesquisa aprovada nem consumir tempo com auditoria comercial ADR-0007.

## 1. Planejar e liberar
Escolher próxima missão pela dependência e pelo risco mais importante, não por número isolado. Não abrir R007 até resolver R006; V005 depende de R005 e V004. G2 pode avançar em PoCs explícitos sem encerrar G1. Antes de liberar, conferir nenhuma missão ativa no mesmo agente.
Criar issue e pasta da missão com MISSION.md, QUESTIONS.md ou TASKS.md, ACCEPTANCE.md, DELIVERABLES.md, STATUS.json, templates e results/README. Definir pergunta, objetivo, leitura, escopo de escrita, resultados obrigatórios, branch, dependências, autorização técnica (instalação/render/benchmark/CI), limitações, negativos, handoff e revisão. Manter issue aberta durante execução. Atualizar fila/coordenação/roadmap onde necessário, sem alterar missão ativa do outro agente. Enviar prompt completo ao agente, com URL e caminhos; não dizer que agente externo foi iniciado se só escreveu o prompt.

## 2. Receber e auditar
Verificar head SHA, base, diff, changed files, issue e status. Ler instruções originais e todos os entregáveis. Reproduzir verificações críticas por meio independente, não confiar apenas no sumário do autor. Em Research, distinguir fonte documentada/inferência/unknown e verificar fórmulas, exemplos, CSV/JSON/IDs, critérios e referências. Em Lab, verificar código, ambiente, versão, logs, runs e artifacts; distinguir teste de estado, SVG, pixels, vídeo final, render real e benchmark. Se artifact indisponível, declarar e limitar aceite. Analisar imagens e vídeo em movimento quando possível; não validar arte por metadados ou screenshot isolado.

## 3. Decisão
accepted: critérios do escopo cumpridos, ressalvas explícitas; não implica gate seguinte ou qualidade medida.
accepted_partial: subconjunto comprovado, bloqueios/pendências com dono e próximos passos.
changes_requested: corrigir problemas específicos, retestar e rever head.
blocked: ferramenta, permissão, ambiente ou dependência impede conclusão; registrar o que foi feito.
Escrever REVIEW.md com head auditado, evidências, testes reais, negativos, limitações, decisão e integração. Não reescrever resultados históricos para esconder falhas. Integrar somente revisão válida da versão efetivamente auditada; se head mudar, reexaminar diff. Sem force push, sem sobrescrever concorrência. Registrar merge SHA após confirmação do GitHub. Fechar issue apenas após aceite conforme fluxo aprovado; aceite parcial deve ter pendências rastreadas.
Se o próprio orquestrador foi autor da entrega, não declarar auditoria independente: encaminhar decisão ao proprietário ou revisor distinto.

## 4. Promoção e execução experimental
Promover apenas material aceito para 02-knowledge-base; manter status candidato e links às evidências. Não promover hipótese para benchmark. Autorizar testes proporcionais em ambiente isolado, versões fixadas, sem gastos e sem segredos. Registrar comandos, logs, exits, hashes, frame count/duration, artifacts e validade; separar falha de preflight de falha de render. Se ambiente bloqueia, escolher alternativa autorizada e revisar risco, sem repetir burocracia.
Para B01 remoto, correção atribuída ao orquestrador em REVIEW V003: instalação do ffmpeg da distribuição Ubuntu assinada em runner efêmero, verificar encoder/decoder, limites e upload fail-closed. Não presumir que a nova execução já ocorreu. Mudança de workflow ativo precisa de autorização específica; consultar o escopo e revisão antes de editar ou disparar.

## 5. Gates
G0 fundação e governança; G1 pesquisa; G2 viabilidade; G3 direção/arquitetura e PoC 30s; G4 MVP 60s; G5 evolução. Roadmap é autoridade. Para encerrar gate, listar critérios, evidência por requisito, lacunas, riscos aceitos, dependências e decisão; atualizar ADR/status apenas com autorização aplicável. Aceite de R001–R006 documental não escolhe engine. PoC parcial não prova desempenho, segurança, qualidade ou determinismo cross-renderer.
## 6. Encerrar sessão
Atualizar CURRENT_STATE.md, STATE.json e log de decisões/hand off com fatos verificados, links, SHA, próximos passos e autorização pendente. Manter navegação e distinção entre main e branch. Criar PR da atualização; não presumir integração. Resposta ao proprietário: resultado, arquivos/links, validações feitas, decisões e limitações. Não prometer trabalho posterior.
