# Captura autenticada

Protocolo para tirar print da tela real do IAMachine e gravar em `{seção}/.gitbook/assets/`. Conferido como procedimento da skill em 2026-12-11. Segredos nunca entram no chat, no commit, no relatório nem no alt text.

## Segredos

Nomes obrigatórios no ambiente do agente (Cloud Agent Secrets ou secrets do Agent SDK):

| Nome | Uso |
|---|---|
| `IAMACHINE_BASE_URL` | Origem do **app** do produto (login), sem barra final (ex.: `https://app.exemplo.com`). **Não** é a URL do GitBook (`https://ia-machine.gitbook.io/...`). O GitBook só publica o markdown/PNG que está na `main` do `ia-machine-docs`. |
| `IAMACHINE_EMAIL` | Conta de documentação com acesso às telas publicáveis |
| `IAMACHINE_PASSWORD` | Senha dessa conta |

Opcionais:

| Nome | Uso |
|---|---|
| `IAMACHINE_PROJECT_ID` | Projeto padrão, se o login pedir escolha |
| `IAMACHINE_TOTP_SECRET` | Só se o login exigir TOTP; nunca imprima o código no relatório |

Sem `IAMACHINE_BASE_URL`, `IAMACHINE_EMAIL` e `IAMACHINE_PASSWORD`, a captura não roda. Auditar e escrever o texto ainda podem seguir. No relatório, diga "captura bloqueada: secret ausente" e cite só o **nome** do secret.

Nunca peça o valor no chat. Oriente a pessoa a cadastrar em Cursor → Cloud Agents / App Secrets, ou no painel do agente hospedado.

## Conta

- Use conta de documentação, não a conta pessoal da pessoa.
- O papel da conta precisa ver a área. Se a tela some por papel, registre no relatório e não invente print.
- Não altere dados de produção além do necessário para abrir a tela (abrir lista, trocar aba). Não crie colaborador, tarefa ou conector só para documentar, salvo pedido explícito.

## Ferramenta

Prefira o subagente `computerUseV2` (Playwright) com brief completo. Em Cloud Agent sem esse subagente, use o fluxo de browser disponível no ambiente. Não invente PNG com gerador de imagem. Não use print genérico de outro produto.

## Passos

1. Leia a rota da área no menu (`sidebar-menu-model.ts`) e o caminho do asset na página da wiki, se existir.
2. Confirme os três secrets pelo nome (existência), sem imprimir valores.
3. Brief do browser:
   - Abra `{IAMACHINE_BASE_URL}` + rota (ex.: `/agents`).
   - Se houver tela de login, preencha e-mail e senha a partir dos secrets do ambiente (variáveis), nunca a partir do transcript.
   - Se pedir projeto, use `IAMACHINE_PROJECT_ID` ou o primeiro projeto permitido à conta de documentação.
   - Espere a tela estável (lista/carregamento sumiu). Feche modal, tour e banner que tapem o conteúdo.
   - Tire **um** print da viewport da área (não da página inteira rolada, salvo a página da wiki já usar print longo).
   - Devolva o caminho do arquivo PNG no disco do agente.
4. Destino na wiki: `{seção}/.gitbook/assets/{slug}-NN.png`.
   - `{slug}` é o nome do markdown sem `.md` (ex.: `colaboradores` → `colaboradores-01.png`).
   - Se a página já aponta um arquivo, **substitua o mesmo nome** quando a captura for atualização da mesma vista.
   - Print extra (segundo ângulo) só com lacuna clara; use `-02`, `-03`.
5. Na página markdown, mantenha ou acrescente:

```markdown
![Texto alternativo descrevendo o que a pessoa vê](<.gitbook/assets/{slug}-01.png>)
```

O alt descreve a tela em português, sem dado sensível (e-mail da conta, token, nome de cliente real se for PII).

6. No relatório curto, diga: arquivo gravado, rota capturada, se substituiu ou criou.

## Qualidade

- Resolução mínima útil: largura ≥ 1280 CSS px quando o ambiente permitir.
- Tema claro, se o produto tiver escolha (wiki de cliente usa visual padrão).
- Sem dados de teste óbvios com palavrão, Lorem ou UUID enorme no centro, se der para evitar com a conta de docs.
- Não recorte com gerador externo. Aceite o PNG do browser.
- Não apague asset que outra página ainda referencia. Antes de renomear, busque o nome do arquivo no diretório da seção.

## Falhas

| Sintoma | Ação |
|---|---|
| Login falhou / 401 | Pare a captura. Não tente força bruta. Reporte "login falhou" sem detalhar a senha. |
| Tela em branco / spinner infinito | Uma retentativa. Se persistir, lacuna "tela não estabilizou". |
| Redirect para outra rota | Confira papel e projeto. Hipótese no relatório. |
| Item cadeado ou sem rota | Sem captura. Recusa do contrato da página. |
| SSO / tela fora do e-mail+senha | Pare. Peça à pessoa outro secret ou fluxo (ex.: magic link) antes de continuar. |

## Modo autônomo

O agente documentador chama este protocolo **depois** da auditoria e **antes** de fechar o commit da página, quando o modo for escrever ou autônomo e os secrets existirem. Uma área, um print principal, no máximo um extra.
