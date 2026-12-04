// Static site build. No dependencies. Run: node build.mjs
// Reads src/, writes plain HTML into dist/.
import fs from "node:fs";
import path from "node:path";
import { site, sections, situations } from "./src/site.mjs";
import start from "./src/pages/start.mjs";

const pages = [...start];
const bySlug = new Map(pages.map((p) => [p.slug, p]));
const sectionOf = (slug) => sections.find((s) => s.pages.some(([x]) => x === slug));
const url = (slug) => (slug ? `/${slug}/` : "/");
const esc = (s) => s.replace(/&(?!\w+;|#)/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&frac12;/g, "½").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

const css = fs.readFileSync("src/assets/style.css", "utf8").replace(/\s*\n\s*/g, "").replace(/\/\*.*?\*\//g, "");
const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
const first = site.author.split(" ")[0];

function shell({ title, description, slug, main }) {
  const full = slug === "" ? `${site.name}: ${site.tagline}` : `${text(title)} | ${site.name}`;
  const canonical = site.url ? `<link rel="canonical" href="${site.url}${url(slug)}">` : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(text(description))}">
${canonical}
<meta property="og:title" content="${esc(text(title))}">
<meta property="og:description" content="${esc(text(description))}">
<meta name="theme-color" content="#fbfaf6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#12151a" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  <a class="brand" href="/">${site.name}</a>
  <a class="tl" href="/#topics">Topics</a>
  <button type="button" data-search aria-label="Search this site">${ICON}<span>Search</span></button>
</div></header>
<main id="main" class="wrap">
${main}
</main>
<footer class="foot"><div class="wrap">
  <p>Written by ${site.author} of ${site.agency}. I am a licensed insurance agent. If you buy life insurance or an annuity through me, the insurance company pays me a commission. Nothing else on this site earns me money.</p>
  <p>Rules and numbers were last checked in ${site.checked}. Tax rules have exceptions. Check your own numbers with a tax professional before you move money.</p>
  <nav><a href="/">Home</a><a href="/just-left-a-job/">I just left a job</a><a href="/#topics">All topics</a><a href="/contact/">Contact ${first}</a></nav>
</div></footer>
<aside class="ask" aria-label="Contact"><div class="in">
  <p><b>Question about your own account?</b><span>Ask ${first}. No cost.</span></p>
  <a href="/contact/">Message ${first}</a>
</div></aside>
<dialog id="search" aria-label="Search">
  <form class="sform" method="dialog"><input type="search" placeholder="Search: TSP, cash out, 60 days" aria-label="Search this site" autocomplete="off"><button>Close</button></form>
  <div class="results"></div>
</dialog>
<script src="/assets/app.js" defer></script>
</body>
</html>`;
}

function article(p) {
  const sec = sectionOf(p.slug);
  const sibs = sec.pages.filter(([s]) => bySlug.has(s));
  const pathNav = sibs.length > 1
    ? `<nav class="path" aria-label="${sec.title}">${sibs.map(([s]) => `<a href="${url(s)}"${s === p.slug ? ' aria-current="page"' : ""}>${bySlug.get(s).nav}</a>`).join("")}</nav>`
    : "";
  const [nh, nt, nd] = p.next;
  return shell({
    title: p.title, description: p.description, slug: p.slug,
    main: `<article>
<p class="crumbs"><a href="/">Home</a> / ${sec.title}</p>
<h1>${p.title}</h1>
<p class="lead">${p.lead}</p>
${pathNav}
${p.body}
<a class="next" href="${nh}"><small>Next step</small><b>${nt}</b><span>${nd}</span></a>
<div class="meta">
  <details><summary>Sources for this page</summary>
  <ul>${p.sources.map(([t, h]) => `<li><a href="${h}" rel="noopener">${t}</a></li>`).join("")}</ul></details>
  <p>Checked ${site.checked}. Written by ${site.author}, ${site.agency}.</p>
</div>
</article>`,
  });
}

function home() {
  const sit = situations.map(([t, d, slug]) => bySlug.has(slug)
    ? `<li><a href="${url(slug)}"><b>${t}</b><span>${d}</span></a></li>`
    : `<li><div><b>${t}</b><span>${d}</span><i>Coming next</i></div></li>`).join("");
  const toc = sections.map((s) => `<div><h3>${s.title}</h3><ul>${s.pages.map(([slug, t]) => bySlug.has(slug)
    ? `<li><a href="${url(slug)}">${t}</a></li>` : `<li class="soon">${t}</li>`).join("")}</ul></div>`).join("");
  return shell({
    title: site.name, description: "Plain answers for people who changed jobs and left a 401(k), TSP, 403(b), 457(b), IRA or pension behind. Find your situation and see your options.", slug: "",
    main: `<section class="hero">
<h1>What to do with a retirement account from a job you left</h1>
<p>Plain answers about old 401(k)s, TSPs, 403(b)s, 457(b)s, IRAs and pension lump sums. Pick your situation.</p>
<button type="button" class="searchbtn" data-search>${ICON}<span>Search. Try "TSP" or "cash out"</span></button>
</section>

<section aria-labelledby="sit-h">
<h2 id="sit-h" class="eyebrow" style="margin-top:2.5rem">Find your situation</h2>
<ul class="sit">${sit}</ul>
</section>

<section aria-labelledby="lost-h">
<h2 id="lost-h" class="eyebrow">Money left behind at old jobs</h2>
<p class="big">$2.13 trillion</p>
<p>That is the estimated total sitting in 401(k) accounts that people left behind when they changed jobs.</p>
<div class="duo">
  <div><b>31.9 million</b><span>forgotten accounts</span></div>
  <div><b>$66,691</b><span>average balance</span></div>
</div>
<p class="small">Industry estimate, July 2025. Capitalize and the Center for Retirement Research.</p>

<div class="bars" role="img" aria-label="Share of people who say they may have lost track of money from an old job. All adults surveyed: 34 percent. Gen Z: 50 percent.">
  <div><div class="bar-l"><span>People who say they may have lost track of money from an old job</span><b>34%</b></div><div class="bar"><i style="width:34%"></i></div></div>
  <div><div class="bar-l"><span>Gen Z</span><b>50%</b></div><div class="bar"><i style="width:50%"></i></div></div>
</div>
<p class="small">Empower survey, 2026.</p>
</section>

<section id="topics" aria-labelledby="top-h">
<h2 id="top-h" class="eyebrow">Everything on this site</h2>
<div class="toc">${toc}</div>
</section>

<a class="next" href="/just-left-a-job/"><small>Not sure where to begin?</small><b>Start with the four options</b><span>Every old account comes down to the same four choices. Five minutes to read.</span></a>`,
  });
}

function contact() {
  const { formUrl, smsNumber } = site.contact;
  const buttons = [
    smsNumber && `<a class="btn" href="sms:${smsNumber}">Text ${first}</a>`,
    formUrl && `<a class="btn${smsNumber ? " alt" : ""}" href="${formUrl}" rel="noopener">Send a message online</a>`,
  ].filter(Boolean).join("");
  return shell({
    title: `Message ${first}`, description: `Ask ${site.author} of ${site.agency} a question about your old retirement account.`, slug: "contact",
    main: `<article>
<p class="crumbs"><a href="/">Home</a> / Contact</p>
<h1>Message ${first}</h1>
<p class="lead">Tell me what kind of account you have and what you are trying to decide. I'll answer your question. There is no cost and nothing to sign up for.</p>
<div class="who">${buttons || `<div class="todo"><b>Preview only.</b> The contact link is not connected yet. Add the GoHighLevel link or the mobile number in <code>src/site.mjs</code> and this box becomes the buttons.</div>`}</div>
<h2>Who you are messaging</h2>
<p>I'm ${site.author}. I own ${site.agency}, a life insurance agency, and I am a licensed insurance agent.</p>
<p>If you buy a life insurance policy or an annuity through me, the insurance company pays me a commission. Leaving your money where it is, or rolling it into a new employer's plan, pays me nothing. Most of this site is about those choices, because most people with an old account need those answers first.</p>
<h2>What helps me answer faster</h2>
<ul>
  <li>The type of account: 401(k), TSP, 403(b), 457(b), IRA or pension.</li>
  <li>Roughly how much is in it.</li>
  <li>Your age, and whether you have a new plan at work.</li>
</ul>
<p>Don't send account numbers or your Social Security number.</p>
<a class="next" href="/just-left-a-job/"><small>Prefer to read first?</small><b>Start with the four options</b><span>Most questions are answered there.</span></a>
</article>`,
  });
}

// ---- write
const out = "dist";
fs.rmSync(out, { recursive: true, force: true });
const write = (rel, data) => { const f = path.join(out, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };

write("index.html", home());
write("contact/index.html", contact());
for (const p of pages) write(`${p.slug}/index.html`, article(p));
write("404.html", shell({ title: "Page not found", description: "Page not found.", slug: "404",
  main: `<article><h1>That page isn't here</h1><p class="lead">The link may be old. Search, or start from the home page.</p><a class="next" href="/"><small>Next step</small><b>Go to the home page</b><span>Find your situation in one tap.</span></a></article>` }));

fs.mkdirSync(path.join(out, "assets"), { recursive: true });
for (const f of ["app.js", "newsreader.woff2"]) fs.copyFileSync(`src/assets/${f}`, path.join(out, "assets", f));
write("assets/icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0b5d4b"/><path d="M9 16h12m-5-5 5 5-5 5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`);

write("search-index.json", JSON.stringify(pages.map((p) => ({
  u: url(p.slug), t: text(p.title), d: text(p.description),
  h: [...p.body.matchAll(/<h[23][^>]*>(.*?)<\/h[23]>/g)].map((m) => text(m[1])).join(" "),
  x: text(p.lead + " " + p.body),
}))));
write("_headers", "/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n");
if (site.url) write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", "contact", ...pages.map((p) => p.slug)].map((s) => `<url><loc>${site.url}${url(s)}</loc></url>`).join("")}</urlset>`);

// ---- checks
const all = fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html"));
let problems = 0;
for (const f of all) {
  const html = fs.readFileSync(path.join(out, f), "utf8");
  if (/[—–]|&mdash;|&ndash;/.test(html)) { console.warn(`dash found in ${f}`); problems++; }
  for (const m of html.matchAll(/href="(\/[^"#]*)/g)) {
    const t = m[1].endsWith("/") ? m[1] + "index.html" : m[1];
    if (!fs.existsSync(path.join(out, t))) { console.warn(`broken link in ${f}: ${m[1]}`); problems++; }
  }
}
const planned = sections.flatMap((s) => s.pages).length;
console.log(`Built ${all.length} HTML files. ${pages.length} of ${planned} lessons written. ${problems} problems.`);
if (!site.contact.formUrl && !site.contact.smsNumber) console.warn("Contact link not set in src/site.mjs.");
