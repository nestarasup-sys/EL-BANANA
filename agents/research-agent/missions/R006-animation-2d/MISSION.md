# R006 — Animação 2D avançada e direção procedural
Orquestrador Geral → Research Agent | G1 | ready | [Issue #24](https://github.com/nestarasup-sys/EL-BANANA/issues/24)

## Objetivo
Investigar como criar animação 2D expressiva, original e visualmente rica somente por código: personagens estilizados, objetos, cenários, ações e transformações. Converter fundamentos profissionais em modelos operacionais para agentes capazes de encenar uma ideia, não apenas mover formas. Integra R002 (movimento), R003 (ritmo), R004 (coreografia/câmera) e R005 (tipografia). Neutro de engine.

## Leitura
AGENTS global/local, RESEARCH_PROTOCOL, fila, ADR-0005/0006/0007, direção v0.2, dynamic-systems, dynamic-timeline, creative-controls, qa, motion-language, attention-continuity, revisões e índices R001–R005, B01/V002 e LAB-003/006/007. V003 independente. Uso pessoal: registrar origem/versão/licença básica de fontes e dependências, sem pesquisa comercial ou burocracia redundante.

## Frentes
1. Direção de arte 2D: silhueta, formas, linguagem visual, staging, poses-chave, linha de ação, composição, profundidade, cor, textura procedural e cenários; personagem/objeto por função narrativa, não quotas de estilos.
2. Rigging 2D: hierarquia, pivôs, transformações, juntas, FK, IK planar de dois segmentos, limites, bend direction, singularidade, alvos inalcançáveis, continuidade e controle de poses; distinguir rig de representação visual. Investigar deformação por segmentos/mesh/paths, volume aparente e constraints.
3. Movimento expressivo: antecipação, arcs, timing/spacing, squash/stretch, follow-through, locomotion, contatos, ações manuais, expressões faciais estilizadas, mudanças de peso, poses de repouso, ciclos e transições; implementar conceitualmente por frame/seed, não state temporal implícito. Não exigir anatomia realista nem ciclo perfeito para todas as ações.
4. Geometria: curvas Bézier, comprimento de arco, path correspondence, morphing topológico, stroke reveal, masks/clips, shape decomposition, boolean ops e limites de SVG/Canvas; procedural illustration com componentes reutilizáveis e composição original. Evitar morph de dados/texto que perde semântica.
5. Cenário/câmera/coreografia: parallax, staging e oclusão, objeto persistente, contato em world space, handoffs, múltiplos personagens/objetos, integração com tipografia/motion e Living Shots. Distinguir ação secundária e ruído.
6. Contrato candidato Animation2DLayerSpec: rig, anchors, geometry, poses, tracks, constraints, FK/IK, contact, topology, deterministic inputs, diagnostics; compatível conceitualmente v0.2 e candidatos R004/R005. Sem alterar schema ou escolher renderer.
7. Catálogo de técnicas com exemplos, condições e contraindicações; refinamento LAB-003 (20 morphs) e LAB-006 (coreografia), interface LAB-007; propor curva de articulações de B01 como extensão separada, preservando fixture original. Critérios de QA e negativos; sem executar.

## Caso obrigatório
Planejar uma composição original contínua de 18s/540f/30fps, 2D dominante, com personagem estilizado ou mecanismo articulado e objeto persistente, pelo menos uma ação de contato/transferência, poses, causa/reação, morph motivado ou deformação, movimentos simultâneos subordinados, mudança de foco e repouso. Integrar tipografia/motion quando narrativamente úteis; não quota. Especificar rig, comprimentos, pivôs, poses e trajetórias, limites e contatos, beats, eventos e canais; manifesto JSON conceitual. Comparar duas alternativas de pose/coreografia/câmera com conteúdo/duração equivalentes; explicitar confounds. Incluir cálculo FK e exemplo IK alcançável/inalcançável, escolha de ramo e continuidade; casos negativos. Não alegar render ou anatomia/percepção validadas.

## Método e limites
Fontes primárias/profissionais: autores e literatura de animação, geometria, rigging e computação gráfica, especificações SVG/Canvas, documentação técnica e estudos pertinentes. Verificar versão/data/localizador; evidência EVD-R006-XXX, documented/inferred/unknown, exemplos autorais e contraprovas. Sem copiar personagens, filmes, imagens, código ou assets protegidos. Sem instalação, render, engine, benchmark ou estudo humano. Não mudar CI, ADR, schemas, V003 ou R007. Branch research/R006-animation-2d; escrever apenas results/ e STATUS.json da missão; PR referenciando #24 sem fechar. Aguardar revisão.
