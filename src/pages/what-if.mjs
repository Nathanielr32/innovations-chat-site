// A hypothetical tool. It names no insurer and no product.
// Index figures: S&P 500 price change by calendar year, 1996 through 2025, checked December 2026.

const SRC = {
  spdji: ["S&P Dow Jones Indices, S&P 500", "https://www.spglobal.com/spdji/en/indices/equity/sp-500/"],
  finra: ["FINRA, Annuities", "https://www.finra.org/investors/investing/investment-products/annuities"],
};

export const fiaWidget = `<div class="calc fia" data-fia>
  <div class="calc-in">
    <label for="fa">Amount you move in</label>
    <div class="money"><span>$</span><input id="fa" inputmode="numeric" autocomplete="off" value="100,000"></div>
    <p class="small">Type any amount. Everything else is set for you: a 7% cap, a 0% floor, and no bonus. A cap is the most the contract can earn in one year. A floor is the least.</p>
    <p class="small">Real products use different numbers. Your own illustration is the only place to see them.</p>
  </div>
  <div class="calc-out" aria-live="polite">
    <div>
      <p class="hyp">Hypothetical. Not a quote or a forecast.</p>
      <p class="rl"><span>After 10 years, if the last 10 years repeated</span><b data-o="mid"></b></p>
      <p class="rl sm"><span>Best case: it earns the 7% cap every year</span><b data-o="hi"></b></p>
      <p class="rl sm"><span>Worst case: the worst 10 years in a row since 1996 (<span data-o="lo-yrs"></span>)</span><b data-o="lo"></b></p>
    </div>
    <div data-chart></div>
    <div class="hand">
      <img src="/assets/nate-sm.jpg?v=1" alt="Nate Ruiz" width="240" height="240" loading="lazy">
      <div>
        <p><b>Have a real illustration?</b> Send it over. I will show you where these lines sit on it, and what it leaves out. No cost.</p>
        <a class="btn" href="/contact/#fia">Go over my numbers with Nate</a>
      </div>
    </div>
  </div>
</div>
<p class="small">Hypothetical. These are accumulated values, not cash you could walk away with. They assume no withdrawals, a 0% floor, the same 7% cap for all 10 years, and no fees or rider charges. A real contract can differ on every one of these.</p>`;

export default [
  {
    slug: "annuities/what-if",
    section: "annuities",
    title: "Try it: three ways an indexed annuity could go",
    nav: "Try the numbers",
    dated: false,
    description: "Type in an amount. See a worst case, a best case, and what would have happened if the last 10 years repeated. Hypothetical only.",
    lead: "This is a made-up example. It is not a quote, not a forecast and not any company's product. Use the numbers from your own illustration if you have one.",
    body: `
${fiaWidget}
<noscript><p class="note warn">This tool needs JavaScript turned on. Without it, the amounts and the chart stay empty.</p></noscript>

<h2>Year by year, if the last 10 years repeated</h2>
<p>This uses the S&amp;P 500 price change for each calendar year, without dividends. Indexed annuities do not pay dividends.</p>
<div data-fia-table></div>

<h2>Year by year, in the worst 10 years</h2>
<p>Same rules, applied to the weakest 10 calendar years in a row since 1996. The value still grows, because down years count as 0% instead of a loss. It grows much less.</p>
<div data-fia-table-lo></div>

<h2>What the three lines mean</h2>
<ul>
  <li><strong>Last 10 years repeated.</strong> This uses the S&amp;P 500 price change for each calendar year from 2016 through 2025. A down year counts as 0%. An up year counts up to the 7% cap.</li>
  <li><strong>Best case.</strong> The index beats the cap every year, so the contract earns 7% each year. This has not happened 10 years in a row since 1996.</li>
  <li><strong>Worst case.</strong> The tool checks every run of 10 calendar years from 1996 through 2025 and shows the one that ends lowest. It is a look back, not a guarantee. A contract can do worse: if the index fell or stayed flat every year, it would earn 0% each year and end where it started.</li>
</ul>

<div class="note warn">
<p><strong>What this tool leaves out.</strong></p>
<ul>
  <li>The past does not tell you the future. The next 10 years will not match the last 10.</li>
  <li>If you leave early, withdrawal charges and other adjustments can take you below what you put in. See <a href="/annuities/real-example/">a real contract in year two</a>.</li>
  <li>A bonus is usually earned over many years. Leave early and part of it can be taken back.</li>
  <li>Insurers can lower the cap on later years. Many contracts use other formulas, such as participation rates or spreads, and some add a bonus. This tool uses one simple cap so the three lines are easy to compare.</li>
  <li>Guarantees depend on the insurer's ability to pay. An annuity is not a bank deposit and is not FDIC insured.</li>
</ul>
</div>
<p>Only the insurer's own illustration shows what a real product offers. Ask for one before you decide, and compare it with <a href="/annuities/fixed-indexed/">how indexed annuities work</a>.</p>
`,
    next: ["/annuities/real-example/", "See a real contract in year two", "What leaving early would cost on one real statement."],
    sources: [SRC.spdji, SRC.finra],
  },
];
