# Execuções

Execuções mostra o que ainda vai rodar, o que está rodando e o que já terminou, com filtro e duas formas de ler a mesma ocorrência. Atividades, ao lado, só lê o que já fechou em sucesso ou falha. Se a pergunta é "está em andamento?", a resposta está aqui.

## Para que serve

Mostra o que está por vir, o que está rodando e o que terminou.

## Quem vê

Quem acompanha o projeto.

## Onde fica

`/executions`. No menu do IA Operations é o item **Execuções**. A vista padrão é a **Lista**; a **Linha do tempo** lê a ordem no período.

## O que a tela mostra

![Lista de execuções](.gitbook/assets/execucoes-01.png)

O título é **Execuções**. A descrição é **Acompanhe ocorrências, resultados técnicos e saídas lógicas das tarefas.** O canto marca **N execuções**, **N sucesso** e **N erro**.

Você troca entre **Lista** e **Linha do tempo**. Abaixo dos filtros, as abas de resultado técnico contam o recorte: **Todos**, **Sucesso**, **Erro**, **Em execução**, **Aguardando**, **Cancelado** e **Interrompida pelo revisor**.

Cada linha traz o nome da tarefa, a versão (quando houver) e o colaborador, o resultado (por exemplo **Falhou** ou **Sucesso**), a origem, a data e as ações da linha.

| Resultado na lista | O que significa |
| --- | --- |
| Sucesso | A execução terminou sem falha |
| Falhou | A execução terminou com falha (a aba de filtro chama isso de **Erro**) |
| Em execução / Executando | A execução está em andamento |
| Aguardando | A execução espera uma condição ou uma resposta |
| Cancelado | A execução foi cancelada |
| Interrompida pelo revisor | Um revisor interrompeu a execução |

Aguardando é o estado em que uma revisão humana pode estar no caminho. A fila para responder fica em Interações humanas. No detalhe do fluxo pode aparecer **Ignorado** para um passo que não rodou; isso é diferente de falhou e não é uma aba desta lista.

## Campos

**Buscar por tarefa ou execução...**, colaborador, resultado técnico, origem e intervalo de datas (**De** / **Até**).

A origem diz por que a execução nasceu. Na tela aparecem, entre outras, **Agendamento**, **Manual**, **API**, **E-mail**, **WhatsApp** e **Chat**. O intervalo de datas limita o período, independente do recorte Hoje da Torre. O filtro de projeto só aparece na visão de plataforma, não nesta lista do projeto.

## O que dá para fazer

Na linha: baixar, tentar de novo e abrir o detalhe. Quem tem permissão pode cancelar uma execução em andamento. Durante o pedido, o botão mostra **Cancelando...**.

{% hint style="info" %}
Ao terminar, a mensagem é **Execução cancelada**.
{% endhint %}

Tentar de novo dispara outra vez o que você está vendo. Baixar guarda uma cópia. Encerrar para a execução em andamento. Uma execução que já terminou não volta a aguardar pessoa.

## Limite atual

{% hint style="warning" %}
Se o cancelamento já estiver em andamento, se a execução não for encontrada ou se você não tiver permissão, a tela explica o motivo e nada além disso é cancelado.
{% endhint %}

Uma execução cancelada ou já encerrada não cria revisão humana.

{% content-ref url="interacoes-humanas.md" %}
[Interações humanas](interacoes-humanas.md)
{% endcontent-ref %}

## Dúvidas comuns

**Está Aguardando. O que eu faço?**
A execução espera uma condição ou uma resposta. Se a espera é uma pessoa, abra Interações humanas. Responder faz o fluxo seguir pela saída Respondido. Deixar o prazo acabar faz seguir pela saída Timeout.

**Cancelei e nasceu um pedido de aprovação.**
Não nasce. Uma execução cancelada ou já encerrada não cria revisão humana. Se o botão ficou em **Cancelando...**, o pedido já está em curso. Um segundo cancelamento não avança além do que a tela explicar.

**A lista de tarefas diz que a última execução ficou indisponível.**
A lista de tarefas continua aberta. O histórico e o estado ficam nesta tela, com busca, colaborador, resultado, origem e intervalo de datas.

**Não há nada no período, mas a tarefa existe.**
A tarefa pode estar inativa, sob demanda, ou fora do intervalo **De** / **Até**. A mensagem **Nenhuma execução encontrada** (ou **Nenhuma execução corresponde a estes filtros.**) fala do recorte e dos filtros, não do cadastro da tarefa.
