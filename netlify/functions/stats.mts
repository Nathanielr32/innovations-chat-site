// Private stats page. Opens only with the key saved in the STATS_KEY environment variable.
import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";
import { sections } from "../../src/site.mjs";

const PAGES = new Set(["/", "/contact/", ...sections.flatMap((s) => s.pages.map(([slug]) => `/${slug}/`))]);
const same = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

export default async (req: Request) => {
  const key = Netlify.env.get("STATS_KEY");
  const url = new URL(req.url);
  if (!key || !same(url.searchParams.get("key") || "", key)) return new Response("Not found", { status: 404 });
  const days = Math.min(Math.max(parseInt(url.searchParams.get("days") || "30", 10) || 30, 1), 90);
  const store = getStore("hits");
  const names: string[] = [];
  for (let i = 0; i < days; i++)
    names.push(new Date(Date.now() - i * 864e5).toLocaleDateString("en-CA", { timeZone: "America/Chicago" }));
  const lists = await Promise.all(names.map((d) => store.list({ prefix: `${d}/` })));
  const byDay: Record<string, Record<string, number>> = {};
  const byPage: Record<string, Record<string, number>> = {};
  const total: Record<string, number> = {};
  lists.forEach((l, i) => {
    const d = names[i]; byDay[d] = {};
    for (const b of l.blobs) {
      const parts = b.key.split("/");
      if (parts.length !== 4) continue; // skip malformed early test keys
      const t = parts[1], page = parts[2].replace(/~/g, "/");
      if (!PAGES.has(page)) continue; // skip counts for addresses that are not pages
      byDay[d][t] = (byDay[d][t] || 0) + 1;
      total[t] = (total[t] || 0) + 1;
      (byPage[page] ||= {})[t] = (byPage[page][t] || 0) + 1;
    }
  });
  const n = (o: Record<string, number> | undefined, k: string) => (o && o[k]) || 0;
  const pages = Object.entries(byPage).sort((a, b) => n(b[1], "view") - n(a[1], "view"));
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Site stats</title>
<style>body{margin:0;padding:1.5rem;background:#06110d;color:#f3efe4;font:16px/1.5 system-ui,sans-serif}h1,h2{font-weight:700}h2{margin-top:2.5rem}
.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.6rem}.k div{background:#0b1a15;border:1px solid #1f3a30;border-radius:10px;padding:1rem}
.k b{display:block;font-size:2.2rem;color:#e2bd6b;line-height:1}.k span{color:#9db0a6;font-size:.9rem}
table{border-collapse:collapse;width:100%;max-width:60rem}th,td{text-align:right;padding:.5rem .6rem;border-bottom:1px solid #1f3a30}th:first-child,td:first-child{text-align:left}th{color:#e2bd6b;font-size:.8rem;text-transform:uppercase}p{color:#9db0a6;max-width:44rem}</style>
<h1>Still Yours: last ${days} days</h1>
<div class="k">
<div><b>${n(total, "view")}</b><span>page views</span></div>
<div><b>${n(total, "read")}</b><span>pages read most of the way</span></div>
<div><b>${n(total, "calc")}</b><span>calculator uses</span></div>
<div><b>${n(total, "search")}</b><span>searches opened</span></div>
<div><b>${n(total, "contact")}</b><span>contact taps</span></div>
</div>
<p>Counts are anonymous. People who block scripts or have a "do not track" setting are not counted.</p>
<h2>By page</h2>
<table><tr><th>Page</th><th>Views</th><th>Read</th><th>Read rate</th><th>Contact taps</th></tr>
${pages.map(([p, c]) => `<tr><td>${esc(p)}</td><td>${n(c, "view")}</td><td>${n(c, "read")}</td><td>${n(c, "view") ? Math.round((100 * n(c, "read")) / n(c, "view")) + "%" : ""}</td><td>${n(c, "contact")}</td></tr>`).join("") || '<tr><td colspan="5">Nothing counted yet.</td></tr>'}
</table>
<h2>By day</h2>
<table><tr><th>Day</th><th>Views</th><th>Read</th><th>Calculator</th><th>Contact taps</th></tr>
${names.map((d) => `<tr><td>${d}</td><td>${n(byDay[d], "view")}</td><td>${n(byDay[d], "read")}</td><td>${n(byDay[d], "calc")}</td><td>${n(byDay[d], "contact")}</td></tr>`).join("")}
</table></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
};

export const config: Config = { path: "/api/stats", method: "GET" };
