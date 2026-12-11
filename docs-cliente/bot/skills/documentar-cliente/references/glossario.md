# Glossário

Cada entrada diz o fato, a fonte e a data. Fonte nova no modo corrigir usa "correção da pessoa". Fato de código que a wiki ainda não repete fica marcado como ponto de atenção, não como frase pronta para publicar.

## Três agentes

Conferido na wiki `comecar/README.md` e no menu `sidebar-menu-model.ts` em 2026-11-16.

- **Meu Copilot** é o agente do dia a dia de uma pessoa. No menu é o item `myCopilot`, rota `/chat`, no topo do IA Assistant, fora dos grupos. A conversa é privada. Não entra na lista de colaboradores digitais.
- **Colaborador digital** é o agente da operação. No menu é `digitalWorkers`, rota `/agents`, grupo da força de trabalho, no IA Operations. Recebe tarefa e aparece na Torre de Controle.
- **Copilot do projeto** é outra lista. No menu é `copilots`, rota `/copilots`, logo depois de colaboradores digitais. Também não é o Meu Copilot. O nome próprio "Copilots" é igual nas quatro línguas.

## Casas do menu

Conferido em `ENVIRONMENT_HOME` e `ASSISTANT_HOME_ITEMS` em 2026-11-16.

- A aba IA Assistant, ao trocar de ambiente, abre `/desk`. O código chama essa entrada de Minha Mesa (`myDesk`). Meu Copilot, em `/chat`, é a entrada ao lado, não a casa da aba.
- A aba IA Operations abre `/central`, a Torre de Controle (`commandCenter`).
- A primeira visita, sem escolha salva, cai no IA Operations.
- `/devices` existe nas duas abas. Trocar de aba nessa rota não navega.
- `/agents` é a lista de colaboradores e pertence ao IA Operations. Não confundir com `/agent/.../chat`, que é conversa e pertence ao IA Assistant.

Ponto de atenção, 2026-11-16: o cartão em `comecar/README.md` diz que a aba da esquerda abre em `/chat`. O código da troca de aba aponta `/desk`. Não altere a wiki no modo auditar. No modo escrever, mostre as duas fontes e pergunte.

## Quem vê

Conferido em `filterMenu` e em `sidebar-menu-model.test.ts` em 2026-11-16. O teste usa nomes internos. Na página, use o rótulo de `pt_BR`.

- Permissão esconde o item. Cadeado não é permissão: o item continua visível e não tem rota.
- `requires: "admin"` aparece para administrador do projeto ou administrador da plataforma.
- `requires: "platformAdmin"` aparece só para administrador da plataforma.
- Colaboradores digitais (`digitalWorkers`) somem para Viewer e para quem não tem projeto.
- Copilots somem sem projeto. Viewer com projeto vê.
- Tarefas do Copilot (`scheduled`, rota `/chat/scheduled`) somem sem projeto. Viewer com projeto vê.
- Auditoria (`/audit`) exige administrador e projeto. Sem projeto, mesmo o administrador da plataforma não vê.
- Interações do projeto (`projectInteractions`, rota `/operations/interactions`) exigem administrador da plataforma e projeto. Não é a mesma entrada que Interações humanas (`/human-interactions`).
- Conectores do projeto (`/connectors`), Robots (`/settings/robots`), Runners (`/settings/runners`) e Usuários (`/settings/users`) exigem administrador.
- Meus conectores (`/my-connectors`) fica no IA Assistant e exige administrador.
- Dispositivos (`/devices`) aparece para qualquer papel, com ou sem projeto.

Ponto de atenção, 2026-11-16: o `SUMMARY.md` de IA Operations não tem página própria para `/operations/interactions`. Não crie essa página sem auditoria. Não descreva essa rota dentro de Interações humanas.

## Menu do IA Operations

27 itens, 11 cadeados, 8 grupos. Conferido no teste de inventário em 2026-11-16. Página é a que o `SUMMARY.md` já aponta. "Sem página" significa que o menu da wiki não lista o item.

