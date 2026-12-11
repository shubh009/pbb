import "./lib/error-capture";

import fs from "node:fs/promises";
import path from "node:path";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

const WIREFRAME_DIR = path.resolve(process.cwd(), "wireframe");
const ALLOWED_WIREFRAMES = new Set([
  "pbb-wireframe-v2.html",
  "pbb-360-walkthrough-wireframe.html",
]);

async function tryServeWireframe(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const pathname = url.pathname;
  if (!pathname.startsWith("/wireframe/")) return null;

  const rawName = decodeURIComponent(pathname.slice("/wireframe/".length)).replace(/\/+$/, "");
  if (!rawName || rawName.includes("/") || rawName.includes("\\")) return null;

  const fileName = rawName.endsWith(".html") ? rawName : `${rawName}.html`;
  if (!ALLOWED_WIREFRAMES.has(fileName)) return null;

  const filePath = path.resolve(WIREFRAME_DIR, fileName);
  if (!filePath.startsWith(WIREFRAME_DIR + path.sep)) return null;

  try {
    const html = await fs.readFile(filePath, "utf-8");
    return new Response(html, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  } catch {
    return null;
  }
}

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const wireframeResponse = await tryServeWireframe(request);
      if (wireframeResponse) return wireframeResponse;

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
