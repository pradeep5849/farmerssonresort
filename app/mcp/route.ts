import { guideTools, inputSchema } from "@/lib/resort-guide";
import { siteUrl } from "@/lib/site";

const versions = ["2025-11-25", "2025-06-18", "2025-03-26"];
const capabilities = { tools: { listChanged: false } };
const serverInfo = { name: "farmers-son-resort", title: "Farmers Son Resort visitor guide", version: "1.0.0" };
const headers = { "Cache-Control": "no-store" };

export function GET() {
  return new Response(null, {status: 405, headers: { Allow: "POST" }});
}

// Stateless Streamable HTTP. Only small, public, fixed lookups are supported.
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== siteUrl) return new Response(null, {status: 403});
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return new Response(null, {status: 415});
  const protocol = request.headers.get("mcp-protocol-version");
  if (protocol && !versions.includes(protocol)) return new Response(null, {status: 400});
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, {status: 400});
  const buffer = new Uint8Array(32768);
  let size = 0;
  while (true) {
    const {done,value} = await reader.read();
    if (done) break;
    if (size + value.length > buffer.length) {
      await reader.cancel();
      return new Response(null, {status: 413});
    }
    buffer.set(value,size);
    size += value.length;
  }
  let id: number | string | null = null;
  const error = (code: number, message: string, status = 200) =>
    Response.json({jsonrpc: "2.0", id, error: {code, message}}, {headers, status});
  let body;
  try { body = JSON.parse(new TextDecoder().decode(buffer.subarray(0,size))); }
  catch { return error(-32700, "Parse error", 400); }
  if (body?.jsonrpc !== "2.0" || typeof body.method !== "string")
    return error(-32600, "Invalid request", 400);
  if (body.id === undefined) return new Response(null, {status: 202, headers});
  if (typeof body.id !== "string" && !Number.isSafeInteger(body.id))
    return error(-32600, "Invalid id", 400);
  id = body.id;
  const result = (result: object) => Response.json({jsonrpc: "2.0", id, result}, {headers});
  switch (body.method) {
    case "initialize": {
      const v = body.params?.protocolVersion;
      if (typeof v !== "string") return error(-32602, "Missing protocol version");
      return result({protocolVersion: versions.includes(v) ? v : versions[0], capabilities, serverInfo});
    }
    case "ping": return result({});
    case "tools/list": return result({tools: guideTools.map(({name, description}) => ({name, description, inputSchema,
      annotations: {readOnlyHint: true, destructiveHint: false, openWorldHint: false, idempotentHint: true}
    }))});
    case "tools/call": {
      const tool = guideTools.find(t => t.name === body.params?.name);
      const args = body.params?.arguments;
      if (!tool || (args !== undefined && (!args || typeof args !== "object" || Array.isArray(args) || Object.keys(args).length)))
        return error(-32602, "Choose a listed tool with no arguments");
      return result({content: [{type: "text", text: tool.text}]});
    }
    default: return error(-32601, "Method not found");
  }
}