| Chave | Rota | Página na wiki |
|---|---|---|
| commandCenter | `/central` | `operations/torre-de-controle.md` |
| teams | cadeado, sem rota | sem página |
| digitalWorkers | `/agents` | `operations/colaboradores.md` |
| copilots | `/copilots` | `operations/copilots.md` |
| humanInteractions | `/human-interactions` | `operations/interacoes-humanas.md` |
| memory | cadeado, sem rota | sem página |
| knowledge | cadeado, sem rota | sem página |
| executableUnits | cadeado, sem rota | sem página |
| policies | cadeado, sem rota | sem página |
| risks | cadeado, sem rota | sem página |
| audit | `/audit` | `operations/auditoria.md` |
| activities | `/central/activities` | `operations/atividades.md` |
| tasks | `/tasks` | `operations/tarefas.md` |
| artifacts | `/artifacts` | `operations/artefatos.md` |
| executions | `/executions` | `operations/execucoes.md` |
| projectInteractions | `/operations/interactions` | `operations/interacoes.md` |
| channels | cadeado, sem rota | sem página |
| connectors | `/connectors` | `operations/conectores.md` |
| dataTables | `/datatables` | `operations/datatables.md` |
| robots | `/settings/robots` | `operations/robots.md` |
| installedCapacity | cadeado, sem rota | sem página |
| performanceRoi | cadeado, sem rota | sem página |
| runners | `/settings/runners` | `operations/runners.md` |
| devices | `/devices` | link para `/assistant/dispositivos` |
| llms | cadeado, sem rota | sem página |
| tags | cadeado, sem rota | sem página |
| users | `/settings/users` | `operations/usuarios.md` |

`operations/conta.md`, `ficha.md`, `rotina.md`, `fluxo.md` e `modo-tv.md` existem na wiki e não são itens soltos desse inventário. A rota deles se confirma na pasta de rotas do `ia-app` e no componente, não neste quadro.

## Menu do IA Assistant

Cinco grupos e mais duas entradas no topo. Nenhum item dos grupos está cadeado. Conferido em 2026-11-16.

| Chave | Rota | Página na wiki |
|---|---|---|
| myDesk | `/desk` | `assistant/minha-mesa.md` |
| myCopilot | `/chat` | `assistant/chat.md` e `comecar/meu-copilot.md` |
| chatCollections | `/chat/collections` | `assistant/projetos.md` |
| scheduled | `/chat/scheduled` | `assistant/tarefas.md` |
| interactions | sem rota no item fixo; a lista abre pela seção | `assistant/interacoes.md` |
| assistantArtifacts | `/chat/artifacts` | `assistant/artefatos.md` |
| sharedArtifacts | `/chat/artifacts/shared` | tratar na auditoria de artefatos antes de criar página nova |
| assistantDevices | `/devices` | `assistant/dispositivos.md` |
| assistantConnectors | `/my-connectors` | `assistant/meus-conectores.md` |

E-mail, WhatsApp e Voz têm página na seção IA Assistant e não são itens deste menu. A rota se confirma no componente da área.

## Itens cadeados

Não entram no `SUMMARY.md`. Na página de uma área vizinha, cabem numa linha: o item aparece e ainda não tem uso. Chaves: `teams`, `memory`, `knowledge`, `executableUnits`, `policies`, `risks`, `channels`, `installedCapacity`, `performanceRoi`, `llms`, `tags`.

## Nós sem página de uso

Relia `referencia/README.md` antes de criar página de nó. Em 2026-11-16 essa página lista, sem página de uso: Switch, Filtro, Memória, Telegram, em branco, dashboard, relatório executivo, resumo em texto, slides, infográfico, cartão de alerta, storyboard e livro. Switch, Filtro, Memória e Telegram aparecem como em breve. Os demais nomes dessa lista são designers.

O passo a passo dos campos de um nó ativo fica no manual do editor, não na página `referencia/nos/`.

## Lixeira do colaborador

Fato da wiki, `operations/colaboradores.md`, 2026-11-16: a exclusão pede confirmação, um snapshot vai para a lixeira, e canais, memória, versões e agendas não voltam. Há tarefa ativa ligada ao colaborador impede a exclusão.

Esse parágrafo ainda não foi relido no componente. Na próxima auditoria de Colaboradores, confirme em `ia-app/components/agents/agents-hub-trash.test.ts` e no componente ao lado antes de repetir a frase como fato da tela.

## Como acrescentar

Uma entrada nova cabe em poucas linhas: o fato, a fonte (arquivo ou página), a data. Correção da pessoa entra com esse rótulo. Fato que contradiz uma entrada antiga substitui a entrada antiga. Não acumule as duas.
