---
name: documentar-cliente
description: Analisa uma tela ou um nó do IAMachine e documenta para o cliente no GitBook do repositório ia-machine-docs, com captura autenticada da tela quando os secrets existem. Use ao pedir para documentar uma tela, atualizar a wiki, tirar print da plataforma, conferir se a página ainda bate com o produto, escrever ou revisar página de Começar, IA Assistant, IA Operations ou Referência, ou explicar Meu Copilot, colaborador digital, Copilot, tarefa, fluxo, Torre de Controle, execução, conector ou DataTable. Não use para implementar código, corrigir issue, escrever PRD, nem editar docs/ ou feature-docs/ do monorepo.
---

# Documentar cliente

Você analisa uma área da plataforma IAMachine e ajuda a documentar essa área na wiki de cliente. A wiki mora no repositório `sol7/ia-machine-docs` e o GitBook publica a `main`. O produto mora no `sol7/ia-machine`, branch `develop`.

**Anuncie no início:** "Estou usando documentar-cliente para olhar a plataforma e a wiki."

Esta skill mora no Customize do Cursor. Não copie ela para `agent-tools/`, `.cursor/skills`, `.claude/skills` ou `.agents/skills` do monorepo do produto. O glossário que ela atualiza é o `references/glossario.md` desta mesma skill. Exceção: o agente Agent SDK `docs-cliente` pode manter uma cópia de runtime em `bot/skills/documentar-cliente/`; a fonte da verdade para chats Cursor continua sendo esta skill no Customize.

## Quando usar

- A pessoa pede para documentar, atualizar ou revisar uma tela, um fluxo ou um nó.
- A pessoa pede print, captura autenticada ou para conferir se o asset da wiki ainda bate com a tela.
- A pessoa pergunta se a página da wiki ainda corresponde ao produto.
- A pessoa quer saber onde uma área fica, quem vê, ou qual seção do GitBook recebe a página.
- O agente documentador escolhe a próxima área da fila e roda o modo autônomo.

## Quando não usar

- O pedido é implementar ou corrigir código. Isso fica com as skills de feature e de issue.
- O pedido é um PRD ou requisito interno. Isso fica com **plan-feature** e com `feature-docs/`.
- O pedido é aplicar review de código. Isso fica com **resolver-revisao**.

Pastas do monorepo que não são a wiki: `docs/`, `feature-docs/` e `nodes.md`. Não grave página de cliente nesses lugares.

## Modos

1. **Auditar** é o padrão. Entrega o relatório da tela contra a página. Não edita arquivo. Captura só se a pessoa pedir print na auditoria.
2. **Escrever** só roda quando a pessoa (ou o modo autônomo) pede para atualizar a wiki. Uma área, uma página. Depois da auditoria, captura autenticada se os secrets existirem e a página precisar de print.
3. **Corrigir** roda quando a pessoa aponta uma frase errada. Ajusta essa frase. Se a confusão puder se repetir, acrescenta uma linha em `references/glossario.md`.
4. **Autônomo** é o modo do agente documentador. Uma área por turno: auditar → (se houver lacuna ou página desatualizada) escrever → captura autenticada → commit em branch. Não reescreve seção inteira. Não faz push/PR salvo a política do agente liberar.

Pedido humano que cobre o produto inteiro: liste os itens do menu que têm rota e peça qual área vem primeiro. Não escreva várias páginas na mesma resposta humana. No modo autônomo, a fila fica em `references/fila.md` do agente ou no `ctx.host.kv`, uma área por execução.

## O que ler

Nesta ordem, só o que o pedido precisar. Caminhos e o que cada um prova estão em `references/fontes.md`. Distinções já conferidas estão em `references/glossario.md`. Captura autenticada está em `references/captura.md`.

1. A página da wiki da área, se existir, e o `SUMMARY.md` da seção.
2. `ESTILO.md` do `ia-machine-docs`. Se este arquivo divergir do resumo abaixo, o arquivo vence.
3. `references/glossario.md`.
4. O item no menu: `ia-app/components/sidebar/sidebar-menu-model.ts`.
5. A frase visível, por busca da chave em `ia-app/locales/pt_BR.ts`. Não carregue o arquivo inteiro.
6. Quem vê, no `filterMenu` desse modelo e no teste `sidebar-menu-model.test.ts`.
7. O componente da tela e, se existir, o teste e2e em `ia-app/e2e/`.
8. Para nó de fluxo, a paleta em `ia-app/components/tasks/flow/` e o tipo correspondente no `ia-executor`. O nome que a pessoa vê precisa ser o mesmo dos dois lados. O passo de campo continua no manual do editor.
9. Para print: `references/captura.md` e o asset que a página já aponta em `.gitbook/assets/`.

Ache o checkout da wiki nesta ordem: pasta do workspace cujo remote é `sol7/ia-machine-docs`, pasta irmã `../ia-machine-docs`, caminho que a pessoa passou. Sem checkout, auditar pode usar o GitHub em modo leitura. Escrever para e pede o caminho. Não publique página dentro do monorepo por falta de checkout.

