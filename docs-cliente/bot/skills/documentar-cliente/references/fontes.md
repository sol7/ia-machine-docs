# Fontes

Caminhos conferidos em 2026-11-16 na `develop` do `sol7/ia-machine` e na `main` do `sol7/ia-machine-docs`. Se um caminho não existir mais, procure o equivalente e atualize esta lista no modo corrigir. Não invente arquivo.

## Wiki de cliente

Repositório `sol7/ia-machine-docs`, branch `main`. O GitBook publica essa branch. O site tem quatro seções, declaradas em `gitbook-docs.yaml`:

| Seção | Diretório | Menu |
|---|---|---|
| Começar | `comecar/` | `comecar/SUMMARY.md` |
| IA Assistant | `assistant/` | `assistant/SUMMARY.md` |
| IA Operations | `operations/` | `operations/SUMMARY.md` |
| Referência | `referencia/` | `referencia/SUMMARY.md` |

- `ESTILO.md` é o contrato. Não entra no menu do site.
- Páginas-modelo: `comecar/README.md`, `operations/colaboradores.md`, `referencia/nos/se.md`.
- Lista do que não vira página de nó: `referencia/README.md`.
- Prints ficam em `{seção}/.gitbook/assets/`. Captura autenticada: `references/captura.md`. Secrets: `IAMACHINE_BASE_URL`, `IAMACHINE_EMAIL`, `IAMACHINE_PASSWORD` (nunca no git).

## Produto

Repositório `sol7/ia-machine`, branch `develop`.

| O que prova | Caminho |
|---|---|
| O que existe no menu, a rota, o cadeado e quem vê | `ia-app/components/sidebar/sidebar-menu-model.ts`, função `filterMenu` |
| O contrato de quem vê, em teste | `ia-app/components/sidebar/sidebar-menu-model.test.ts` |
| Quais chaves de rótulo o menu exige | `ia-app/locales/sidebar-locale.test.ts` |
| A frase em português | busca da chave em `ia-app/locales/pt_BR.ts` |
| Interação humana, quando a área for essa | `ia-app/locales/hitl-operations.ts` e `ia-app/locales/hitl-delivery.ts` |
| Paleta e nós do fluxo | `ia-app/components/tasks/flow/components/task-flow-node-types.tsx` e `task-flow-nodes.tsx` |
| Tipo do nó no executor | procure em `ia-executor`. O caminho exato não foi fechado em 2026-11-16 |
| O que a pessoa consegue fazer | `ia-app/e2e/`, quando o spec da tela existir |
| Rota fora do menu, como ficha, fluxo e conta | pasta de rotas do `ia-app` (`app/` ou `pages/`). Cite o arquivo que declara a rota |
| Lixeira de colaborador | `ia-app/components/agents/agents-hub-trash.test.ts` e o componente ao lado |

Nomes que o teste de locale exige iguais nas quatro línguas: IA Assistant, IA Operations, DataTables, Copilots, LLMs, Capacity Intelligence.

## O que não é fonte da wiki

- `docs/`, `feature-docs/`, `nodes.md` e PRDs do monorepo descrevem intenção interna.
- `ia-app/README.md` do monorepo descreve setup de desenvolvimento.
- Nomes de papel usados só no teste (Explorer, Expert) não são rótulo de tela até aparecerem em `pt_BR`.

## Onde a skill mora

Ela fica no Customize do Cursor, com o nome `documentar-cliente`. Não existe cópia no repositório. Correção de glossário edita o `references/glossario.md` desta skill, no mesmo lugar.
