# R001 — Investigação de engines e infraestrutura de renderização
**Emitida pelo:** Orquestrador geral | **Executor:** Research Agent | **Estado inicial:** ready | **Gate:** G1 | **Issue:** [#1](https://github.com/nestarasup-sys/EL-BANANA/issues/1)

## Contexto
EL-BANANA pretende receber "Crie um vídeo de 1 minuto com 25 planos sobre [tema]" e gerar roteiro, storyboard, planos visualmente originais, montagem, QA e MP4 por código. Três famílias: animação 2D, tipografia cinética, motion graphics. Cada plano tem propósito, Visual DNA, diversidade ou complementaridade e continuidade. A aplicação ainda não existe. Remotion + React + TS é uma hipótese, não um vencedor.

## Objetivo
Determinar, com evidências atuais e comparáveis, quais engines e backends são tecnicamente apropriados para o motor visual e quais precisam de PoC. Entregar recomendação provisória, alternativas, riscos, custos/licenças e plano de benchmark. Não escolher a engine definitiva; decisão do orquestrador após experimentos G2.

## Leitura obrigatória
AGENTS.md na raiz, 00-vision/README.md, 01-research/tracks/rendering.md, 01-research/tracks/performance.md, 03-benchmarks/README.md, 04-experiments/README.md, 05-architecture/README.md, 06-specifications/creative-controls.md, 09-decisions/ADR-0002.md. Ler também QUESTIONS.md, BENCHMARK_PROTOCOL.md, DELIVERABLES.md e ACCEPTANCE.md desta missão.

## Candidatos obrigatórios
1. Remotion + React/TypeScript (hipótese).
2. Motion Canvas (TypeScript, animação programática).
3. Manim (Python, animações vetoriais/matemáticas).
4. Backend próprio SVG/Canvas com Chromium/Playwright/Puppeteer + FFmpeg (avaliar o custo de construir timeline, sincronização e render).
5. Backend WebGL via PixiJS ou Three.js + captura determinística (examinar como extensão ou alternativa; não confundir biblioteca gráfica com engine de vídeo).

Investigar ainda GSAP, D3, Lottie e Rive apenas como complementos ou alternativas de componentes quando relevantes; justificar escopo. Acrescentar candidato somente com justificativa documentada. Separar engine, biblioteca de animação, backend de desenho, runtime, encoder e orquestrador.

## Fases da missão
A. Mapear arquitetura, versão estável, manutenção, documentação, exemplos oficiais e licenciamento.
B. Responder perguntas técnicas e artísticas por candidato com IDs de evidência.
C. Investigar limites e contraprovas: timing, fontes, áudio, partículas, transições, headless, composição, performance, segurança, render distribuído e experiência de agentes.
D. Preencher matriz ponderada, distinguiendo capacidades documentadas e métricas não executadas.
E. Especificar benchmark reproduzível E01/E02 e E06, com cenas equivalentes e critérios prévios. Se o ambiente permitir, executar somente smoke tests mínimos e seguros, isolados, sem segredos e com versão fixada; benchmark completo e novas automações de render ficam em G2, após aprovação. Nenhum teste é obrigatório se a ferramenta faltar: documentar.
F. Entregar todos os arquivos definidos; apresentar recomendação condicional e pedir revisão ao orquestrador.

## Restrições
Não iniciar app/engine de produção, criar dependência definitiva, modificar ADR para accepted, contratar serviço, consumir recursos pagos, adicionar secrets ou publicar material privado. Não usar imagens/vídeos externos nos testes. Fontes e áudio precisam de licença registrada. Não inventar resultados. Se todas as fontes não forem acessíveis, declarar bloqueio parcial. Não executar código desconhecido com credenciais ou acesso de escrita.

## Resultado esperado
Um dossiê que permita decidir quais candidatos testar primeiro, por quê, quais critérios são eliminatórios e o que ainda não se sabe. Entrega via PR; status submitted, não accepted. O orquestrador revisará antes de autorizar G2.
