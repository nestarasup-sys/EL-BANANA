# LAB-002 e LAB-006 — implementação e limites
Históricos em 12-visual-lab/studies não modificados. R003 20 câmera 180f, R004 microcasos, R002 480f coreografia e R006 K01–16; R008 foco/concorrência. Todos os previews locais por SVG/CairoSVG/FFmpeg; não Remotion. 
## LAB-002
Galeria 640×360, 180f/6s/30fps, 20 células em ordem row-major 4×5, f30..119 movimento principal; pacote e alvo fixos como estímulo comum. IDs não escritos por fonte bloqueada; índice por posição. Valores de pan R003 em 1920 escalados /3 para 640. Todas as 3.600 amostras testaram roundtrip do ponto e HUD invariante. Galeria inteira codificada e decodificada, não 20 MP4s individuais.
| Controle | Implementação |
|---|---|
| C01 | fixa ampla |
| C02 | fixa zoom1.2 |
| C03 | pan40px horizontal |
| C04 | pan80px horizontal |
| C05 | pan y−33.33px |
| C06 | diagonal x+40,y−25 |
| C07 | zoom1→1.1 |
| C08 | zoom1→1.25 |
| C09 | zoom1.2→1 |
| C10 | tracking x do pacote |
| C11 | tracking x+24 lead room |
| C12 | tracking atraso12f |
| C13 | pan50 termina f89, hold |
| C14 | rotação3° |
| C15 | depth .35/1 |
| C16 | depth .35/1/1.3 |
| C17 | pan40 + zoom1.12 |
| C18 | corte explícito f90 para detalhe, somente rival |
| C19 | fixa + máscara de detalhe |
| C20 | deslocamento pequeno sem propósito 5px sinusoidal |
C10/C11 acompanham apenas x, y do alvo varia levemente. Galeria contém células pequenas/letterbox, adequada como controle, não direção final. Sem todos os ROIs de todos estudos, conforto, preferência, leitura ou crítica individual em playback. C18 não representa hidden cut em LAB007. C14 pequeno movimento não certificado seguro. 
## LAB-006
Adaptar R002 480f, 1920×1080 → 640×360, P0(460/3,180), P1(250,100), P2(1150/3,260), P3(1450/3,180), cubic lookup513 samples e arco aproximado. Pacote id energy-A, chegada f150, reação só a partir de150, câmera pan40 zoom1.05 [75,150), retorna [330,390). O renderer usa o mesmo caminho; coordenadas da cúbica SVG arredondadas seis casas, diferença subpixel. C0 sample key states, não animação contínua. Underline proxy sem texto: NÃO preserva toda informação do caso original, fontes indisponíveis. C5/C6 default subcase na galeria, outros parâmetros só amostrados. 
| ID | Estado |
|---|---|
| C0 | discreto f0/75/150/225/330/420, renderizado |
| C1 | ambiente concorrente no launch/reação, renderizado |
| C2 | easing arc + reação + câmera, renderizado |
| C3 | sem câmera, renderizado |
| C4 | sem ambiente/rastro, renderizado |
| C5 | lag3f/amplitude.05 default, 9 combinações finitas checadas f170 |
| C6 | zeta1 default, zeta.7 checado f170; cutoff f205 |
| C7 | ambiente residual no final, renderizado |
| C8 | arc linear, renderizado |
| C9 | 100 pontos decorativos durante lifetime, renderizado |
| C10 | troca ID f150, rejeitada por teste, sem vídeo inválido |
| C11 | barras [20,40,30] 5/3px por unidade no viewport, renderizado sem labels; dados invariantes, não teste leitura |
| C12 | reação f149, rejeitada, sem vídeo inválido |
11×480=5280 amostras positive validated; galeria 480 frames, 16s, células row-major listadas C0,C1,C2,C3,C4,C5,C6,C7,C8,C9,C11; última célula vazia. C11 deformação de barra negativa não renderizada/testada isoladamente; validaChoreo rejeita array alterado, mas teste executado não inclui mutação específica. R002 generator lean, text, stroke reveal completo e foco original não reproduzidos integralmente; adaptação explicitamente parcial. R002 case intacto.
## K01–K16 — analítico, não rig renderizado
17 entries por dois ramos K02; K01 FK0/90, K02 IK± com residual, K03/04/05 alcance/singularidade, K06 limite ramo negativo, K07 alvo móvel branch+, K08 FK/IK handoff válido/inválido, K09 footplant scalar world vs sliding, K10 ownership gap/overlap e reparent, K11 suporte círculo real e release inválido, K12 capsule horizontal vs rect, K13 exemplo cancelamento LBS vs rígido, K14 zero-length reject, K15 AABB overlap, K16 access permutation de coreografia. K09/K12/K13/K14/K15 são exemplos estreitos, não solver geral, skin, cusp, máscara raster ou rig integral. Não fingir estudo completo. 
## Relação com LAB007
O novo caso de 600f não estica fixture R002 ou LS-R004-01; implementa relações recíprocas em geometria nova. Variantes V0/1/2, estados/frames reais; ver LIVING_SHOT_AND_STORYBOARD e manifest.
