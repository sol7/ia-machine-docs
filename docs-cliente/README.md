# docs-cliente

Agente Agent SDK que documenta a wiki de cliente (`sol7/ia-machine-docs`) no modo autônomo, com a skill `documentar-cliente` e captura autenticada quando os secrets existem.

## Duas URLs

| | Exemplo | Secret / origem |
|---|---|---|
| **Produto** (login, telas, prints) | `https://app.suaempresa.com` | `IAMACHINE_BASE_URL` |
| **Wiki GitBook** (site publicado) | `https://ia-machine.gitbook.io/ia-machine-docs/...` | Git Sync da branch `main` deste repo |

O agente **escreve markdown + PNG no git**. O GitBook só espelha o que está em `main`. Prints vêm do **app**, não do GitBook.

## Secrets (e-mail + senha)

Cadastre no deploy do agente (nunca no git):

- `IAMACHINE_BASE_URL` — origem do app, sem `/` final
- `IAMACHINE_EMAIL` — conta de documentação
- `IAMACHINE_PASSWORD`
- Opcional: `IAMACHINE_PROJECT_ID`, `IAMACHINE_TOTP_SECRET`

Depois de saber o host do app, libere egress desse domínio no hosting do agente.

## Loop local

```bash
cd docs-cliente
npx @grok/agent-sdk@0.7.9 validate --dir .
npx tsc --noEmit
npx @grok/agent-sdk@0.7.9 tool call next_area --dir . --input '{"action":"peek"}'
npx @grok/agent-sdk@0.7.9 tool call capture_secrets --dir . --input '{}'
```

Schedule `daily-area`: dias úteis 12:00 UTC — uma área por run.
