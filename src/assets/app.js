// Search. The index loads only when someone opens search.
(function () {
  var dlg = document.getElementById("search");
  if (!dlg) return;
  var input = dlg.querySelector("input"), out = dlg.querySelector(".results"), idx = null;
  function norm(s) { return s.toLowerCase().replace(/[()’'.,:;?$%]/g, "").replace(/½/g, " 12").replace(/\s+/g, " ").trim(); }
  var alias = { "401k": "401k", "403b": "403b", "457b": "457b", "457": "457b", "thrift": "tsp", "rollover": "roll", "rollovers": "roll", "rolling": "roll", "withdraw": "cash", "withdrawal": "cash", "penalty": "10", "taxes": "tax", "lost": "lost", "forgotten": "lost", "annuities": "annuity", "teacher": "403b", "federal": "tsp", "military": "tsp" };
  function load() {
    if (idx) return Promise.resolve(idx);
    return fetch("/search-index.json").then(function (r) { return r.json(); }).then(function (d) {
      idx = d.map(function (p) { return { p: p, t: norm(p.t), d: norm(p.d), h: norm(p.h), x: norm(p.x) }; });
      return idx;
    });
  }
  function run() {
    var q = norm(input.value);
    if (!q) { out.innerHTML = '<p class="hint">Try "TSP", "cash out", "60 days" or "Rule of 55".</p>'; return; }
    var words = q.split(" ").map(function (w) { return alias[w] || w; });
    var hits = [];
    idx.forEach(function (e) {
      var score = 0, all = true;
      words.forEach(function (w) {
        var s = 0;
        if (e.t.indexOf(w) > -1) s += 10;
        if (e.h.indexOf(w) > -1) s += 4;
        if (e.d.indexOf(w) > -1) s += 3;
        if (e.x.indexOf(w) > -1) s += 1;
        if (!s) all = false;
        score += s;
      });
      if (all) hits.push([score, e.p]);
    });
    hits.sort(function (a, b) { return b[0] - a[0]; });
    out.innerHTML = hits.length
      ? hits.slice(0, 12).map(function (h) { return '<a href="' + h[1].u + '"><b>' + h[1].t + "</b><span>" + h[1].d + "</span></a>"; }).join("")
      : '<p class="hint">Nothing found for that. Try fewer words, or the account name.</p>';
  }
  function open(e) {
    if (e) e.preventDefault();
    if (!dlg.showModal) { location.href = "/#topics"; return; }
    if (!dlg.open) dlg.showModal();
    input.focus();
    load().then(run).catch(function () { out.innerHTML = '<p class="hint">Search could not load. Check your connection, or use the list of topics on the home page.</p>'; });
  }
  document.querySelectorAll("[data-search]").forEach(function (b) { b.addEventListener("click", open); });
  input.addEventListener("input", function () { if (idx) run(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !/input|textarea|select/i.test(document.activeElement.tagName)) open(e);
  });
})();

// Cash-out calculator and scroll motion.
(function () {
  var d = document, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  d.documentElement.classList.add("js");
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  var c = d.querySelector("[data-calc]");
  if (c) {
    var inp = c.querySelector("#cb");
    var set = function (k, v) { c.querySelectorAll('[data-o="' + k + '"]').forEach(function (e) { e.textContent = v; }); };
    var calc = function () {
      var b = Math.min(parseInt(inp.value.replace(/[^0-9]/g, ""), 10) || 0, 99999999);
      var under = c.querySelector('[name="ca"]:checked').value === "u";
      var tax = Math.round(b * 0.2), pen = under ? Math.round(b * 0.1) : 0, keep = b - tax - pen;
      set("keep", usd(keep)); set("keep2", usd(keep)); set("pen", usd(pen)); set("tax", usd(tax)); set("all", usd(b));
      c.querySelector('[data-r="pen"]').hidden = !under;
      c.querySelector('[data-r="pen2"]').hidden = !under;
      c.querySelector('[data-s="keep"]').style.flex = under ? 70 : 80;
      c.querySelector('[data-s="pen"]').style.flex = under ? 10 : 0;
      return b;
    };
    inp.addEventListener("input", function () {
      var b = calc();
      inp.value = b ? b.toLocaleString("en-US") : "";
    });
    c.querySelectorAll('[name="ca"]').forEach(function (r) { r.addEventListener("change", calc); });
    calc();
  }
  if (!("IntersectionObserver" in window)) { d.documentElement.classList.remove("js"); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var t = e.target;
      if (!t.hasAttribute("data-n")) { t.classList.add("seen"); return; }
      if (still) return;
      var end = +t.getAttribute("data-n"), dec = +t.getAttribute("data-d") || 0, pre = t.getAttribute("data-p") || "", t0 = null;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 1100, 1), v = end * (1 - Math.pow(1 - p, 3));
        t.textContent = pre + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.35 });
  d.querySelectorAll(".bar, .dots figure, [data-n]").forEach(function (e) { io.observe(e); });
})();

// Reading progress bar, pages already read, and "pick up where you left off".
// Kept in this browser only. Nothing is sent anywhere.
(function () {
  var d = document, bar = d.querySelector(".prog i"), lesson = d.querySelector("[data-lesson]");
  var store = { get: function () { try { return JSON.parse(localStorage.getItem("oag") || "{}"); } catch (e) { return {}; } },
    set: function (v) { try { localStorage.setItem("oag", JSON.stringify(v)); } catch (e) {} } };
  var st = store.get(); st.read = st.read || [];
  if (lesson) {
    var here = location.pathname, h1 = d.querySelector("h1");
    st.last = { u: here, t: h1 ? h1.textContent : "" };
    store.set(st);
    var tick = function () {
      var max = d.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(scrollY / max, 1) : 1;
      if (bar) bar.style.transform = "scaleX(" + p + ")";
      if (p > 0.6 && st.read.indexOf(here) < 0) { st.read.push(here); store.set(st); }
    };
    addEventListener("scroll", tick, { passive: true }); tick();
  }
  d.querySelectorAll(".toc a, .path a").forEach(function (a) {
    if (st.read.indexOf(a.getAttribute("href")) > -1) a.classList.add("done");
  });
  d.querySelectorAll("[data-sec]").forEach(function (s) {
    var n = s.querySelectorAll("a.done").length, t = s.querySelector("[data-total]");
    if (n && t) t.textContent = n + " of " + t.getAttribute("data-total") + " read";
  });
  var r = d.querySelector("[data-resume]");
  if (r && st.last && st.last.u) { r.href = st.last.u; r.querySelector("b").textContent = st.last.t; r.hidden = false; }
})();

// Anonymous counts: page views, pages read, calculator, search and contact taps.
// No cookies. Skipped for anyone with a do-not-track or global privacy setting.
(function () {
  var n = navigator;
  if (n.globalPrivacyControl || n.doNotTrack === "1" || !n.sendBeacon || /^(localhost|127\.)/.test(location.hostname)) return;
  var sent = {};
  function hit(t) {
    if (sent[t]) return; sent[t] = 1;
    n.sendBeacon("/api/hit", JSON.stringify({ t: t, p: location.pathname }));
  }
  hit("view");
  if (document.querySelector("[data-lesson]")) addEventListener("scroll", function () {
    var max = document.documentElement.scrollHeight - innerHeight;
    if (max <= 0 || scrollY / max > 0.6) hit("read");
  }, { passive: true });
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest(".ask a, .btn, [data-search]") : null;
    if (a) hit(a.hasAttribute("data-search") ? "search" : "contact");
  });
  var c = document.getElementById("cb");
  if (c) c.addEventListener("input", function () { hit("calc"); });
})();

