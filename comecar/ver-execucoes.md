---
description: "Ler a lista de Execuções, os filtros visíveis e a paginação, sem abrir uma linha."
---

# Ver o histórico de execuções

**Execuções** fica em **Orquestração e execução**, na aba **IA Operations**. O texto da página diz: **Acompanhe ocorrências, resultados técnicos e saídas lógicas das tarefas.** Este percurso só lê a lista. Não abre uma linha e não baixa arquivo.

{% stepper %}
{% step %}
## Abra Execuções

No menu lateral, em **Orquestração e execução**, clique em **Execuções**.

![Lista de execuções com 666 registros e a primeira página aberta](.gitbook/assets/06-execucoes-lista.png)

Neste print o canto direito marca **666 execuções**, **175 sucesso** e **491 erro**.
{% endstep %}

{% step %}
## Leia uma linha

Cada linha traz o nome da tarefa, a versão, o colaborador, o estado, a origem e a data.

Neste print a primeira linha é **Monitoramento API Cacau e Açúcar**, **Versão 3.8**, colaborador **Pedro**. O estado é **Falhou**, com **Falhou em 3 segundos**. A origem é **Agendamento**. A data é **11/12 18:40**. As outras linhas visíveis desta página também estão **Falhou**, com a mesma tarefa e origem **Agendamento**.

O fim de cada linha tem ícones de tentar de novo, ver e baixar. Este percurso não clica neles.
{% endstep %}

{% step %}
## Use o que a barra mostra

Acima da lista, **Lista** está marcado. **Linha do tempo** fica ao lado. A busca pede **Buscar por tarefa ou execução...**

Os filtros visíveis neste print:

| Filtro | Neste print |
| --- | --- |
| Colaborador | Todos |
| Resultado técnico | Todos |
| Origem | Todas |
| Período | **De: 04/12/2026** **Até: 11/12/2026** |

As abas contam o estado. Neste print:

| Aba | Contagem |
| --- | --- |
| Todos | 666 |
| Sucesso | 175 |
| Erro | 491 |
| Em execução | 0 |
| Aguardando | 0 |
| Cancelado | 0 |
| Interrompida pelo revisor | 0 |

Este percurso não troca aba nem filtro. A lista continua na aba **Todos**.
{% endstep %}

{% step %}
## Passe de página

O rodapé diz **Exibindo 1–10 de 666 execuções**. O seletor mostra **10 por página**. As páginas marcadas vão até **67**. A página **1** está aberta.

A segunda página não entra neste percurso.
{% endstep %}
{% endstepper %}

## Limite deste percurso

A tela mostra **Lista** e **Linha do tempo**. O passo a passo fica em **Lista**. Os ícones do fim da linha aparecem e não são abertos. Os totais do canto mudam com o projeto e com o intervalo **De** / **Até**.

## Dúvidas comuns

As marcas do canto dizem **175 sucesso** e **491 erro**, e a aba **Erro** está em **491**. As linhas visíveis desta primeira página estão **Falhou**.

A origem desta primeira página é **Agendamento**. A aba **Em execução** e a aba **Aguardando** existem e, neste print, estão em zero.
