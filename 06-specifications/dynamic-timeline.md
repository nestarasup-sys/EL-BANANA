# Contrato de direção dinâmica — v0.2 (preliminar)
- Brief: shotCountPolicy auto (não recebe contagem) ou exact (recebe shotCount positivo); duração/fps sempre obrigatórios.
- Vídeo: fps, durationInFrames, sequências de cenas. Cena agrupa planos ordenados. Identidades de sequência/cena/plano únicas.
- Plano: startFrame global, duração inteira, família dominante e secundárias, tipo living ou standard, Visual DNA, função narrativa, seed, beats e camadas. Os planos da fixture não sobrepõem; transição hard cut implícita.
- Beat: intervalo local [startFrame,endFrame), intenção, foco (layerId), handoff. Beats cobrem integralmente o plano de modo contíguo, inclusive repouso. Um foco por beat como padrão, não proibição de foco composto futuro.
- Camada: layerId local, objectId persistente opcional (null quando não necessário), família, papel primary/secondary/ambient/camera, intervalo local, ação descrita, zIndex. Pode cruzar beats e se sobrepor a outras. Camada focal deve existir durante o beat inteiro. A câmera usa layer lógica, não é elemento visível focal.
- Living shot: na fixture, múltiplos beats e pelo menos duas camadas visuais simultâneas; evolução justificada; não limitar duração por regra universal.
- Continuidade: objectId compartilhado sinaliza motivo/objeto persistente, não prova de continuidade. Handoff descreve ligação. Futuro contrato deve expressar estado espacial, transformação e dependência verificável.
- Sequência/cena/shot possuem ordem; soma de planos = total sem overlap. Para overlap futuro, somar durações menos sobreposições explicitamente modeladas.
- Controle de contagem: auto = contagem resultado, exact = comparar solicitado e gerado. Nunca criar cortes artificiais só para aumentar acontecimentos internos.
Fixture: 0–7s três cortes; 7–20s plano vivo; 20–29s quatro cortes; 29–47s plano vivo; 47–60s três planos. Total 60s, 12 planos, 1800 frames. Não é meta fixa.
Limite: descrições de ação, foco e handoff são planejamento, não keyframes executáveis. Validador não julga qualidade ou duração ótima.
