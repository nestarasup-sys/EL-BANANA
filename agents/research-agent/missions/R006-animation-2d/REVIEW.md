# R006 — Revisão do orquestrador, 2026-12-13
Decisão: accepted documentalmente com ressalvas. PR #26, head e7eb51848e2aefffe586f962213205747b37f0c8, merge 1aa25e224d34cee252227e73ca0f9eedd001767b.
## Auditoria
- Onze entregáveis, diff restrito; CSVs 10/8 colunas, 32 evidências únicas (29 documented, 2 inferred, 1 unknown), 42 técnicas únicas, zero refs órfãs no catálogo. Auditoria documental de rastreabilidade, não revalidação de todas as fontes.
- Gramática de atuação, rig/representação separados, FK/IK planar, contato, morphing, cenários e coreografia. Fórmula 2R verificada independentemente por lei dos cossenos e FK.
- JS independente sobre manifesto: 5 beats contíguos 540f, 13 eventos sem ciclo/offset inválido, foco dentro de lifetime; ações 19/15/19, triggers, intervals, from/to e writers verificados. 1620 amostras analíticas (540 por variante): residual IK máximo 1.6077746776921858e-13 px, min |sin q2| .5899790695210937, limites articulares respeitados, attachment único, contatos/predicados e seams com residual 0 nas verificações realizadas; nenhuma ação após f420. Zero erros nos checks feitos. Não revalidei independentemente a folga cápsula/plataforma 4.292449 px, colisão completa ou todos os exemplos negativos; valores de clearance são reportados pelo agente.
- LAB-003/006, interface 007, B01-JOINTS separada, negativos e rubrica propostos, não executados. ADR-0007 respeitada. Sem engine, render, benchmark ou alteração de schema/Visual Lab.
## Ressalvas
Fontes parcialmente lidas por abstract/trechos, auditoria amostral; IK alcançável não significa ausência de colisão, apoio físico, naturalidade ou conforto. Contatos no modelo são definidos por construção. Variantes não isolam todas as variáveis. Poses, limites e velocidades são escolhas do caso, não parâmetros universais. Modelo simplificado ilustrativo, não processo industrial. Verificar envelope real, oclusão, morph e angular spacing em preview. Contrato Animation2DLayerSpec v0.3 candidato, v0.2 autoridade.
## Decisão
Promover índice curado, liberar R007. V004 permanece intacta. G1/G2 abertos. PR #27 de sucessão do orquestrador é independente e não foi revisada ou incorporada nesta decisão.
