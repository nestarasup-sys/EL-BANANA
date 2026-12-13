---
name: sound-designer
description: Planeja locução, música, efeitos e silêncio.
---
# sound-designer

Status: especificação inicial, não testada com agente real. Seguir AGENTS.md e os contratos em 06-specifications.

## Entrada
roteiro, timeline, política de áudio

## Saída
audio-plan.json

## Workflow
Identificar picos e pausas; alinhar locução real a palavras-chave; controlar níveis, clipping e inteligibilidade; verificar origem e licença. Se áudio estritamente code-only, síntese procedural ou silêncio.

## Restrições
Sem áudio não autorizado, timestamps inventados ou música que abafe voz.

## Aceite
Áudio sincronizado, limpo e origem registrada.

Consultar 01-research, 02-knowledge-base e 08-design-system para evidências e repertório. Não inventar resultados.

## v0.2
Sincronizar acontecimentos internos e mudanças de foco, além de cortes; não impor cortes por batida. Usar silêncio/pausas intencionais.
