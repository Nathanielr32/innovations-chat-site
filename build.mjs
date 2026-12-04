// Static site build. No dependencies. Run: node build.mjs
// Reads src/, writes plain HTML into dist/.
import { fiaWidget } from "./src/pages/what-if.mjs";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { build as bundle } from "esbuild";
import { site, sections, situations } from "./src/site.mjs";
const pages = [];
for (const f of fs.readdirSync("src/pages").filter((f) => f.endsWith(".mjs")).sort())
  pages.push(...(await import(`./src/pages/${f}`)).default);
// Drafts are left out of the live site. Preview them locally with DRAFTS=1 node build.mjs
if (process.env.DRAFTS && fs.existsSync("src/drafts"))
  for (const f of fs.readdirSync("src/drafts").filter((f) => f.endsWith(".mjs")).sort())
    for (const d of (await import(`./src/drafts/${f}`)).default) {
      pages.push(d);
      sections.find((s) => s.id === d.section).pages.push([d.slug, d.nav]);
    }
const bySlug = new Map(pages.map((p) => [p.slug, p]));
const sectionOf = (slug) => sections.find((s) => s.pages.some(([x]) => x === slug));
const url = (slug) => (slug ? `/${slug}/` : "/");
const esc = (s) => s.replace(/&(?!\w+;|#)/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&frac12;/g, "½").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

const css = fs.readFileSync("src/assets/style.css", "utf8").replace(/\s*\n\s*/g, "").replace(/\/\*.*?\*\//g, "");
const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
const first = site.author.split(" ")[0];
// Assets are cached for a year, so each address carries a short fingerprint of its contents.
const ver = (f) => crypto.createHash("sha1").update(fs.readFileSync(`src/assets/${f}`)).digest("hex").slice(0, 8);
const V = { app: ver("app.js"), hero: ver("hero3d.js") };
const BUILT = new Date().toISOString().slice(0, 10);

function shell({ title, description, slug, main, ask = "your own account" }) {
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
<meta property="og:type" content="${slug === "" ? "website" : "article"}">
<meta property="og:site_name" content="${esc(site.name)}">${site.url ? `
<meta property="og:url" content="${site.url}${url(slug)}">
<meta property="og:image" content="${site.url}/assets/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">` : ""}
${site.indexable ? "" : '<meta name="robots" content="noindex">'}${site.url ? `
<script type="application/ld+json">${JSON.stringify(slug === "" ? {
  "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url + "/", description: text(description),
  publisher: { "@type": "Organization", name: site.agency, url: "https://innovations-financial.com" },
} : {
  "@context": "https://schema.org", "@type": "Article", headline: text(title), description: text(description),
  url: site.url + url(slug), dateModified: BUILT, inLanguage: "en-US",
  author: { "@type": "Person", name: site.author, jobTitle: "Licensed insurance agent", worksFor: { "@type": "Organization", name: site.agency } },
  publisher: { "@type": "Organization", name: site.agency, url: "https://innovations-financial.com" },
  isPartOf: { "@type": "WebSite", name: site.name, url: site.url + "/" },
}).replace(/</g, "\\u003c")}</script>` : ""}
<meta name="theme-color" content="#fbfaf6">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/bebas.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  <a class="brand" href="/"><i></i><b>${site.name}</b><span>by ${site.agency}</span></a>
  <a class="tl" href="/#topics">Topics</a>
  <button type="button" data-search aria-label="Search this site">${ICON}<span>Search</span></button>
</div><div class="prog" aria-hidden="true"><i></i></div></header>
<main id="main" class="${slug === "" ? "home" : "wrap"}">
${main}
</main>
<footer class="foot"><div class="wrap">
  <p>Written by ${site.author} of ${site.agency}. I am a licensed insurance agent. If you buy life insurance or an annuity through me, the insurance company pays me a commission. Nothing else on this site earns me money.</p>
  <p>This site is general education. It is not tax, legal or investment advice, and it does not recommend any product for you. Rules and numbers were last checked in ${site.checked}. Tax rules have exceptions. Check your own numbers with a tax professional before you move money.</p>
  <p>Annuity and life insurance guarantees depend on the insurer's ability to pay. These products are not bank deposits and are not FDIC insured.</p>
  <p>${site.name} is not connected to or endorsed by any employer, retirement plan, the Thrift Savings Plan, the IRS or any government agency.</p>
  <p>This site counts page views without cookies. It does not record who you are.</p>
  <nav><a href="/">Home</a><a href="/just-left-a-job/">I just left a job</a><a href="/#topics">All topics</a><a href="/contact/">Contact ${first}</a></nav>
</div></footer>
<aside class="ask" aria-label="Contact"><div class="in">
  <p>Question about ${ask}?<span>Ask ${first}. It costs nothing.</span></p>
  <a href="/contact/">Message ${first}</a>
</div></aside>
<dialog id="search" aria-label="Search">
  <form class="sform" method="dialog"><input type="search" placeholder="Search: TSP, cash out, 60 days" aria-label="Search this site" autocomplete="off"><button>Close</button></form>
  <div class="results"></div>
</dialog>
<script src="/assets/app.js?v=${V.app}" defer></script>${slug === "" ? `\n<script type="module" src="/assets/hero3d.js?v=${V.hero}"></script>` : ""}
</body>
</html>`;
}

function article(p) {
  const sec = sectionOf(p.slug);
  const sibs = sec.pages.filter(([s]) => bySlug.has(s));
  const pathNav = sibs.length > 1
    ? `<nav class="path" aria-label="${sec.title}"><p>${sec.title}</p>${sibs.map(([s]) => `<a href="${url(s)}"${s === p.slug ? ' aria-current="page"' : ""}>${bySlug.get(s).nav}</a>`).join("")}</nav>`
    : "";
  const [nh, nt, nd] = p.next;
  const pos = sec.pages.findIndex(([s]) => s === p.slug) + 1;
  const mins = Math.max(1, Math.round(text(p.lead + " " + p.body).split(" ").length / 200));
  const ask = { start: "your old 401(k)", accounts: "this kind of account", rollovers: "moving your money", iul: "an IUL", annuities: "an annuity" }[sec.id] || "your own account";
  return shell({
    title: p.title, description: p.description, slug: p.slug, ask,
    main: `<article class="lay" data-lesson>
${pathNav || "<span></span>"}
<div class="col">
<p class="crumbs"><a href="/">Home</a> / ${sec.title}<span>Page ${pos} of ${sec.pages.length}. ${mins} minute read.</span></p>
<h1>${p.title}</h1>
<p class="lead">${p.lead}</p>
${p.dated === false ? "" : `<p class="small">Rules and dollar amounts on this page are the ones in effect for 2026, unless another date is shown.</p>`}
${p.body}
<a class="next" href="${nh}"><small>Next</small><b>${nt}</b><span>${nd}</span></a>
<div class="meta">
  <details><summary>Sources for this page</summary>
  <ul>${p.sources.map(([t, h]) => h ? `<li><a href="${h}" rel="noopener">${t}</a></li>` : `<li>${t}</li>`).join("")}</ul></details>
  <p>Checked ${site.checked}. Written by ${site.author}, ${site.agency}.</p>
</div>
</div>
</article>`,
  });
}

function dots(n) {
  let c = "";
  for (let i = 0; i < 100; i++) c += `<circle class="${i < n ? "on" : "off"}" cx="${(i % 10) * 10 + 5}" cy="${Math.floor(i / 10) * 10 + 5}" r="3.6"/>`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${n} of 100 dots filled.">${c}</svg>`;
}

function home() {
  const sit = situations.filter(([, , slug]) => bySlug.has(slug)).map(([t, d, slug]) =>
    `<li><a href="${url(slug)}"><b>${t}</b><span>${d}</span></a></li>`).join("");
  const toc = sections.map((s) => { const ps = s.pages.filter(([slug]) => bySlug.has(slug)); return `<div data-sec><h3>${s.title}<small data-total="${ps.length}">${ps.length} ${ps.length === 1 ? "page" : "pages"}</small></h3><ul>${ps.map(([slug, t]) =>
    `<li><a href="${url(slug)}">${t}</a></li>`).join("")}</ul></div>`; }).join("");
  return shell({
    title: site.name, description: "Plain answers for people who changed jobs and left a 401(k), TSP, 403(b), 457(b), IRA or pension behind. Find your situation and see your options.", slug: "",
    main: `<section class="hero"><div class="wrap">
<p class="kick">A plain guide to retirement money from an old job</p>
<a class="resume" data-resume hidden><small>Pick up where you left off</small><b></b></a>
<div class="hh"><h1 class="say">I left a job and I <em>still have</em></h1>
<div><p class="sub">Pick what you have. Each one opens a short page on what you can do with it and what it costs.</p>
<button type="button" class="searchbtn" data-search>${ICON}<span>Or search. Try "cash out" or "60 days"</span></button>
<a class="btn try" href="#try">Try the numbers on your own money</a></div></div>
<ul class="pick">${sit}</ul>
</div></section>

<section class="sec first" id="try"><div class="wrap">
<h2>Try the numbers before you move anything</h2>
<p>One place old retirement money goes is an indexed annuity. Type an amount and see a worst case, a best case, and the last 10 years repeated. This is a made-up example, not any company's product.</p>
${fiaWidget}
<p class="small"><a href="/annuities/what-if/">See the year by year table and what this leaves out</a>. An annuity is one of several choices. <a href="/just-left-a-job/">Compare all four first</a>.</p>
</div></section>

<div class="mq" aria-hidden="true"><div>${"<span>$2.13 trillion left behind, 2025 estimate</span><i></i><span>31.9 million accounts</span><i></i><span>$66,691 in the average one</span><i></i>".repeat(3)}</div></div>

<section class="sec"><div class="wrap">
<h2>See what cashing out costs</h2>
<div class="calc" data-calc>
  <div class="calc-in">
    <label for="cb">Your balance</label>
    <div class="money"><span>$</span><input id="cb" type="text" inputmode="numeric" autocomplete="off" value="66,691" aria-describedby="cn"></div>
    <fieldset><legend>Your age</legend>
      <label><input type="radio" name="ca" value="u" checked><span>Under 59&frac12;</span></label>
      <label><input type="radio" name="ca" value="o"><span>59&frac12; or older</span></label>
    </fieldset>
    <p class="small" id="cn">Starts at $66,691. That is one company's 2025 estimate of the average 401(k) left at an old job. Most are smaller. Type your own number.</p>
  </div>
  <div class="calc-out" aria-live="polite">
    <div class="row">
      <p class="rl"><span>If you cash it out, about</span><b data-o="keep">$46,684</b></p>
      <div class="stack"><div class="seg s-keep" data-s="keep" style="flex:70"></div><div class="seg s-pen" data-s="pen" style="flex:10"></div><div class="seg s-tax" data-s="tax" style="flex:20"></div></div>
      <ul class="legend">
        <li><i class="k s-keep"></i><b data-o="keep2">$46,684</b> left after the 20% held back<span data-r="pen2"> and the 10% extra tax</span>. Your final federal bill can be higher or lower. State tax is not counted.</li>
        <li data-r="pen"><i class="k s-pen"></i><b data-o="pen">$6,669</b> extra tax of 10%, owed when you file</li>
        <li><i class="k s-tax"></i><b data-o="tax">$13,338</b> held back by the plan for federal income tax</li>
      </ul>
    </div>
    <div class="row">
      <p class="rl"><span>If you leave it or roll it over</span><b data-o="all">$66,691</b></p>
      <div class="stack thin"><div class="seg s-keep" style="flex:1"></div></div>
      <ul class="legend"><li><i class="k s-keep"></i><b>$0</b> in tax when pre-tax money stays put or goes to a traditional IRA or a new plan. All of it stays in a retirement account.</li></ul>
    </div>
  </div>
</div>
<p class="small">Federal rules in effect for 2026. The 20% is a down payment, not the final bill. Your income tax depends on your bracket. Some people under 59&frac12; owe no extra tax. <a href="/just-left-a-job/cash-out/">See the exceptions</a>.</p>

<h2>A lot of money gets left behind</h2>
<div class="nums">
  <div><b><i data-n="2.13" data-p="$" data-d="2">$2.13</i> <small>trillion</small></b><span>sits in 401(k) accounts left at old jobs</span></div>
  <div><b><i data-n="31.9" data-d="1">31.9</i> <small>million</small></b><span>accounts left behind at old jobs</span></div>
  <div><b><i data-n="66691" data-p="$">$66,691</i></b><span>is the average balance in one of them</span></div>
</div>
<p class="small">Estimate by Capitalize, a rollover company, as of July 2025, with input from the Center for Retirement Research at Boston College. It counts every 401(k) left at a former employer, not only lost ones.</p>
<div class="dots">
  <figure>${dots(34)}<figcaption><b>34%</b><span>of U.S. adults say they may have lost track of retirement savings from an old job</span></figcaption></figure>
  <figure>${dots(50)}<figcaption><b>50%</b><span>of Gen Z say the same</span></figcaption></figure>
</div>
<p class="small">Empower online survey of U.S. adults, July and August 2026.</p>
</div></section>

<section class="sec alt"><div class="wrap">
<h2 id="topics">Everything on this site</h2>
<div class="toc">${toc}</div>
<a class="next" href="/just-left-a-job/"><small>Not sure where to begin?</small><b>Start with the four options</b><span>Every old account comes down to the same four choices. Five minutes to read.</span></a>
</div></section>`,
  });
}

function contact() {
  const { bookingUrl, formUrl, smsNumber } = site.contact;
  const list = [
    smsNumber && [`sms:${smsNumber}`, `Text ${first}`],
    bookingUrl && [bookingUrl, `Book a call with ${first}`],

  ].filter(Boolean);
  const buttons = list.map(([h, t], i) => `<a class="btn${i ? " alt" : ""}" href="${h}" rel="noopener">${t}</a>`).join("");
  return shell({
    title: `Message ${first}`, description: `Ask ${site.author} of ${site.agency} a question about your old retirement account.`, slug: "contact",
    main: `<article class="lay"><span></span><div class="col">
<p class="crumbs"><a href="/">Home</a> / Contact</p>
<h1>Message ${first}</h1>
<p class="lead">Tell me what kind of account you have and what you are trying to decide. I'll answer your question. There is no cost and nothing to sign up for.</p>
<div class="who">${buttons}</div>${formUrl ? `<h2 id="ask">Or tell me what you are looking for</h2><p>Pick one and answer a few quick questions. That way I know how to help before we talk.</p><style>aside.ask{display:none}</style><div class="askf" data-form="${formUrl}"><label for="ask-t">What can I help you with?</label><select id="ask-t"><option value="">Choose one</option></select><div id="ask-q" class="ask-q"></div><button class="btn" id="ask-go" type="button" hidden>Next: where can I reach you?</button><div id="ask-f"></div></div><script>(function(){var T=[["An old 401(k) or retirement account from a past job","old",[["What kind of account is it?",["401(k)","403(b)","TSP","457(b)","Pension","IRA","Not sure"]],["About how much is in it?",["Under $25,000","$25,000 to $100,000","$100,000 to $250,000","$250,000 to $500,000","Over $500,000","Not sure"]],["What are you leaning toward?",["Leaving it where it is","Rolling it into my new job's plan","Rolling it into an IRA","Cashing it out","An annuity","Not sure yet"]]]],["A fixed indexed annuity","fia",[["What matters most to you?",["Protecting what I have from losses","Growth without stock market risk","Income I cannot outlive","Not sure yet"]],["Where is the money now?",["A 401(k) or other work plan","An IRA","Savings or CDs","An annuity I already own","Somewhere else"]],["About how much are you thinking of moving?",["Under $25,000","$25,000 to $100,000","$100,000 to $250,000","$250,000 to $500,000","Over $500,000","Not sure"]],["When would you need income from it?",["Right away","In 1 to 5 years","In 5 to 10 years","More than 10 years from now","I do not need income from it"]]]],["Indexed universal life (IUL)","iul",[["What is your main goal?",["Tax-free income in retirement","A death benefit for my family","Both","Saving for my kids","Not sure yet"]],["What is your age range?",["Under 30","30 to 39","40 to 49","50 to 59","60 to 69","70 or older"]],["What monthly amount feels comfortable?",["Under $200","$200 to $500","$500 to $1,000","Over $1,000","Not sure"]],["Do you have life insurance now?",["Yes, through work","Yes, my own policy","No"]]]],["Burial or final expense insurance","burial",[["Who is the coverage for?",["Me","My spouse","A parent","Someone else"]],["What is their age range?",["Under 50","50 to 59","60 to 69","70 to 79","80 or older"]],["How much coverage are you thinking?",["$5,000 to $10,000","$10,000 to $15,000","$15,000 to $25,000","Over $25,000","Not sure"]]]],["Term or whole life insurance","life",[["What do you want it to cover?",["My family's income if I am gone","A mortgage","Final expenses","A business","Not sure yet"]],["What is your age range?",["Under 30","30 to 39","40 to 49","50 to 59","60 to 69","70 or older"]],["How much coverage are you thinking?",["Under $250,000","$250,000 to $500,000","$500,000 to $1 million","Over $1 million","Not sure"]]]],["A policy or annuity I already own","review",[["What do you have?",["An annuity","An IUL","Whole life","Term life","Not sure"]],["What do you want to know?",["What it is costing me","Whether it is still right for me","What I can take out and when","Something else"]]]],["Something else","other",[["What would help most?",["I have a quick question","I want a second opinion","I am not sure where to start"]]]]];var d=document,$=function(i){return d.getElementById(i)},s=$("ask-t"),q=$("ask-q"),g=$("ask-go"),f=$("ask-f"),u=d.querySelector(".askf").getAttribute("data-form"),id=u.split("/").pop();function opt(e,t,v){var o=d.createElement("option");o.textContent=t;if(v!==undefined)o.value=v;e.appendChild(o)}T.forEach(function(t,i){opt(s,t[0],i);if(location.hash.slice(1)===t[1])s.value=i});function draw(){q.innerHTML="";f.innerHTML="";var t=T[s.value];g.hidden=!t;g.textContent="Next: where can I reach you?";if(!t)return;t[2].forEach(function(x,i){var l=d.createElement("label"),e=d.createElement("select");l.textContent=x[0];l.htmlFor=e.id="ask-"+i;opt(e,"Choose one","");x[1].forEach(function(a){opt(e,a)});q.appendChild(l);q.appendChild(e)})}s.onchange=draw;draw();g.onclick=function(){var t=T[s.value],a=[];t[2].forEach(function(x,i){var v=$("ask-"+i).value;if(v)a.push(x[0]+" "+v)});f.innerHTML="";var h=d.createElement("h3"),r=d.createElement("iframe"),c=d.createElement("script"),k={src:u+"?website_looking_for="+encodeURIComponent(t[0])+"&website_answers="+encodeURIComponent(a.join(" | ")),id:"inline-"+id,"data-layout":"{'id':'INLINE'}","data-trigger-type":"alwaysShow","data-trigger-value":"","data-activation-type":"alwaysActivated","data-activation-value":"","data-deactivation-type":"neverDeactivate","data-deactivation-value":"","data-form-name":"Website contact form","data-height":"860","data-layout-iframe-id":"inline-"+id,"data-form-id":id,title:"Where can I reach you?"};h.textContent="Last step: where can I reach you?";r.className="ghl";for(var n in k)r.setAttribute(n,k[n]);c.src="https://link.msgsndr.com/js/form_embed.js";f.appendChild(h);f.appendChild(r);f.appendChild(c);g.textContent="Update my answers";h.scrollIntoView({behavior:"smooth",block:"start"})}})();</script>` : ""}
<h2>Who you are messaging</h2>
<div class="me"><img src="/assets/nate-sm.jpg?v=1" alt="${site.author}" width="240" height="240" loading="lazy"><p>I'm ${site.author}. I own ${site.agency}, a life insurance agency, and I am a licensed insurance agent.</p></div>
<p>If you buy a life insurance policy or an annuity through me, the insurance company pays me a commission. Leaving your money where it is, or rolling it into a new employer's plan, pays me nothing. Most of this site is about those choices, because most people with an old account need those answers first.</p>
<h2>What helps me answer faster</h2>
<ul>
  <li>The type of account: 401(k), TSP, 403(b), 457(b), IRA or pension.</li>
  <li>Roughly how much is in it.</li>
  <li>Your age, and whether you have a new plan at work.</li>
</ul>
<p>Don't send account numbers or your Social Security number.</p>
<a class="next" href="/just-left-a-job/"><small>Prefer to read first?</small><b>Start with the four options</b><span>Most questions are answered there.</span></a>
</div></article>`,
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
  main: `<article class="lay"><span></span><div class="col"><h1>That page isn't here</h1><p class="lead">The link may be old. Search, or start from the home page.</p><a class="next" href="/"><small>Next</small><b>Go to the home page</b><span>Find your situation in one tap.</span></a></div></article>` }));

fs.mkdirSync(path.join(out, "assets"), { recursive: true });
await bundle({ entryPoints: ["src/assets/hero3d.js"], bundle: true, minify: true, format: "esm", target: "es2020", outfile: path.join(out, "assets/hero3d.js"), logLevel: "warning" });
for (const f of ["app.js", "archivo.woff2", "bebas.woff2", "share.png", "nate-sm.jpg"]) fs.copyFileSync(`src/assets/${f}`, path.join(out, "assets", f));
write("assets/icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#e2bd6b"/><rect x="7" y="18" width="18" height="7" fill="#0a1410"/></svg>`);

write("search-index.json", JSON.stringify(pages.map((p) => ({
  u: url(p.slug), t: text(p.title), d: text(p.description),
  h: [...p.body.matchAll(/<h[23][^>]*>(.*?)<\/h[23]>/g)].map((m) => text(m[1])).join(" "),
  x: text(p.lead + " " + p.body),
}))));
// Inline scripts are allowed only because Netlify's free plan badge needs them. The site itself has none.
write("_headers", `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://link.msgsndr.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; frame-src https://api.leadconnectorhq.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
/assets/*
  Cache-Control: public, max-age=31536000, immutable
`);
if (site.indexNowKey) write(`${site.indexNowKey}.txt`, site.indexNowKey);
if (site.url) write("robots.txt", site.indexable ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n");
if (site.url) write("llms.txt", `# ${site.name}\n\n> ${site.tagline}. Plain answers for people who left a job and still have a 401(k), TSP, 403(b), 457(b), IRA or pension offer behind. Written by ${site.author} of ${site.agency}, a licensed insurance agent. General education, not tax, legal or investment advice.\n\n` +
  sections.map((sec) => { const live = sec.pages.filter(([sl]) => bySlug.has(sl)); return live.length ? `## ${sec.title}\n` + live.map(([sl]) => `- [${text(bySlug.get(sl).title)}](${site.url}${url(sl)}): ${text(bySlug.get(sl).description)}`).join("\n") + "\n" : ""; }).filter(Boolean).join("\n") +
  `\n## Help\n- [Ask ${first} a question about your own account](${site.url}/contact/)\n`);
if (site.url) write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", "contact", ...pages.map((p) => p.slug)].map((s) => `<url><loc>${site.url}${url(s)}</loc></url>`).join("")}</urlset>`);

// ---- checks
const all = fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html"));
let problems = 0;
for (const f of all) {
  const html = fs.readFileSync(path.join(out, f), "utf8");
  if (/[—–]|&mdash;|&ndash;/.test(html)) { console.warn(`dash found in ${f}`); problems++; }
  for (const m of html.matchAll(/href="(\/[^"#]*)/g)) {
    const clean = m[1].split("?")[0], t = clean.endsWith("/") ? clean + "index.html" : clean;
    if (!fs.existsSync(path.join(out, t))) { console.warn(`broken link in ${f}: ${m[1]}`); problems++; }
  }
}
const planned = sections.flatMap((s) => s.pages).length;
console.log(`Built ${all.length} HTML files. ${pages.length} of ${planned} lessons written. ${problems} problems.`);

