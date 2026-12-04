// A hypothetical tool. It names no insurer and no product.
// Index figures: S&P 500 price change by calendar year, 2016 through 2025, checked December 2026.

const SRC = {
  spdji: ["S&P Dow Jones Indices, S&P 500", "https://www.spglobal.com/spdji/en/indices/equity/sp-500/"],
  finra: ["FINRA, Annuities", "https://www.finra.org/investors/investing/investment-products/annuities"],
};

export const fiaWidget = `<div class="calc fia" data-fia>
  <div class="calc-in">
    <label for="fa">Amount you move in</label>
    <div class="money"><span>$</span><input id="fa" inputmode="numeric" autocomplete="off" value="100,000"></div>
    <label for="fc">Cap: the most it can earn in a year. Leave empty for no cap</label>
    <div class="pct"><input id="fc" inputmode="decimal" autocomplete="off" value="7"><span>%</span></div>
    <label for="fp">Participation rate: your share of the index gain</label>
    <div class="pct"><input id="fp" inputmode="decimal" autocomplete="off" value="100"><span>%</span></div>
    <label for="fb">Bonus added at the start, if any</label>
    <div class="pct"><input id="fb" inputmode="decimal" autocomplete="off" value="0"><span>%</span></div>
    <p class="small">The 7% cap is only a starting example. Caps differ by product and can change each year. Some choices have no cap and use a participation rate instead. Type the cap, participation rate and bonus shown on your own illustration.</p>
  </div>
  <div class="calc-out" aria-live="polite">
    <div>
      <p class="hyp">Hypothetical. Not a quote or a forecast.</p>
      <p class="rl"><span>After 10 years, if the last 10 years repeated</span><b data-o="mid"></b></p>
      <p class="rl sm" data-hi><span>Best case: it earns the cap every year</span><b data-o="hi"></b></p>
      <p class="rl sm"><span>Worst case: it earns 0% every year</span><b data-o="lo"></b></p>
    </div>
    <p class="small" data-bonus hidden></p>
    <div data-chart></div>
    <div class="hand">
      <p><b>Have a real illustration?</b> Send it over. I will show you where these lines sit on it, and what it leaves out. No cost.</p>
      <a class="btn" href="/contact/">Go over my numbers with Nate</a>
    </div>
  </div>
</div>
<p class="small">Hypothetical. These are accumulated values, not cash you could walk away with. They assume no withdrawals, a 0% floor, the same cap and participation rate for all 10 years, and no fees or rider charges. A real contract can differ on every one of these.</p>`;

export default [
  {
    slug: "annuities/what-if",
    section: "annuities",
    title: "Try it: three ways an indexed annuity could go",
    nav: "Try the numbers",
    dated: false,
    description: "Type in an amount and a cap. See a worst case, a best case, and what would have happened if the last 10 years repeated. Hypothetical only.",
    lead: "This is a made-up example. It is not a quote, not a forecast and not any company's product. Use the numbers from your own illustration if you have one.",
    body: `
${fiaWidget}
<noscript><p class="note warn">This tool needs JavaScript turned on. Without it, the amounts and the chart stay empty.</p></noscript>

<h2>Year by year, if the last 10 years repeated</h2>
<p>This uses the S&amp;P 500 price change for each calendar year, without dividends. Indexed annuities do not pay dividends.</p>
<div data-fia-table></div>

<h2>What the three lines mean</h2>
<ul>
  <li><strong>Worst case.</strong> The index falls or stays flat every year. The contract earns 0% each year. Your starting amount does not drop because of the market.</li>
  <li><strong>Best case.</strong> The index beats the cap every year. The contract earns the cap each year. This has not happened 10 years in a row in the period shown below. With no cap there is no fixed best case, so this line is hidden.</li>
  <li><strong>Last 10 years repeated.</strong> This uses the S&amp;P 500 price change for each calendar year from 2016 through 2025. A down year counts as 0%. An up year counts at your participation rate, up to the cap if there is one.</li>
</ul>

<div class="note warn">
<p><strong>What this tool leaves out.</strong></p>
<ul>
  <li>The past does not tell you the future. The next 10 years will not match the last 10.</li>
  <li>If you leave early, withdrawal charges and other adjustments can take you below what you put in. See <a href="/annuities/real-example/">a real contract in year two</a>.</li>
  <li>A bonus is usually earned over many years. Leave early and part of it can be taken back.</li>
  <li>Insurers can lower the cap on later years. Many contracts use other formulas, such as participation rates or spreads.</li>
  <li>Guarantees depend on the insurer's ability to pay. An annuity is not a bank deposit and is not FDIC insured.</li>
</ul>
</div>
<p>Only the insurer's own illustration shows what a real product offers. Ask for one before you decide, and compare it with <a href="/annuities/fixed-indexed/">how indexed annuities work</a>.</p>
`,
    next: ["/annuities/real-example/", "See a real contract in year two", "What leaving early would cost on one real statement."],
    sources: [SRC.spdji, SRC.finra],
  },
];
