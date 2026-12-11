import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "Peek the docs queue via next_area.",
  async test(t) {
    await t.send(
      "Use a tool next_area com action peek e diga qual é a próxima área da fila.",
    );
    t.succeeded();
    t.calledTool("next_area");
  },
});
