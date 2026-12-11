import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

const REQUIRED = [
  "IAMACHINE_BASE_URL",
  "IAMACHINE_EMAIL",
  "IAMACHINE_PASSWORD",
] as const;

const OPTIONAL = ["IAMACHINE_PROJECT_ID", "IAMACHINE_TOTP_SECRET"] as const;

function present(name: string): boolean {
  const v = process.env[name];
  return typeof v === "string" && v.trim().length > 0;
}

export default defineTool({
  description: prompt`
    Confere se os secrets de captura autenticada existem no ambiente.
    Devolve só booleanos pelos nomes. Nunca devolve valores.
    IAMACHINE_BASE_URL é a URL do produto (login no app), não a URL do GitBook.
  `,
  effect: "read",
  inputSchema: z.object({}),
  async execute() {
    const required: Record<string, boolean> = {};
    for (const name of REQUIRED) {
      required[name] = present(name);
    }
    const optional: Record<string, boolean> = {};
    for (const name of OPTIONAL) {
      optional[name] = present(name);
    }
    const ready = REQUIRED.every((name) => required[name]);
    return {
      ready,
      required,
      optional,
      reminder:
        "IAMACHINE_BASE_URL é a origem do app de login (ex.: https://app.suaempresa.com), sem barra final. Não use a URL do GitBook (ia-machine.gitbook.io). A wiki publicada sai do git ia-machine-docs na main. Sem ready=true, documente o texto e marque captura bloqueada pelo nome do secret.",
    };
  },
});
