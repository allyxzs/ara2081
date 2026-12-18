import { createServer, type Server } from "node:http";
import { analyze, DEMO, plan, type HabitatInput } from "./habitat.ts";
import { PAGINA } from "./pagina.ts";

function sendJson(res: import("node:http").ServerResponse, status: number, value: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(value));
}

export function createAppServer(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/health") {
      sendJson(res, 200, { ok: true, agente: "ara2081", porta: 20810 });
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/demo") {
      sendJson(res, 200, { results: analyze(DEMO) });
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/plan") {
      let raw = "";
      req.on("data", (chunk) => { raw += chunk; });
      req.on("end", () => {
        try {
          const body = JSON.parse(raw) as HabitatInput & { habitats?: HabitatInput[] };
          if (Array.isArray(body.habitats)) {
            sendJson(res, 200, { results: analyze(body.habitats) });
          } else {
            sendJson(res, 200, plan(body));
          }
        } catch (err) {
          sendJson(res, 400, { error: err instanceof Error ? err.message : "invalid input" });
        }
      });
      return;
    }
    sendJson(res, 404, { error: "not found" });
  });
}

export function serve(): void {
  createAppServer().listen(20810, "127.0.0.1", () => {
    console.log("ARA 2081 at http://127.0.0.1:20810 (local only)");
  });
}
