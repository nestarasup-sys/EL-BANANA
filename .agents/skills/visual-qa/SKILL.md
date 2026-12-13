---
name: visual-qa
description: Inspeciona e corrige qualidade técnica e visual.
---
# visual-qa

Status: especificação inicial, não testada com agente real. Seguir AGENTS.md e os contratos em 06-specifications.

## Entrada
código, timeline, previews, áudio

## Saída
qa-report.json

## Workflow
Validar contrato, contagem se exact, duração, dependências e tipos; renderizar início/meio/fim de todos os planos, beats críticos e transições; avaliar legibilidade, clipping, composição, repetição, movimento, ritmo, foco, simultaneidade, continuidade de objetos, câmera e áudio; registrar falha/frame, corrigir e retestar; verificar MP4 com ffprobe.

## Restrições
Não aprovar só por compilar nem afirmar render não feito.

## Aceite
Sem bloqueantes e relatório rastreável.

Consultar 01-research, 02-knowledge-base e 08-design-system para evidências e repertório. Não inventar resultados.
