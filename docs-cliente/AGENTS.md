# docs-cliente

Agent SDK project (`@grok/agent-sdk`). Coding agents editing this project
read this file. The served prompt is `bot/instructions.md`.

## Loop

```bash
npx @grok/agent-sdk@0.7.9 validate --dir .
npx @grok/agent-sdk@0.7.9 info --dir . --json
npx @grok/agent-sdk@0.7.9 tool call next_area --dir . --input '{"action":"peek"}'
npx @grok/agent-sdk@0.7.9 tool call capture_secrets --dir . --input '{}'
npx @grok/agent-sdk@0.7.9 eval --dir . --list
npm run check
```

Node only, never Bun.

## Layout

- `bot/instructions.md` — always-on prompt
- `bot/skills/documentar-cliente/` — runtime copy of the Customize skill
- `bot/tools/next_area.ts` — queue cursor in `host.kv`
- `bot/tools/capture_secrets.ts` — boolean presence of IAMACHINE_* secrets
- `bot/schedules/daily-area.md` — one wiki area on weekdays 12:00 UTC
- `bot/lib/fila.ts` — default queue (not discovered as a tool)
- Wiki markdown lives in sibling dirs: `../comecar`, `../operations`, `../assistant`, `../referencia`

## Do not

- Commit secrets or paste passwords into chat
- Merge to `main` from the agent
- Treat GitBook URL as `IAMACHINE_BASE_URL`
- Grow host TypeScript for page prose — that stays in the skill
