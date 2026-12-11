# Meu Copilot no chat

O Chat é a tela em que o pedido vira conversa. No menu do IA Assistant, **Meu Copilot** abre esta casa. Nada é enviado para fora, por e-mail ou WhatsApp, sem o seu ok. A mesma superfície também abre quando a Torre manda você continuar com um colaborador.

## Para que serve

O Chat é onde o Copilot trabalha com a pessoa. Dá para falar com o Meu Copilot ou com um colaborador digital e continuar uma conversa.

## Quem vê

Só essa pessoa conversa com o Meu Copilot. A criação e o perfil lembram que a conversa é privada. A conversa com um colaborador digital é outra conversa, com outro destinatário.

## Onde fica

`/chat` e `/agent/[id]/chat/[chatId]`. No menu do IA Assistant é o item **Meu Copilot**, rota `/chat`. A barra da Torre de Controle também abre um chat já com a mensagem digitada, no chat principal daquele colaborador.

## O que a tela mostra

![Caixa do Meu Copilot na home do chat](.gitbook/assets/chat-01.png)

A saudação muda com o horário e o seu nome (**Bom dia**, **Boa tarde** ou **Boa noite**). O título pergunta **Como posso ajudar você hoje?** A linha de apoio diz: **Peça em linguagem natural, use uma habilidade da biblioteca ou crie uma tarefa. Eu já conheço seu projeto, seus contatos e o que chegou hoje.**

A caixa de mensagem pede **Escreva sua solicitação...**. O destinatário já vem como **Meu Copilot**, com **Fontes** e **Projeto** ao lado. Em **Ferramentas** aparecem atalhos como **Habilidade**, **Tarefa**, **Artefato**, **BIMachine**, **Pesquisar na web** (quando ainda não liberado, a tela marca **Em breve**) e **Todas as ferramentas**.

O cartão **Habilidades** explica os prompts padronizados da biblioteca. Sem itens liberados, a mensagem é **Nenhuma habilidade disponível**.

**Conversas recentes** traz **Buscar conversas…**. Sem histórico, a lista diz **Nenhuma conversa ainda.**

À direita, **O que eu acompanho para você** resume onde o Copilot procura antes de responder (**Contatos**, **E-mail**, **WhatsApp**, **Agenda**, **Dados e Arquivos**), cada um com um atalho **Perguntar** quando fizer sentido. **E-mail** e **WhatsApp** podem aparecer como **Conectar** enquanto o canal não estiver configurado. Mais abaixo ficam **Últimos artefatos** e o atalho **Na sua Mesa**, com a contagem da seleção inicial da fila.

## Campos

O texto da solicitação e o destinatário. Sem destinatário, não há para quem enviar.

## O que dá para fazer

Escrever a solicitação, escolher uma ferramenta ou habilidade, abrir conversas recentes, conectar e-mail ou WhatsApp quando quiser e ir para a Mesa pelo atalho da fila. Mensagem nova pedida no chat continua pedindo confirmação no próprio chat.

<table data-view="cards"><thead><tr><th>Onde continuar</th><th data-card-target data-type="content-ref">Abrir</th></tr></thead><tbody><tr><td><strong>E-mail</strong><br>O e-mail do Copilot lê a sua caixa e envia em seu nome só quando você pede no chat.</td><td><a href="email.md">email.md</a></td></tr><tr><td><strong>WhatsApp</strong><br>O WhatsApp do Copilot envia mensagens pelo seu número quando você pede no chat.</td><td><a href="whatsapp.md">whatsapp.md</a></td></tr><tr><td><strong>Voz</strong><br>A voz do Copilot serve para respostas em áudio e para a Voz ao Vivo.</td><td><a href="voz.md">voz.md</a></td></tr><tr><td><strong>Tarefas do Copilot</strong><br>Tarefas que o Copilot da pessoa dispara.</td><td><a href="tarefas.md">tarefas.md</a></td></tr><tr><td><strong>Artefatos do chat</strong><br>Meus artefatos e Compartilhado comigo.</td><td><a href="artefatos.md">artefatos.md</a></td></tr></tbody></table>

## Limite atual

Nada sai sem o ok da pessoa. **Pesquisar na web** pode continuar **Em breve**. O e-mail e o WhatsApp podem continuar pedindo **Conectar**. O chat em texto funciona assim mesmo.

## Dúvidas comuns

**Escrevi e o envio não sai.**
Confira o destinatário. Depois do primeiro acesso ele já vem em **Meu Copilot**. Sem destinatário, não há para quem enviar.

**Falei com o Meu Copilot. O administrador consegue ler?**
Não. A conversa do Meu Copilot é sua. A conversa com um colaborador digital da operação é outra.

**Pedi um e-mail no chat e nada foi enviado.**
Mensagem nova pedida no chat continua pedindo confirmação no próprio chat. **E-mail** e **WhatsApp** aparecem como **Conectar** enquanto o canal não foi configurado. Conectar não faz o envio sozinho.

**A Torre me trouxe para cá com um texto pronto.**
A barra de lançamento da Torre abre este chat com a mensagem já digitada, no colaborador que você escolheu lá. Você ainda confirma antes de enviar.

**Onde fica a conversa de ontem?**
Em **Conversas recentes** nesta tela, ou no menu em Interações. Sem histórico, a home diz **Nenhuma conversa ainda.**
