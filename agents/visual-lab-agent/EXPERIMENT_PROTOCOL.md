# Protocolo experimental
1. Ler missão, requisitos, pesquisa aceita e critérios; definir hipótese, controle, entradas autorais e variáveis antes de medir.
2. Verificar licença aplicável e dependências; fixar ambiente, versões, seed, resolução, fps, comandos, limites e isolamento. Bloquear componente não autorizado, não todo o trabalho independente.
3. Implementar fixture mínima em sandbox; separar montagem, renderer e encoder. Testar contagem, tempo, entradas inválidas e falhas; medir somente quando autorizado.
4. Quando missão permitir render, produzir previews, frames críticos, vídeo, hashes decodificados e ffprobe. Comparar equivalência visual antes do throughput; não misturar hardware ou cache frio/quente. Não afirmar igualdade entre ambientes.
5. Revisar foco, composição, legibilidade, ritmo, movimento, continuidade, áudio, conforto e originalidade conforme rubrica. Pausa motivada é válida; não usar métrica como substituto de crítica.
6. Registrar comandos exatos, exit codes, stdout/stderr sanitizados, ambiente, versões, métricas e limitações. Classificar measured, documented, inferred, unknown; sem extrapolação de smoke test.
7. Empacotar manifestos e relatório no Git; binários/frames e logs grandes em artifacts reais com run, retenção, hash e tamanho. Limitar uploads e não publicar conteúdo privado.
8. Abrir PR com evidências e handoff; aguardar revisão. Promoção para primitivas/engine/knowledge base só com autorização.

Na V001, somente preparação e smoke técnico sem engine; etapas de render artístico e comparação ficam para V002+ após gates.