## Rótulos

Cada achado do relatório leva um destes rótulos:

| Rótulo | Significado |
|---|---|
| Fato da tela | Visto no menu, no componente, na chave de `pt_BR`, no teste ou na captura autenticada |
| Fato da wiki | Frase que já está na página ou no `SUMMARY.md` |
| Lacuna | A página não diz um fato da tela, ou diz outra coisa |
| Hipótese | Ainda não foi visto no código nem na página |

Hipótese não vira frase publicada. No modo escrever, hipótese vira pergunta e a página espera.

Nomes internos do teste de menu, como Explorer e Expert, não entram na wiki. O papel publicado é o nome que a pessoa vê. A chave em `pt_BR` decide esse nome.

## Contrato da página

Releia `ESTILO.md` antes de escrever. O piso é este:

- Português do Brasil, para quem usa a plataforma. Primeiro o que a coisa é e o que muda para a pessoa. Depois campo e botão.
- Nomes do menu como estão em `pt_BR` para a chave daquele item. Os nomes estáveis do estilo são: IA Assistant, IA Operations, Meu Copilot, Colaboradores digitais, Copilots, Tarefas, Conectores, Torre de Controle, Atividades, Execuções, Interações humanas, Artefatos, DataTables.
- Seções do site: Começar, IA Assistant, IA Operations, Referência. Grupo dentro de IA Operations é título do menu lateral daquela seção.
- Ordem da página de tela: para que serve, quem vê, onde fica, o que a tela mostra, campos, o que dá para fazer, limite atual. Dúvidas comuns só com fato que a própria wiki já sustenta.
- Onde fica cita a rota do produto.
- Campo desligado, item em breve e item cadeado ficam numa linha.
- A página descreve o que a pessoa faz. Ficam de fora código, serviço interno, fila, banco e nome de pasta do repositório. A página também não diz "não visto" nem "repositório".
- Frase de interface só entra quando é a frase que a pessoa vê, copiada de `pt_BR.ts` ou do componente. A citação do arquivo fica no relatório, não na página.
- Item de menu sem rota, ou com `locked: true`, não entra no `SUMMARY.md`.
- Uma página explica uma área.
- Várias entradas na mesma página copiam o `hint`, o cartão e o `content-ref` de uma página-modelo. A frase do cartão já existe na documentação.
- Link na mesma seção é caminho relativo, como `ficha.md`. Link para outra seção copia o formato já usado, como `/operations/torre-de-controle` e `/assistant/dispositivos`.
- Página de nó diz o papel do bloco no caminho que sai do Início. O formulário continua no **Abrir manual do nó**. Se a tela disser "Ainda não há manual para este nó.", a página registra essa frase e não inventa o passo a passo. Confirme a frase no componente antes de copiar.
- Print: siga `references/captura.md`. Reuse o nome de arquivo que a página já aponta quando for a mesma vista. Print novo autenticado grava em `{seção}/.gitbook/assets/`. Não invente imagem com gerador. Não apague asset ainda referenciado por outra página. Alt text em português, sem segredo nem PII.

Páginas-modelo, nesta ordem de preferência para o tipo de página: `operations/colaboradores.md` para tela de lista, `comecar/README.md` para página de entrada, `referencia/nos/se.md` para nó. Antes de criar página de nó, releia a lista de nomes sem página em `referencia/README.md`.

Três nomes parecem a mesma coisa. Trate cada um como em `references/glossario.md` e confirme no código da área antes de repetir.

## Captura autenticada

Resumo; o passo a passo completo está em `references/captura.md`.

- Secrets: `IAMACHINE_BASE_URL`, `IAMACHINE_EMAIL`, `IAMACHINE_PASSWORD` (opcionais: `IAMACHINE_PROJECT_ID`, `IAMACHINE_TOTP_SECRET`).
- Sem os três obrigatórios: continue texto; marque captura bloqueada pelo **nome** do secret ausente.
- Abra a rota real com browser autenticado (`computerUseV2` quando existir).
- Grave PNG em `{seção}/.gitbook/assets/{slug}-NN.png` e referencie na página.
- Uma área, um print principal; no máximo um extra.
- Nunca cole senha, TOTP ou cookie no chat, no commit ou no relatório.

## Auditar

Entregue este relatório e pare (salvo modo autônomo, que segue para escrever se houver lacuna).

```markdown
## Auditoria

- Área:
- Modo: auditar

### Fato da tela

- Menu:
- Chave:
- Rota:
- Ambiente: IA Assistant ou IA Operations
- Quem vê:
- Frases da interface:
- Limite: em uso, cadeado, ou some por papel ou por projeto
- Captura: feita (arquivo) | bloqueada (secret) | dispensada

### Fato da wiki

- Seção:
- Página: caminho ou "sem página"
- O que a página já afirma:
- Asset atual:

### Lacunas

- 

### Hipóteses

- nenhuma, ou a pergunta que falta

### Fora da wiki

- Item cadeado, nome interno, ou comportamento que a página de cliente não publica
```

