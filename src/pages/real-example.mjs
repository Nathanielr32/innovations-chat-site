// A real client contract, shared with the owner's permission.
// Every figure comes from one contract statement dated 12/03/2026.
// Never add the client's name, birth date, address, contract number or beneficiary.

const SRC = {
  finra: ["FINRA, Annuities", "https://www.finra.org/investors/investing/investment-products/annuities"],
};

export default [
  {
    slug: "annuities/real-example",
    section: "annuities",
    title: "A real contract: what leaving early would cost",
    nav: "A real example",
    description: "Figures from one real 10-year indexed annuity, shared with the owner's permission. See the gap between the value on the statement and the cash she would get by leaving in year two.",
    lead: "This is a real contract, shared with the owner's permission. Her name and details are left out. She moved an old IRA into a 10-year fixed indexed annuity in February 2025. These are the figures on her statement on December 3, 2026.",
    body: `
<h2>Two numbers on the same statement</h2>
<div class="bars" role="img" aria-label="On December 3, 2026 the accumulated value was 94,831.21 dollars. The surrender value was 73,113.21 dollars. The free withdrawal amount was 4,741.56 dollars.">
  <div><div class="bar-l"><span>Accumulated value</span><b>$94,831.21</b></div><div class="bar"><i style="width:100%"></i></div></div>
  <div><div class="bar-l"><span>Surrender value, the cash if she left that day</span><b>$73,113.21</b></div><div class="bar"><i style="width:77%"></i></div></div>
  <div><div class="bar-l"><span>Amount she could take that year with no charge</span><b>$4,741.56</b></div><div class="bar"><i style="width:5%"></i></div></div>
</div>
<p class="small">All figures are from one contract statement dated <mark>December 3, 2026</mark>. They change over time.</p>
<p>The accumulated value is the number most people look at. The surrender value is what the insurer would actually pay if she cashed out the whole contract that day. The gap is <b>$21,718.00</b>.</p>

<h2>Where the gap comes from</h2>
<ul>
  <li><b>Withdrawal charge: $9,483.12.</b> This is the fee for leaving during the surrender period. On this statement it equals 10% of the accumulated value.</li>
  <li><b>Market value adjustment: $1,171.24.</b> This is a change based on interest rates since she bought the contract. It can add or subtract. Here it subtracted.</li>
  <li><b>The rest of the gap: $11,063.64.</b> This is the gap minus the two lines above. The statement does not list what is in it. The contract itself explains it.</li>
</ul>

<h2>What she can do without a charge</h2>
<p>She can take out up to <b>$4,741.56</b> this contract year with no withdrawal charge. That is 5% of the accumulated value. Income tax still applies to pre-tax money taken from an IRA. Under 2026 rules, a 10% extra tax can also apply before age 59&frac12;.</p>
<p>If she stays for the full 10-year term, the withdrawal charge ends. Until then, it applies to a full cash-out and to any withdrawal above the free amount. The market value adjustment is separate from it.</p>

<div class="note"><b>What this example shows.</b> It shows the cost of leaving one contract early on one date. It does not show what any annuity will earn, and your contract would have its own numbers. These figures are not typical and are not a forecast. The insurer's name is left out. Every guarantee in an annuity depends on the insurer's ability to pay. An annuity is not a bank deposit and is not FDIC insured.</div>

<h2>The full statement</h2>
<table class="cmp">
  <thead><tr><th>Line on the statement</th><th>December 3, 2026</th></tr></thead>
  <tbody>
    <tr><td>Type</td><td>Indexed annuity, 10-year term</td></tr>
    <tr><td>Tax status</td><td>IRA</td></tr>
    <tr><td>Bought</td><td>February 2025</td></tr>
    <tr><td>Accumulated value</td><td>$94,831.21</td></tr>
    <tr><td>Withdrawal charge</td><td>$9,483.12</td></tr>
    <tr><td>Market value adjustment</td><td>Minus $1,171.24</td></tr>
    <tr><td>Surrender value</td><td>$73,113.21</td></tr>
    <tr><td>Free withdrawal amount</td><td>$4,741.56</td></tr>
    <tr><td>Estimated death benefit</td><td>$96,062.36</td></tr>
    <tr><td>Withdrawals this contract year</td><td>None</td></tr>
    <tr><td>Withdrawals since she bought it</td><td>None</td></tr>
  </tbody>
</table>

<h2>How you know this is real</h2>
<ul>
  <li><b>Every line is here.</b> That includes the surrender value, which was $21,718.00 below the accumulated value on December 3, 2026.</li>
  <li><b>The owner gave permission.</b> She agreed to let these figures be shown with her name and details left out.</li>
  <li><b>You can see the original.</b> Ask Nate on a call. He will show you the insurer's statement with her name, address and contract number covered.</li>
  <li><b>It is dated.</b> These figures are from one day. The page will be updated when a new statement comes out, and the old figures will stay.</li>
</ul>

<p>To see how this kind of contract works, read <a href="/annuities/fixed-indexed/">the fixed indexed annuity page</a>.</p>

<h2>Questions to ask before you sign</h2>
<ul>
  <li><b>What is the surrender value in each year, in dollars?</b></li>
  <li><b>How much can I take out each year with no charge?</b></li>
  <li><b>Does the contract have a market value adjustment or a bonus that can be taken back?</b></li>
  <li><b>Will I need this money before the surrender period ends?</b></li>
</ul>
`,
    next: ["/mistakes/", "Read the expensive mistakes with old accounts", "See the other ways rollover money goes wrong."],
    sources: [SRC.finra],
  },
];
