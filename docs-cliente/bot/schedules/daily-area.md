---
cron: "0 12 * * 1-5"
---

Rode o modo autônomo da skill documentar-cliente em **uma** área.

1. Chame `capture_secrets` (só para saber se a captura autenticada está liberada).
2. Chame `next_area` com action `peek`.
3. Se `next` for null, responda que a fila acabou e pare.
4. Carregue a skill `documentar-cliente` e documente só essa área (auditar → escrever se houver lacuna → captura se `ready`).
5. Ao terminar, chame `next_area` com action `advance` e o `status` adequado (`ok`, `escrito`, `bloqueado` ou `pergunta`).
6. Abra PR draft no `sol7/ia-machine-docs` só se houver diff de página/asset e as tools de GitHub estiverem disponíveis. Nunca mergeie. Nunca commit na `main`.

Responda em português do Brasil com um relatório curto: área, o que mudou, captura, branch/PR se houver.
