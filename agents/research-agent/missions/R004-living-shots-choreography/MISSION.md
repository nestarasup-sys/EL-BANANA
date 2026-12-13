# R004 — Living Shots, coreografia multicamadas e câmera virtual
Orquestrador geral → Research Agent | Gate G1 | ready | [Issue #15](https://github.com/nestarasup-sys/EL-BANANA/issues/15)

## Objetivo
Investigar como sustentar um plano longo, visualmente rico e narrativamente claro, sem depender de cortes artificiais. Transformar a direção dinâmica aprovada, a gramática de movimento R002 e as decisões de ritmo R003 em proposta de arquitetura de composição temporal neutra de engine: múltiplas ações simultâneas, hierarquia, foco, identidade persistente, câmera motivada e repouso. Não implementar nem aprovar a arquitetura definitiva.

## Leitura obrigatória
AGENTS global/local, RESEARCH_PROTOCOL e fila; 00-vision/dynamic-direction.md; 05-architecture/dynamic-systems.md; 06-specifications/dynamic-timeline.md, creative-controls.md e qa.md; 08-design-system/motion-language.md e attention-continuity.md; 02-knowledge-base/motion-language-R002.md e pacing-R003.md, revisões e resultados de R002/R003; ADR-0005/0006; 12-visual-lab/PROTOCOL.md e LAB-002/006/007. V001 continua independente.

## Frentes
1. Staging de plano contínuo: mudança de intenção, foco, relações espaciais, composição que evolui, ação principal/secundária/ambiental, pausa, simultaneidade e continuidade. Investigar trade-offs contra cortes e como reconhecer cortes disfarçados.
2. Coreografia: modelo de eventos, DAG, dependências, offsets, canais de propriedade, conflitos, blends explícitos, lifetime, z-order, máscaras, oclusões, âncoras, hierarquia de transforms, world/screen, estado persistente de objetos e handoffs. Ações funcionais por frame e seed, sem ordem de visita implícita. Distinguir identidade, motivo e dado.
3. Câmera virtual: transformações 2D, pan, zoom, tracking, lead room, rotação, parallax, câmera fixa, composição relativa, HUD screen-space, easing e continuidade, safe areas e limites de conforto. Investigar quando mover câmera vs mover objetos/recompor/cortar. Não prescrever amplitudes ótimas universais.
4. Atenção e carga: orquestrar onsets, picos, ações de fundo, leitura, oclusão, comparação relacional e repouso. Foco de camada planejado não é olhar medido; aprofundamento de percepção em R008.
5. Especificação candidata de LivingShotSpec e action graph: contratos, invariantes, pseudocódigo puro, casos negativos, compatibilidade v0.2 e evolução v0.3 proposta; sem alterar schemas ou implementar engine.
6. Protocolo de validação LAB-002/006/007: variantes, controles, frames críticos, rubrica, métricas objetivas e limites. Preservar protocolos R002/R003, indicar refinamentos.

## Caso obrigatório
Planejar um único Living Shot de 20s/600 frames/30fps, com narrativa autoral, beats contíguos, múltiplas camadas visuais simultâneas e independentes, três famílias integradas por função, objeto(s) persistente(s), eventos causais, mudança de foco, câmera motivada ou fixa com justificativa e repouso. Incluir manifesto JSON conceitual (não schema aprovado), posições/estados, canais e intervalos, DAG e handoffs. Demonstrar por cálculos e pseudocódigo que cada ação pode ser amostrada por frame, não afirmar execução. Incluir alternativa sem câmera e alternativa com menos concorrência (mesmo conteúdo e duração) e prever contraprovas. Não impor número de beats universal; foco/legibilidade precisam de preview futuro.

## Método e limites
Fontes primárias/profissionais e técnicas verificáveis (animação, cinematografia, composição/transformações, grafos, percepção e normas quando pertinentes), datas, versões, localizadores e limitações. EVD-R004-XXX; documented/inferred/unknown. Sem copiar filmes, imagens ou código protegido, sem instalação/render/benchmarks/CI, sem escolha de engine, sem mudanças de ADR/schema/Visual Lab. Nenhum estudo humano ou medição inventada. R005/R008 aprofundam tipografia e percepção.
Branch research/R004-living-shots-choreography; escrever somente results/ e STATUS.json da missão; PR referenciando #15 sem fechar issue. Não iniciar R005.
