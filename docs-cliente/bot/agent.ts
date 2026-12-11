import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
  // Wiki files live as siblings of this project in sol7/ia-machine-docs.
  local: {
    cwd: "..",
  },
});
