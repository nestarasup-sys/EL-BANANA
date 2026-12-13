# R002 — Princípios profissionais de animação e gramática de movimento
Emitida pelo orquestrador geral | Executor: Research Agent | Gate G1 | Estado: ready | [Issue #10](https://github.com/nestarasup-sys/EL-BANANA/issues/10)

## Objetivo
Transformar conhecimento profissional de animação em regras de direção e movimento que um agente possa aplicar a composições originais code-only. Não basta listar os 12 princípios: investigar quando, por quê, como programar, como combinar ações e como verificar. O resultado deve alimentar Motion Language System, Multi-layer Choreography, Attention Director e Visual Lab. A escolha de engine permanece aberta.

## Contexto obrigatório
Leia AGENTS.md global/local, 00-vision/dynamic-direction.md, 05-architecture/dynamic-systems.md, 06-specifications/dynamic-timeline.md, 08-design-system/motion-language.md, attention-continuity.md, ADR-0005/0006, 12-visual-lab/PROTOCOL.md e estudos LAB-001/003/006/007; revisão R001. Quantidade de planos automática, duração exata, planos vivos, beats internos, camadas simultâneas, foco, pausas e três famílias combináveis.

## Escopo de pesquisa
1. Princípios clássicos de animação e sua aplicação moderna a design/motion: timing, spacing, squash/stretch, antecipação, staging, pose-to-pose/straight-ahead, follow-through/overlapping action, slow in/out, arcos, ação secundária, exaggeration, solid drawing e appeal. Contextualizar sem tratá-los como mandamentos universais.
2. Física estilizada e linguagem: peso aparente, impulso, inércia, elasticidade, mola amortecida, atrito, settle, reação, overshoot, stagger, ritmo e pausa. Funções de frame, curvas de easing, keyframes, trajetórias, interpolação e seed; evitar CSS temporal e estados irreproduzíveis.
3. Aplicação por família: 2D (rigging, poses, silhueta, deformação, parallax), tipografia cinética (legibilidade, hierarquia, ritmo, entradas de palavras/letras, deformação controlada), motion graphics (formas, partículas, redes, transformação e dados).
4. Plano vivo: combinar ações principais, secundárias e ambientais; coordenação temporal, dependência causa/reação, handoffs de foco, continuidade de objetos, câmera motivada, movimento concorrente e espaço de repouso.
5. Qualidade: anti-padrões, exceções, conforto, legibilidade, comparação entre movimento expressivo e movimento gratuito. Criar rubrica verificável e limitar métricas substitutas de qualidade.

## Método
Pesquisar fontes primárias e referências profissionais de qualidade (autores originais, publicações/educação reconhecida, papers quando pertinentes, documentação técnica). Não copiar capítulos, ilustrações ou trabalhos; citar e parafrasear, produzir exemplos autorais. Fontes candidatas não são evidência até verificadas. Comparar abordagens tradicionais e programáticas; documentar discordâncias. Usar IDs EVD-R002-XXX. Responder QUESTIONS.md e entregar DELIVERABLES.md; critérios em ACCEPTANCE.md.

## Limites
Pesquisa e especificações apenas. Pode fornecer pseudocódigo matemático autoral e tabelas de frames; não instalar engine, rodar benchmarks, gerar render ou alterar CI. Não reproduzir mídia externa. Não inventar testes. Não resolver integralmente R003/R004/R005: aprofundamentos ficam para próximas missões. Propor experimentos LAB-001/003/006 e interface com LAB-007, não executá-los.
Branch research/R002-animation-principles, pasta results/, PR referenciando #10; não fechar issue nem promover status accepted.