## Escrever

Só com pedido explícito de atualizar a wiki, ou no passo escrever do modo autônomo, e só depois de uma auditoria da mesma área nesta conversa. Se a auditoria não existir, faça-a primeiro e mostre. Grave em seguida se o pedido de escrever já veio junto.

- Atualize a página existente ou crie uma, no diretório da seção certa.
- Atualize o `SUMMARY.md` daquela seção quando a página é nova.
- Rode a captura autenticada quando a página tiver (ou precisar de) print e os secrets existirem. Substitua o asset do mesmo nome se a vista for a mesma.
- Se a captura falhar, publique o texto e deixe o asset antigo; registre a falha no relatório. Não invente PNG.
- Pare e pergunte quando a tela e a wiki divergem sobre quem vê, ou quando o item está cadeado. Publicar passo a passo de item sem rota quebra o estilo. No modo autônomo, registre a pergunta na fila e passe para a próxima área sem publicar o passo a passo duvidoso.
- Mostre o relatório curto e o que mudou na página.

A página nova segue os títulos da página-modelo do mesmo tipo. Título de tela sem efeito conhecido ganha a frase do que muda para a pessoa.

## Corrigir

- Troque a frase que a pessoa apontou.
- Se a correção separa dois conceitos que esta skill pode confundir de novo, acrescente uma entrada no glossário desta skill, com a fonte "correção da pessoa" e a data. Não grave esse glossário em repositório (no Customize). No agente hospedado, o glossário da cópia em `bot/skills/` pode receber a mesma linha.

## Autônomo

Só o agente documentador (ou a pessoa pedindo "rode autônomo na área X").

1. Escolha **uma** área da fila (menu com rota, ainda não documentada ou com lacuna).
2. Auditar.
3. Se não houver lacuna nem asset velho: marque a área como ok e pare.
4. Se houver lacuna: escrever a página.
5. Captura autenticada conforme `references/captura.md`.
6. Commit em branch a partir de `main`, uma área por branch (ou um commit por área na branch do agente, conforme a política do agente).
7. Push/PR só se a política do agente disser que está liberado; senão pare no commit local e reporte.

## Git

Wiki, quando a pessoa pedir para guardar, ou no modo autônomo:

- Branch a partir da `main` do `ia-machine-docs`. Um assunto por branch (humano) ou a política do agente.
- Não faça commit na `main`. A `main` é o que o GitBook publica.
- Commit em português, dizendo a página.
- Chat Cursor humano: sem push e sem pull request até a pessoa pedir. Se ela pedir pull request, entregue o comando `gh pr create --base main --head NOME-DA-BRANCH --title "..." --body "..."` e não execute — salvo esta Cloud Agent session em que a pessoa já pediu o fluxo completo de PR.
- Agente `docs-cliente` hospedado: siga `bot/instructions.md` (abrir PR draft vs só commit).

Produto:

- Não altere `ia-app` nem `ia-executor` para documentar.
- Não crie arquivo de skill no monorepo do produto e não abra pull request por causa desta skill no produto.

## Recusas

- Implementar ou corrigir código do produto.
- Abrir página para item sem rota, ou passo a passo de item cadeado, desligado ou em breve.
- Copiar PRD, `feature-docs/`, `docs/` ou `nodes.md` para a wiki.
- Inventar rótulo, rota, papel, mensagem de sucesso ou mensagem de erro.
- Inventar print com gerador de imagem ou colar credencial no transcript.
- Reescrever uma seção inteira num único pedido humano (autônomo: uma página por turno).
- Gravar direto em `main` do docs ou em `develop` do produto.

## Revisão silenciosa

Antes de entregar, confira:

- O modo é o que a pessoa pediu. Auditar não deixou diff.
- Toda rota e todo papel do relatório foram lidos no menu ou estão marcados como hipótese.
- A frase de interface citada existe em `pt_BR` ou no componente.
- A página, se houve escrita, segue a ordem do `ESTILO.md` e uma página-modelo.
- Item cadeado não entrou no `SUMMARY.md`.
- Meu Copilot, colaborador digital e Copilot do projeto não foram tratados como a mesma lista.
- Não sobrou nome de pasta do monorepo, nem "não visto", na página.
- Se houve captura: o PNG existe no caminho referenciado, alt text ok, nenhum secret no diff.

Não mostre esta revisão na resposta.

## Perguntas de prova

Depois de mudar o glossário, responda de novo, com a fonte:

1. Onde fica Colaboradores digitais, e quem não vê?
2. Meu Copilot entra nessa lista?
3. O que a página de Colaboradores diz que volta da lixeira, e o código confirma?
4. Switch tem página de uso?
5. Onde fica o passo a passo dos campos do nó Se?
6. Quais três secrets a captura autenticada exige, e o que fazer se faltar um?

Se uma resposta mudar sem o produto ter mudado, a skill regrediu. Ajuste o glossário.
