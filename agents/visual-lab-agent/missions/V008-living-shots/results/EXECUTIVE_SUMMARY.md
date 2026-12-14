# V008 — resumo executivo

**Entrega:** biblioteca experimental de câmera e coreografia por frame, microestudos LAB-002/LAB-006 e o PoC autoral LAB-007 **“O avesso também é paisagem”**. Branch `lab/V008-living-shots`, base local `main` em `12bee5da3e86e02be0ac249fc9652950ea9bafcf`.

## Resultado

- Uma composição contínua de **20 s, 600 frames, 30 fps, 640×360**, oito beats e seis handoffs explícitos de foco.
- A ave de papel toca a lingueta da íris; esse contato causa a abertura e a revelação de uma representação invertida. A cena mantém fonte e projeção em quadro para mostrar sua relação sem alegar que sejam o mesmo objeto ou uma simulação óptica fiel.
- Ação articulada, mecanismo, projeção, cortina, poeira e duas linhas tipográficas coexistem com hierarquia. O repouso final `[540,600)` permanece visualmente imóvel.
- Variantes V0 (câmera motivada/ambiente completo), V1 (câmera fixa) e V2 (ambiente secundário reduzido) preservam duração e eventos canônicos.
- LAB-002: 20 câmeras avaliadas, 20 quadros de estudo renderizados. LAB-006: 13 estudos base e 16 diagnósticos K têm controles em código; testes analíticos cobrem os 16 K. A galeria renderizada seleciona os 13 base e K02/K10/K16; não há alegação de renderização individual dos demais K.

## Evidência executada

Typecheck aprovado; **24/24** testes TypeScript; **2/2** testes Python de gate; design válido; determinismo por ordem crescente, decrescente, aleatória e processo novo nas três variantes; cinco vídeos decodificados por inteiro e validados. Dezesseis stills críticos foram renderizados duas vezes e comparados byte a byte. O raster PNG dos 60 frames finais tem **um único SHA-256**.

Revisão do MP4 identificou uma linha de legenda com contraste insuficiente em um still. O layout foi alterado para cartucho de papel, o still foi re-renderizado e o vídeo final revisto em movimento. A limitação observada é de compressão: H.264 apresenta múltiplos hashes de pixels decodificados no trecho de repouso embora os PNGs de entrada dos 60 frames sejam idênticos.

## Entrega e limites

Os oito relatórios estão nesta pasta. Código, `package-lock.json`, desenho e proposta CI inativa ficam em `12-visual-lab/infrastructure/V008/`. Os MP4s e contact sheets são locais e ignorados pelo Git; seus hashes e validações estão no manifesto. Não houve benchmark, custo, workflow ativo, engine definitiva ou execução V009. O aceite e a aprovação permanecem a cargo do Orquestrador.
