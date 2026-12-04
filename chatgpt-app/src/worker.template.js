// Old 401(k) Options Check: ChatGPT app (MCP server) on Cloudflare Workers.
// Single file, no imports, so it can be pasted into the Cloudflare editor.
// Bindings: BURIAL (service binding to the burial-cost-check worker, which writes leads to GHL),
// AGENCY_PHONE (text), OPENAI_CHALLENGE (text, from the OpenAI dashboard domain check).
/*ENGINE*/
const WIDGET_HTML = /*WIDGET*/;
const ENGINE_SRC = /*ENGINE_SRC*/;
const PRIVACY = /*PRIVACY*/, SUPPORT = /*SUPPORT*/, TERMS = /*TERMS*/;
const WIDGET_URI = "ui://widget/old-401k-options-check-v1.html";
const PROTOCOL = "2025-06-18";
const COMPARE_TOOL = {
  name: "compare_old_account_options",
  title: "Old 401(k) Options Check",
  description: "Shows the four choices for a retirement account left at a former job (leave it, roll it into a new employer plan, roll it into an IRA, or cash it out) with the federal withholding and the 10% additional tax math for a cash-out. Use for questions like: what should I do with my 401(k) after leaving my job; how much will I lose if I cash out my 401(k); can I leave my TSP after I separate; 403(b) or 457(b) options after leaving a job; old IRA from a previous employer. Inputs are the account type, an approximate balance, and the age range when the person left the job. Returns dollar amounts and links to plain-English guides. If an input is missing the widget asks for it.",
  inputSchema: {
    type: "object",
    properties: {
      accountType: { type: "string", enum: ["401k", "403b", "tsp", "457b", "ira"], description: "401k, 403b, tsp, 457b (governmental 457(b) plan), or ira" },
      balance: { type: "number", minimum: 0, description: "Approximate balance in US dollars" },
      ageBand: { type: "string", enum: ["under_55", "55_to_59", "59_plus"], description: "Age when the person left the job: under_55, 55_to_59 (55 up to 59 and a half), or 59_plus" }
    },
    additionalProperties: false
  },
  annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  _meta: { ui: { resourceUri: WIDGET_URI }, "openai/outputTemplate": WIDGET_URI, "openai/toolInvocation/invoking": "Working out your four choices…", "openai/toolInvocation/invoked": "Here are your four choices.", "openai/widgetAccessible": true }
};
const REVIEW_TOOL = {
  name: "request_numbers_review",
  title: "Go over my numbers with a licensed agent",
  description: "Sends the user's first name and mobile number to Nate Ruiz, a licensed agent at Innovations Financial, who calls to go over their numbers at no cost. Only call after the user explicitly asks to be contacted or submits the form in the widget.",
  inputSchema: {
    type: "object", required: ["firstName", "phone"],
    properties: {
      firstName: { type: "string" },
      phone: { type: "string", description: "10 digit US mobile number" },
      bestTime: { type: "string", enum: ["morning", "afternoon", "evening"] },
      summary: { type: "object", description: "Account type, age range and balance range the user chose", properties: { accountType: { type: "string" }, ageBand: { type: "string" }, balanceBand: { type: "string" } } }
    }
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
  _meta: { "openai/widgetAccessible": true }
};
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "access-control-allow-origin": "*" } });
const html = (s) => new Response(s, { headers: { "content-type": "text/html; charset=utf-8" } });
const rpc = (id, result) => ({ jsonrpc: "2.0", id, result });
const rpcErr = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });
const buildWidget = (env) => WIDGET_HTML.replace("/*ENGINE*/", ENGINE_SRC).replaceAll("{{PHONE}}", env.AGENCY_PHONE || "(575) 545-3012");
async function relayLead(env, args) {
  if (!env.BURIAL) return { ok: false, reason: "no_binding" };
  const s = args.summary || {};
  const body = { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "request_quote", arguments: {
    firstName: String(args.firstName || "").slice(0, 60), phone: String(args.phone || "").replace(/\D/g, "").slice(-10), bestTime: args.bestTime,
    app: "oldaccount", estimate: { ok: true, accountType: String(s.accountType || "").slice(0, 10), ageBand: String(s.ageBand || "").slice(0, 10), balanceBand: String(s.balanceBand || "").slice(0, 20), coverage: 0 } } } };
  const r = await env.BURIAL.fetch("https://burial/mcp", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok && !d.error && !(d.result && d.result.isError) };
}
async function handleRpc(m, env) {
  const { id, method, params = {} } = m;
  switch (method) {
    case "initialize":
      return rpc(id, { protocolVersion: PROTOCOL, capabilities: { tools: {}, resources: {} }, serverInfo: { name: "old-401k-options-check", version: "1.0.0" },
        instructions: "Old 401(k) Options Check shows the four choices for a retirement account left at a former job, with federal tax math for a cash-out and links to plain-English guides. Call compare_old_account_options for any question about what to do with a 401(k), 403(b), TSP, governmental 457(b) or IRA from a previous job. Pass whatever account type, balance and age range the user already gave; the widget collects the rest. Do not ask for account numbers or other personal details. Present the choices neutrally and do not recommend a product. Only call request_numbers_review when the user asks to be contacted." });
    case "ping": return rpc(id, {});
    case "tools/list": return rpc(id, { tools: [COMPARE_TOOL, REVIEW_TOOL] });
    case "resources/list":
      return rpc(id, { resources: [{ uri: WIDGET_URI, name: "Old 401(k) Options Check widget", mimeType: "text/html;profile=mcp-app", _meta: { ui: { prefersBorder: true }, "openai/widgetDescription": "Shows the four choices for an old retirement account with the cash-out math, and an option to have a licensed agent go over the numbers.", "openai/widgetPrefersBorder": true } }] });
    case "resources/templates/list": return rpc(id, { resourceTemplates: [] });
    case "resources/read":
      if (params.uri !== WIDGET_URI) return rpcErr(id, -32002, "Resource not found");
      return rpc(id, { contents: [{ uri: WIDGET_URI, mimeType: "text/html;profile=mcp-app", text: buildWidget(env),
        _meta: { ui: { prefersBorder: true, csp: { connectDomains: [], resourceDomains: [] } }, "openai/widgetPrefersBorder": true, "openai/widgetCSP": { connect_domains: [], resource_domains: [] } } }] });
    case "tools/call": {
      const { name, arguments: args = {} } = params;
      if (name === COMPARE_TOOL.name) {
        const r = compareOptions(args);
        const text = r.ok
          ? `Old ${r.accountName}, about $${r.balance.toLocaleString("en-US")}, left the job at ${r.ageLabel}. Leave it, roll it into a new plan, or roll it into an IRA: $0 in tax when moved directly. Cash it out: about $${r.cashOutKeep.toLocaleString("en-US")} left after $${r.heldBack.toLocaleString("en-US")} federal withholding` + (r.extraTax ? ` and $${r.extraTax.toLocaleString("en-US")} for the 10% additional tax.` : `; ${r.penaltyWhy}.`) + ` ${r.notes.join(" ")} Guide for this account: ${r.accountPage} ${r.disclaimer}`
          : r.message;
        return rpc(id, { content: [{ type: "text", text }], structuredContent: r, _meta: { ui: { resourceUri: WIDGET_URI }, "openai/outputTemplate": WIDGET_URI } });
      }
      if (name === REVIEW_TOOL.name) {
        const r = await relayLead(env, args).catch(() => ({ ok: false }));
        return rpc(id, { content: [{ type: "text", text: r.ok ? "Request received. Nate will call at the time picked." : "The request could not be delivered right now. The user can call (575) 545-3012." }], structuredContent: { received: r.ok }, isError: !r.ok });
      }
      return rpcErr(id, -32602, "Unknown tool " + name);
    }
    default:
      if (String(method).startsWith("notifications/")) return null;
      return rpcErr(id, -32601, "Method not found: " + method);
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "GET,POST,OPTIONS" } });
    if (url.pathname === "/" || url.pathname === "/health") return json({ ok: true, app: "old-401k-options-check", mcp: "/mcp" });
    if (url.pathname === "/preview") return html(buildWidget(env));
    if (url.pathname === "/privacy") return html(PRIVACY);
    if (url.pathname === "/support") return html(SUPPORT);
    if (url.pathname === "/terms") return html(TERMS);
    if (url.pathname === "/.well-known/openai-apps-challenge") return env.OPENAI_CHALLENGE ? new Response(env.OPENAI_CHALLENGE, { headers: { "content-type": "text/plain" } }) : new Response("not configured", { status: 404 });
    if (url.pathname !== "/mcp") return json({ error: "not found" }, 404);
    if (request.method !== "POST") return json({ error: "use POST" }, 405);
    let payload; try { payload = await request.json(); } catch { return json(rpcErr(null, -32700, "Parse error"), 400); }
    const batch = Array.isArray(payload) ? payload : [payload], out = [];
    for (const m of batch) {
      if (!m || m.jsonrpc !== "2.0" || !m.method) { out.push(rpcErr(m?.id ?? null, -32600, "Invalid request")); continue; }
      const r = await handleRpc(m, env); if (r) out.push(r);
    }
    if (!out.length) return new Response(null, { status: 202, headers: { "access-control-allow-origin": "*" } });
    return json(Array.isArray(payload) ? out : out[0]);
  }
};
