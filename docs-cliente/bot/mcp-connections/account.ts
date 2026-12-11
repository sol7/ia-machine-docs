import { defineConnection } from "@grok/agent-sdk/connections";

/** Connectors already authorized on the Cursor account (GitHub, GitBook, …). */
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
});
