import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import {
  FILA_PADRAO,
  KV_CURSOR,
  KV_DONE,
  type AreaItem,
} from "../lib/fila.js";

type DoneMap = Record<string, { at: string; status: string }>;

function parseDone(raw: unknown): DoneMap {
  if (!raw || typeof raw !== "object") return {};
  return raw as DoneMap;
}

function pending(done: DoneMap): AreaItem[] {
  return FILA_PADRAO.filter((a) => !done[a.id]);
}

export default defineTool({
  description: prompt`
    Escolhe a próxima área da fila de documentação da wiki de cliente.
    Use no modo autônomo antes de auditar/escrever.
    action=peek só lê; advance marca a área atual como feita e devolve a seguinte;
    mark_done marca um id; reset limpa o progresso da fila.
  `,
  effect: ({ action }) => (action === "peek" ? "read" : "idempotent"),
  inputSchema: z.object({
    action: z.enum(["peek", "advance", "mark_done", "reset"]),
    areaId: z.string().optional(),
    status: z
      .enum(["ok", "escrito", "bloqueado", "pergunta"])
      .optional()
      .describe("Status ao marcar done/advance. Default escrito."),
  }),
  async execute({ action, areaId, status }, ctx) {
    if (action === "reset") {
      await ctx.host.kv.delete(KV_CURSOR);
      await ctx.host.kv.delete(KV_DONE);
      return {
        ok: true,
        action: "reset",
        filaLength: FILA_PADRAO.length,
        next: FILA_PADRAO[0] ?? null,
      };
    }

    const done = parseDone(await ctx.host.kv.get(KV_DONE));
    const open = pending(done);

    if (action === "peek") {
      const next = open[0] ?? null;
      return {
        ok: true,
        action: "peek",
        remaining: open.length,
        total: FILA_PADRAO.length,
        next,
        wikiPaths: next
          ? {
              pagina: `${next.secao}/${next.pagina}`,
              assets: `${next.secao}/.gitbook/assets/`,
              summary: `${next.secao}/SUMMARY.md`,
              estilo: "ESTILO.md",
            }
          : null,
        note: next
          ? "Uma área por turno. Carregue a skill documentar-cliente e rode o modo autônomo."
          : "Fila vazia. Use reset para recomeçar ou peça uma área fora da fila.",
      };
    }

    if (action === "mark_done") {
      const id = areaId ?? open[0]?.id;
      if (!id) {
        return { ok: false, error: "Nenhuma área para marcar." };
      }
      const known = FILA_PADRAO.some((a) => a.id === id);
      if (!known) {
        return { ok: false, error: `Área desconhecida: ${id}` };
      }
      done[id] = {
        at: new Date().toISOString(),
        status: status ?? "escrito",
      };
      await ctx.host.kv.put(KV_DONE, done);
      const remaining = pending(done);
      return {
        ok: true,
        action: "mark_done",
        marked: id,
        status: done[id].status,
        remaining: remaining.length,
        next: remaining[0] ?? null,
      };
    }

    // advance = mark current (or areaId) then peek next
    const currentId = areaId ?? open[0]?.id;
    if (!currentId) {
      return {
        ok: true,
        action: "advance",
        remaining: 0,
        next: null,
        note: "Fila já vazia.",
      };
    }
    done[currentId] = {
      at: new Date().toISOString(),
      status: status ?? "escrito",
    };
    await ctx.host.kv.put(KV_DONE, done);
    await ctx.host.kv.put(KV_CURSOR, { id: currentId, at: done[currentId].at });
    const remaining = pending(done);
    return {
      ok: true,
      action: "advance",
      marked: currentId,
      status: done[currentId].status,
      remaining: remaining.length,
      next: remaining[0] ?? null,
    };
  },
});