// Film-style motion: headline words rise in, sections fade up, the big band slides with the scroll.
(function () {
  var d = document;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var h = d.querySelector("h1");
  if (h && !h.querySelector(".w")) {
    h.setAttribute("aria-label", h.textContent);
    var i = 0, split = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { f.appendChild(d.createTextNode(" ")); return; }
            var o = d.createElement("span"), s = d.createElement("span");
            o.className = "w"; s.textContent = part; s.style.setProperty("--i", i++); o.appendChild(s); f.appendChild(o);
          });
          node.replaceChild(f, n);
        } else if (n.nodeType === 1) split(n);
      });
    };
    split(h);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    d.querySelectorAll(".home .sec h2, .home .calc, .home .nums > div, .home .toc > div, .home .sec .next, .pick + *").forEach(function (el, n) {
      el.classList.add("rv");
      if (el.parentNode.matches(".nums, .toc")) el.style.setProperty("--i", Array.prototype.indexOf.call(el.parentNode.children, el) % 3);
      io.observe(el);
    });
  }
  var band = d.querySelector(".mq > div");
  if (band) {
    var tick = false, move = function () { tick = false; band.style.transform = "translate3d(" + (-40 - scrollY * 0.45) + "px,0,0)"; };
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }
})();

// Hypothetical indexed annuity tool. S&P 500 price change by calendar year, 1996 through 2025.
(function () {
  var c = document.querySelector("[data-fia]");
  if (!c) return;
  var CAP = 7, FIRST = 1996;
  var ALL = [20.26, 31.01, 26.67, 19.53, -10.14, -13.04, -23.37, 26.38, 8.99, 3.0, 13.62, 3.53, -38.49, 23.45, 12.78, 0, 13.41, 29.6, 11.39, -0.73, 9.54, 19.42, -6.24, 28.88, 16.26, 26.89, -19.44, 24.23, 23.31, 16.39];
  var a = c.querySelector("#fa"), chart = c.querySelector("[data-chart]");
  var tbl = document.querySelector("[data-fia-table]"), tblLo = document.querySelector("[data-fia-table-lo]");
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function num(e, max) { return Math.min(Math.max(parseFloat(e.value.replace(/[^0-9.]/g, "")) || 0, 0), max); }
  function pc(n) { return (n > 0 ? "+" : "") + n.toFixed(2) + "%"; }
  function credit(r) { return Math.min(Math.max(r, 0), CAP); }
  // Growth of 1 over the 10 calendar years starting at position s.
  function grow(s) { var g = 1; for (var i = 0; i < 10; i++) g *= 1 + credit(ALL[s + i]) / 100; return g; }
  var last = ALL.length - 10, worst = 0;
  for (var s = 1; s <= last; s++) if (grow(s) < grow(worst)) worst = s;
  function run(s, amt) { var v = [amt]; for (var i = 0; i < 10; i++) v.push(v[i] * (1 + credit(ALL[s + i]) / 100)); return v; }
  function table(s, v) {
    return '<table class="cmp tight"><thead><tr><th>Year used</th><th>S&amp;P 500</th><th>Counted</th><th>Value</th></tr></thead><tbody>' +
      v.slice(1).map(function (x, i) { var r = ALL[s + i]; return "<tr><td>" + (FIRST + s + i) + "</td><td>" + pc(r) + "</td><td>" + pc(credit(r)) + "</td><td>" + usd(x) + "</td></tr>"; }).join("") +
      "</tbody></table>";
  }
  c.querySelector('[data-o="lo-yrs"]').textContent = (FIRST + worst) + " to " + (FIRST + worst + 9);
  function draw() {
    var amt = num(a, 99999999), mid = run(last, amt), lo = run(worst, amt), hi = [amt];
    for (var i = 0; i < 10; i++) hi.push(hi[i] * (1 + CAP / 100));
    c.querySelector('[data-o="lo"]').textContent = usd(lo[10]);
    c.querySelector('[data-o="hi"]').textContent = usd(hi[10]);
    c.querySelector('[data-o="mid"]').textContent = usd(mid[10]);
    var W = 360, H = 200, L = 4, R = 4, T = 10, B = 24, top = Math.max(hi[10], amt * 1.02), bot = amt * 0.98;
    var x = function (i) { return L + (W - L - R) * i / 10; }, yv = function (v) { return T + (H - T - B) * (1 - (v - bot) / ((top - bot) || 1)); };
    var path = function (arr) { return arr.map(function (v, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + yv(v).toFixed(1); }).join(""); };
    chart.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Line chart of the three cases over 10 years. Worst case ends at ' + usd(lo[10]) + ". Last 10 years repeated ends at " + usd(mid[10]) + ". Best case ends at " + usd(hi[10]) + '.">' +
      '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" class="ax"/>' +
      [0, 5, 10].map(function (i) { return '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="' + (i ? (i === 10 ? "end" : "middle") : "start") + '">' + (i ? "Year " + i : "Start") + "</text>"; }).join("") +
      '<path d="' + path(hi) + '" class="l-hi"/><path d="' + path(lo) + '" class="l-lo"/><path d="' + path(mid) + '" class="l-mid"/></svg>' +
      '<p class="key"><span class="k-mid">Last 10 years repeated</span><span class="k-hi">Best case</span><span class="k-lo">Worst case</span></p>';
    if (tbl) tbl.innerHTML = table(last, mid);
    if (tblLo) tblLo.innerHTML = table(worst, lo);
    return amt;
  }
  a.addEventListener("input", function () { var v = draw(); a.value = v ? v.toLocaleString("en-US") : ""; });
  draw();
})();
