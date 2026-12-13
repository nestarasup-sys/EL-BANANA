# V003 — Auditoria do hash B01

Fixture não alterada: `12-visual-lab/infrastructure/V001/fixtures/B01.json`.

| Origem dos bytes | Bytes | Hash | Observação |
|---|---:|---|---|
| Blob Git `main:path` | 1.282 | SHA-1 Git blob `7b69e4d9aab2081a465f0fe88478553d63abc26a`; SHA-256 dos bytes `4130f8c4b20880c4a430482881d19e16314ef9b6abfbd421e471c53c1f630b06` | Git guarda LF, 38 LF e nenhum CR. |
| Checkout Windows atual | 1.320 | SHA-256 `516fbe7ee7e20f43d96082b53c4e64959126da23d5a9bb4fb2632648eb7b88de` | 38 sequências CRLF; a conversão acrescenta 38 bytes. |
| Checkout normalizado `CRLF → LF` | 1.282 | SHA-256 `4130f8c4b20880c4a430482881d19e16314ef9b6abfbd421e471c53c1f630b06` | Igualdade exata byte a byte com blob Git. |

Comando de auditoria: código Python stdlib chamou `git show main:<path>`, `git rev-parse main:<path>`, leu `Path.read_bytes()`, contou `CR`, `LF`, `CRLF` e aplicou `.replace(b"\r\n", b"\n")`. A divergência entre relatório V001 (hash Git/LF) e manifesto V002 (hash do checkout Windows/CRLF) é normalização de checkout, não mudança semântica ou edição da fixture. A regra `core.autocrlf=true` estava ativa. Não se adicionou `.gitattributes` nem se reescreveu histórico.

## Cinco estados

Recomputados com `b01_state.py` e comparados ao `stateSha256ByFrame` do manifesto V002; todos os cinco conferem:

| Frame | SHA-256 do estado canônico |
|---:|---|
| 0 | `7eb0a4f9d5eab092bdc688900f021447cd011d56eaae1f0844049b01ce1cf6c7` |
| 37 | `f8202dea8bfb9a7d5c19045e3826c9fdc572a6b13c18ddcf19863d6c7e6ca9b7` |
| 74 | `969bacd2abc467030634b4f71c2f8a5a95c4e73569ec903e838d151e66924483` |
| 112 | `f3b6df91d9656d69c371e4cbd939b11909c413d8a20a690bdd648c796cae63c6` |
| 149 | `626f33782c5e831c3ac544da57519388d886bf3c8def28c5c3cd823e531c923e` |

Esses hashes representam JSON canônico de estado geométrico, não dados RGB decodificados. A prova do Orquestrador informa que cinco estados combinaram, mas não publica no manifesto complementar os cinco valores para comparação byte a byte independente.
