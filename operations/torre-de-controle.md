# Torre de Controle

A Torre é o painel da operação no projeto aberto. Ela não cria o colaborador nem desenha a tarefa. Ela mostra o período, deixa filtrar por quem executa e reúne os blocos em que a empresa lê o que está acontecendo. Quando você escolhe um colaborador e usa a barra de lançamento, a plataforma abre o chat dele com o texto já digitado.

## Para que serve

Reúne a visão do que a operação está fazendo, inclusive as execuções do dia.

## Quem vê

Quem tem o projeto aberto. Sem projeto, a tela pede para escolher ou criar um.

## Onde fica

`/central`. No menu do IA Operations é o item **Torre de Controle**, no topo, sem grupo com título. É a casa da aba IA Operations.

## O que a tela mostra

![Torre de Controle no período Hoje](.gitbook/assets/torre-de-controle-01.png)

O título é **Torre de Controle**. Acima dele aparece **Visão executiva**; abaixo, **Equipe de colaboradores digitais**. O período marcado é **Hoje**, **Semana** ou **Mês**. Ao lado, **ao vivo**, com a hora da última atualização (por exemplo, "há 2s").

Na visão executiva, de cima para baixo:

| Bloco | O que a pessoa vê |
| --- | --- |
| Operação agora | Três cartões: **Precisa de você**, **Acontecendo agora** e **A seguir**. Cada um abre o detalhe por colaborador. |
| Filtro de colaboradores | Avatares (incluindo todos), o campo **Buscar colaboradores digitais...** e o botão **Operar um colaborador digital**. Com um colaborador escolhido, aparece a barra de texto e voz que abre o chat dele. |
| Resultado no período | Números do recorte (atuantes, tarefas agendadas, executadas, concluídas, taxa de sucesso) e o valor gerado / capacidade recuperada, mais o resumo da operação (colaboradores ativos, tarefas cadastradas, automatizadas). |
| Diário da Equipe | Cada bolinha é uma execução, por colaborador e horário. |
| Equipe de colaboradores digitais | Ranking e estado dos colaboradores no recorte. |
| Ritmo de trabalho | Agenda e ritmo do período. |
| Inteligência & decisões | Insights: tipo, colaborador, abrir detalhe e excluir. |

Há também a **Visão tática**: conversa e abas acopladas ao colaborador escolhido. Ela não é a visão padrão ao abrir `/central`.

Se o período é Hoje e o filtro é um colaborador, os blocos falam desse recorte, não da empresa inteira em qualquer data. Excluir um insight tira o item da Torre. Não apaga a execução que o originou.

## Campos

O período e o colaborador digital do filtro.

## O que dá para fazer

Trocar o período, filtrar por colaborador, abrir os cartões de Operação agora, operar um colaborador pela barra, abrir um insight e ir para a visão tática. Para um painel em tela cheia, use o Modo TV. Ele não está no menu lateral.

<table data-view="cards"><thead><tr><th>A partir da Torre</th><th data-card-target data-type="content-ref">Abrir</th></tr></thead><tbody><tr><td><strong>Modo TV</strong><br>Tela cheia para painel. Não está no menu lateral.</td><td><a href="modo-tv.md">modo-tv</a></td></tr><tr><td><strong>Atividades</strong><br>O que a operação fez no período.</td><td><a href="atividades.md">atividades</a></td></tr><tr><td><strong>Execuções</strong><br>Lista ou linha do tempo do que rodou.</td><td><a href="execucoes.md">execucoes</a></td></tr><tr><td><strong>Interações humanas</strong><br>Fila do que o fluxo parou para uma pessoa decidir.</td><td><a href="interacoes-humanas.md">interacoes-humanas</a></td></tr></tbody></table>

## Limite atual

O detalhe interno de cada métrica, além dos nomes desta página, não está descrito aqui. O que está descrito é o recorte, o filtro, o indicador ao vivo e o que cada bloco reúne na ordem da tela.

## Dúvidas comuns

**O diário da equipe é um texto escrito por alguém?**
Cada ponto do Diário da Equipe é uma execução. Para ver status, origem e o que ainda vai rodar, abra Execuções.

**Mandei um texto pela barra e ele já foi para o cliente?**
A barra abre o chat daquele colaborador com a mensagem digitada. O envio para fora continua dependendo do que o chat pedir. No Copilot pessoal, nada sai sem o ok de quem conversa.

**Quero deixar a Torre numa TV da sala.**
Abra o Modo TV, em `/central/tv`. Ele alterna cenas em tela cheia. Não há um item com esse nome no menu lateral.

**O número não bate com o que eu vi de manhã.**
Olhe a hora da última atualização no indicador ao vivo e o período selecionado. Hoje, Semana e Mês não mostram o mesmo recorte.
