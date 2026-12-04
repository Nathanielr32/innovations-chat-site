// Counts one anonymous event. No cookies, no IP address, nothing about the person is stored.
// Each event is its own key, so nothing is ever read and rewritten.
import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

const TYPES = new Set(["view", "read", "contact", "calc", "search"]);

export default async (req: Request) => {
  let body: { t?: string; p?: string };
  try { body = await req.json(); } catch { return new Response(null, { status: 400 }); }
  const t = String(body.t || ""), p = String(body.p || "");
  if (!TYPES.has(t) || !/^\/[a-z0-9\-\/]{0,80}$/.test(p)) return new Response(null, { status: 400 });
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  const id = crypto.randomUUID().slice(0, 12);
  await getStore("hits").set(`${day}/${t}/${p.replace(/\//g, "~")}/${id}`, "1");
  return new Response(null, { status: 204 });
};

export const config: Config = {
  path: "/api/hit",
  method: "POST",
  rateLimit: { action: "rate_limit", aggregateBy: "ip", windowSize: 60, windowLimit: 60 },
};
