/** Default queue of wiki areas for the autonomous documenter. One area per run. */

export type AreaItem = {
  id: string;
  secao: "comecar" | "assistant" | "operations" | "referencia";
  pagina: string;
  rotaProduto: string;
  titulo: string;
};

export const FILA_PADRAO: AreaItem[] = [
  {
    id: "operations/torre-de-controle",
    secao: "operations",
    pagina: "torre-de-controle.md",
    rotaProduto: "/central",
    titulo: "Torre de Controle",
  },
  {
    id: "operations/colaboradores",
    secao: "operations",
    pagina: "colaboradores.md",
    rotaProduto: "/agents",
    titulo: "Colaboradores digitais",
  },
  {
    id: "operations/execucoes",
    secao: "operations",
    pagina: "execucoes.md",
    rotaProduto: "/executions",
    titulo: "Execuções",
  },
  {
    id: "operations/tarefas",
    secao: "operations",
    pagina: "tarefas.md",
    rotaProduto: "/tasks",
    titulo: "Tarefas",
  },
  {
    id: "assistant/chat",
    secao: "assistant",
    pagina: "chat.md",
    rotaProduto: "/chat",
    titulo: "Meu Copilot no chat",
  },
  {
    id: "operations/conectores",
    secao: "operations",
    pagina: "conectores.md",
    rotaProduto: "/connectors",
    titulo: "Conectores",
  },
  {
    id: "operations/datatables",
    secao: "operations",
    pagina: "datatables.md",
    rotaProduto: "/datatables",
    titulo: "DataTables",
  },
  {
    id: "operations/atividades",
    secao: "operations",
    pagina: "atividades.md",
    rotaProduto: "/central/activities",
    titulo: "Atividades",
  },
  {
    id: "operations/interacoes-humanas",
    secao: "operations",
    pagina: "interacoes-humanas.md",
    rotaProduto: "/human-interactions",
    titulo: "Interações humanas",
  },
  {
    id: "assistant/tarefas",
    secao: "assistant",
    pagina: "tarefas.md",
    rotaProduto: "/chat/scheduled",
    titulo: "Tarefas do Copilot",
  },
];

export const KV_CURSOR = "docs-cliente:fila:cursor";
export const KV_DONE = "docs-cliente:fila:done";
