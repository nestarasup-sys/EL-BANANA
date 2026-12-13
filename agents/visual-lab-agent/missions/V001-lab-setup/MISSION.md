# V001 — Preparação do ambiente experimental do Visual Lab
Emitida pelo Orquestrador Geral | Executor: Visual Lab Agent | Gate: preparação G2 | Estado: ready | Issue #12

## Missão
Preparar a infraestrutura de experimentação antes de instalar engines ou iniciar comparações. Transformar o plano de R001 em uma base reproduzível e segura para testes futuros. Produzir utilitários mínimos de infraestrutura, fixtures autorais e validações executadas onde disponíveis. Não desenvolver o produto.

## Leitura obrigatória
AGENTS.md global/local, agents/COORDINATION.md, 00-vision/dynamic-direction.md, 04-experiments/G2-PREPARATION.md, 03-benchmarks/README.md, 12-visual-lab/PROTOCOL.md e BACKLOG.md, R001 REVIEW.md e results/{EXPERIMENT_PLAN.md,LICENSES.md,TECHNICAL_REPORT.md}. Ler TASKS.md, SECURITY_AND_GATES.md, DELIVERABLES.md, ACCEPTANCE.md. R002 está liberada em paralelo; não alterá-la nem esperar sua conclusão.

## Ações autorizadas
- Inventariar ambiente de execução realmente disponível, ferramentas e capacidades de CPU, RAM, disco, runtime e Git/CI; sanitizar saída.
- Criar scripts stdlib para inventário/validação, testes e fixtures neutras B01–B04, com seeds e intervalos coerentes; preservar protocolo R001. Registrar fonte/build de encoder e política de licenciamento; não redistribuir fonte sem autorização.
- Rodar testes existentes e os novos, se possível. Smoke opcional e limitado de FFmpeg/ffprobe já disponível e licitamente utilizável, com formas/cores e tom sintético autorais, sem engine; verificar frames e duração. Não instalar pacotes para contornar indisponibilidade. Não confundir esse teste com render artístico/benchmark.
- Preparar manifesto de dependências e proposta de workflow manual (arquivo inativo), com política de artifacts e orçamento. Não criar workflow ativo ou executar código externo sem revisão.

## Proibições
Sem instalação/execução de Remotion ou outras engines, benchmark E01/E02/E06, decisão definitiva de stack, produção de engine, render artístico dos LAB-001–010, compras, segredos, mudança de workflows ativos, edição de pesquisa/ADR ou merge. Licenciamento e ambiente precisam de aprovação posterior.

## Área de escrita
Branch lab/V001-lab-setup a partir de main atualizada. Somente esta pasta de missão (results/ e STATUS.json) e 12-visual-lab/infrastructure/V001/. PR vinculada à Issue #12, sem closing keyword. Não tocar em outros arquivos. Se houver impedimento de ferramentas, registrar blocked ou submitted com ressalvas, entregar o que for possível.
Ao final, apresentar evidências e pedir revisão. Não iniciar V002.
