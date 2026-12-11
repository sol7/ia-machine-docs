# docs-cliente

Agente Agent SDK que documenta a wiki de cliente (`sol7/ia-machine-docs`) no modo autônomo, com a skill `documentar-cliente` e captura autenticada quando os secrets existem.

## Duas URLs

| | Exemplo | Secret / origem |
|---|---|---|
| **Produto** (login, telas, prints) | `https://app.iamachine.com.br` | `IAMACHINE_BASE_URL` |
| **Wiki GitBook** (site publicado) | `https://ia-machine.gitbook.io/ia-machine-docs/...` | Git Sync da branch `main` deste repo |

O agente **escreve markdown + PNG no git**. O GitBook só espelha o que está em `main`. Prints vêm do **app**, não do GitBook. A rota `/chat` é só uma tela; o secret usa a **origem** sem path.

## Secrets (e-mail + senha)

**Nunca** cole senha no chat, na branch ou no PR. Cadastre no painel do agente hospedado:

1. Abra [Deployed Agents](https://cursor.com/dashboard/deployed-agents) → agente `docs-cliente` (depois do deploy)
2. Em **Secrets** / Environment, crie:

| Nome | Valor |
|---|---|
| `IAMACHINE_BASE_URL` | `https://app.iamachine.com.br` |
| `IAMACHINE_EMAIL` | e-mail da conta de documentação |
| `IAMACHINE_PASSWORD` | senha dessa conta |

Opcional: `IAMACHINE_PROJECT_ID`, `IAMACHINE_TOTP_SECRET`.

Para Cloud Agents que usam a skill no Customize (sem o agente hospedado), os mesmos nomes vão em [Cloud Agents Secrets](https://cursor.com/dashboard) / secrets do environment — não no App Secrets de app publicado.

Libere egress de `app.iamachine.com.br` no hosting do agente.

## Loop local

```bash
cd docs-cliente
npx @grok/agent-sdk@0.7.9 validate --dir .
npx tsc --noEmit
npx @grok/agent-sdk@0.7.9 tool call next_area --dir . --input '{"action":"peek"}'
npx @grok/agent-sdk@0.7.9 tool call capture_secrets --dir . --input '{}'
```

Schedule `daily-area`: dias úteis 12:00 UTC — uma área por run.
