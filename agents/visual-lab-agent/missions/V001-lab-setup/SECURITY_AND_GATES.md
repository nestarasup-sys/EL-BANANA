# Segurança e gates V001
## Limites autorizados
Somente trabalho de preparação, ferramentas preexistentes, stdlib, código próprio, fixtures e smoke técnico sem engine. Sem recursos pagos ou credenciais. Limite proposto/mandatório para smoke: 120s por execução, resolução até 640×360, duração até 2s, até 1 worker; scratch máximo 100 MB. Não executar se não puder controlar espaço/tempo razoavelmente; registrar lacuna. Para inventário e testes, limites proporcionais e comandos com timeout quando disponíveis. Não afirmar que isolamento foi garantido se ambiente não permite verificar.

## Gates para V002 (avaliados pelo orquestrador)
- G-ENV: ambiente/versões/recursos identificados; plano de instalação e lockfiles reproduzíveis.
- G-SEC: isolamento, ausência de segredos, rede e permissões mínimas, limites, revisão de código/dependências.
- G-LICENSE: licença da versão e finalidade de cada engine confirmada; condições comerciais/SaaS ainda abertas se irrelevantes à avaliação, mas não liberar uso não confirmado. Fontes e encoder com proveniência; revisão jurídica quando necessária.
- G-FIXTURE: B01–B04 neutras validadas; critérios originais preservados.
- G-CI: proposta de workflow e orçamento revisáveis; publicação de artifacts sem dados privados.
Gate pendente não é falha de pesquisa por si só; é bloqueio para ação correspondente. O agente não marca gate como aceito sozinho. Smoke e CI real opcionais nesta missão. Nenhum benchmark completo ou engine de produção autorizado.
