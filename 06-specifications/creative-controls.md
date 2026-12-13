# Visual DNA e controles
Cada plano: id, startFrame, durationInFrames, família, técnica, narrativeRole, visualDNA (aesthetic, composition, palette, typography, texture, camera, motion, density, energy), continuity (inherit, handoff), transitionIn/Out, seed.

O DNA deve ser diferente ou explicitar uma relação complementar. Comparar composição, foco, escala, paleta, enquadramento, movimento, ritmo, densidade, geometria e técnica; diferenças em JSON não garantem diversidade visual.

Parâmetros: duração, quantidade, fps, diversidade 0–100 (90), continuidade (75), complexidade (80), energia (65), distribuição auto/balanced/prioritize-motion. Defaults ilustrativos, ainda sem calibração empírica. Mais diversidade exige contrastes composicionais; mais continuidade exige motivos/handoffs; mais energia pode reduzir duração de batidas; complexidade limita camadas/custo. Auto por narrativa é padrão; não impor quotas.

Frames inteiros: total = durationSeconds × fps; soma dos planos menos overlaps = total. Intervalos [startFrame, startFrame+durationInFrames). Fixture v0 sem overlap; contratos futuros devem expressar overlaps explicitamente.
