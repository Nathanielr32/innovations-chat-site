// IUL, explained honestly. One lesson per page.

const SRC = {
  chart: ["IRS Rollover Chart", "https://www.irs.gov/pub/irs-tege/rollover_chart.pdf"],
  mec: ["IRS Rev. Proc. 2008-39, which restates the MEC rules and sets the process for fixing an accidental MEC", "https://www.irs.gov/pub/irs-drop/rp-08-39.pdf"],
  naicA: ["Sample insurer illustration filed with an NAIC working group by the Center for Economic Justice (cap, floor, participation rate, charges, loans)", "https://content.naic.org/sites/default/files/call_materials/CEJ%20John%20Hancock%20%20illustration%20att3.pdf"],
  naicB: ["Sample insurer illustration filed with an NAIC working group by the Center for Economic Justice (asset charge, loans, lapse)", "https://content.naic.org/sites/default/files/call_materials/CEJ%20Lincoln%20Max%20Income%20illustration%20att1.pdf"],
  p525: ["IRS Publication 525, Taxable and Nontaxable Income (life insurance proceeds)", "https://www.irs.gov/publications/p525"],
  roll: ["IRS, Rollovers of retirement plan and IRA distributions", "https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions"],
  early: ["IRS, Exceptions to tax on early distributions (the IRS now marks this page as archived)", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions"],
  given: ["Cap range and the $100,000 flat-year example: prepared by the site author, 2026. The example is made up and is not from a real policy", ""],
};

export default [
  {
    slug: "iul",
    title: "What an IUL is",
    nav: "What it is",
    description: "An IUL is permanent life insurance with a cash value tied to a market index. What it is, what it is not, and who it fits.",
    lead: "IUL stands for indexed universal life. It is a life insurance policy. It pays a death benefit, and it also builds a cash value that earns interest based on a market index. It is not a retirement account and it is not an investment in the stock market.",
    body: `
<h2>The three parts</h2>
<ol class="steps">
  <li><b>A death benefit.</b> Money paid to your beneficiary when you die. It is generally free of income tax.</li>
  <li><b>A cash value.</b> A balance inside the policy. What you pay in, called premiums, goes here after charges are taken out.</li>
  <li><b>An index credit.</b> Once a year the insurer adds interest to the cash value. The amount depends on how an index such as the S&amp;P 500 moved, within limits the insurer sets.</li>
</ol>
<p>You never own the index or any stock. The index is only a measuring stick for the interest.</p>

<h2>How it differs from a retirement account</h2>
<table class="cmp">
  <thead><tr><th>Question</th><th>IUL</th></tr></thead>
  <tbody>
    <tr><td>Where does the money come from?</td><td>After-tax premiums. There is no tax deduction.</td></tr>
    <tr><td>Can a 401(k) or IRA be rolled in?</td><td><a href="/iul/cannot-roll-401k-into-iul/">No</a></td></tr>
    <tr><td>What comes out before anything is credited?</td><td><a href="/iul/fees-and-surrender/">Insurance charges and fees</a>, every month</td></tr>
    <tr><td>Can the balance go down?</td><td><a href="/iul/zero-floor-myth/">Yes</a></td></tr>
  </tbody>
</table>

<h2>Who it can fit</h2>
<ul>
  <li>You need life insurance that lasts your whole life, not just a set number of years.</li>
  <li>You already use the cheaper tax-favored accounts open to you, such as a 401(k) and an IRA.</li>
  <li>You can pay premiums from after-tax income for many years without strain.</li>
</ul>

<h2>Who it does not fit</h2>
<ul>
  <li>You mainly want to grow savings. The insurance costs work against that.</li>
  <li>You may need the money back within several years.</li>
  <li>The only way to pay for it is to take money out of a retirement account.</li>
</ul>

<div class="note">
  <b>A plain test</b>
  <p>A common test: would you buy the life insurance on its own? The death benefit is the main thing you are paying for.</p>
</div>
`,
    next: ["/iul/crediting/", "Read how crediting works", "See how a cap, a floor and a participation rate turn an index change into interest."],
    sources: [SRC.naicA, SRC.p525, SRC.chart],
  },

  {
    slug: "iul/crediting",
    title: "How crediting works: cap, floor, participation",
    nav: "Crediting",
    description: "How an IUL turns an index change into interest: the floor, the cap, the participation rate, and why dividends are left out.",
    lead: "The insurer does not pass the market's return to you. It measures how far an index moved over a year, then runs that number through three limits. What comes out is the interest added to your cash value.",
    body: `
<h2>The three limits</h2>
<ul>
  <li><b>Floor.</b> The lowest interest the index account can be credited. It is usually 0%. If the index falls, you are credited zero.</li>
  <li><b>Cap.</b> The highest interest you can be credited. In 2026, caps on a one-year S&amp;P 500 account run roughly <mark>8% to 12%</mark>.</li>
  <li><b>Participation rate.</b> The share of the index gain that counts. At 100%, all of the gain counts, up to the cap. At a lower rate, only that share counts.</li>
</ul>
<p>Some accounts use a spread instead of a cap. A spread is a percentage subtracted from the index gain before you are credited.</p>

<h2>An example</h2>
<p>This is an example, not a quote. It assumes a 10% cap, a 0% floor and a 100% participation rate.</p>
<table class="cmp">
  <thead><tr><th>The index over the year</th><th>Interest credited</th></tr></thead>
  <tbody>
    <tr><td>Up 15%</td><td>10%, the cap</td></tr>
    <tr><td>Up 6%</td><td>6%</td></tr>
    <tr><td>Flat</td><td>0%</td></tr>
    <tr><td>Down 12%</td><td>0%, the floor</td></tr>
  </tbody>
</table>
<p class="small">These credits are shown before policy charges. Charges come out every month in every one of these years.</p>

<h2>Three things that are easy to miss</h2>
<ul class="cons">
  <li><b>Dividends are excluded.</b> The policy tracks the price of the index only. An investor who owns the stocks also collects their dividends. The policy does not count them.</li>
  <li><b>It is point to point.</b> Most accounts compare the index on one date with the index a year later. What happened in between does not matter.</li>
  <li><b>The insurer can change the limits.</b> Caps and participation rates are set for each new period, usually each year. They can go down. The contract lists the lowest the insurer is allowed to set them. Ask for that guaranteed minimum in writing.</li>
</ul>

<div class="note">
  <b>What to ask for</b>
  <p>The current cap, the guaranteed minimum cap, and the history of cap changes on that policy. The guaranteed number is the only one the insurer has to honor.</p>
</div>
`,
    next: ["/iul/fees-and-surrender/", "Read about fees and surrender periods", "The credit is one side. The charges taken out each month are the other."],
    sources: [SRC.naicA, SRC.naicB, SRC.given],
  },

  {
    slug: "iul/fees-and-surrender",
    title: "Fees and surrender periods",
    nav: "Fees",
    description: "The charges inside an IUL: premium load, cost of insurance, admin and rider charges, and the surrender charge if you leave early.",
    lead: "An IUL has several layers of charges. They come out of your premium and your cash value whether the index goes up or not. They are the main reason the cash value grows slowly in the early years.",
    body: `
<h2>The charges</h2>
<table class="cmp">
  <thead><tr><th>Charge</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td>Premium load</td><td>A percentage taken from each payment before it reaches your cash value.</td></tr>
    <tr><td>Cost of insurance</td><td>The monthly price of the death benefit. It is based on your age and health, and it rises as you get older.</td></tr>
    <tr><td>Administrative charges</td><td>Monthly policy fees, often a flat amount plus an amount based on the size of the death benefit.</td></tr>
    <tr><td>Rider charges</td><td>The cost of add-ons, called riders, such as a long-term care or disability feature.</td></tr>
    <tr><td>Index account charges</td><td>Some index accounts carry their own yearly percentage charge.</td></tr>
    <tr><td>Surrender charge</td><td>A charge taken if you cancel the policy in its early years.</td></tr>
  </tbody>
</table>

<h2>The surrender period</h2>
<p>To surrender a policy means to cancel it and take the cash. For many years after you buy, the insurer subtracts a surrender charge from what you get back. The charge shrinks over time and then ends. The schedule is printed in the policy.</p>
<p>The result: in the first years, the amount you could walk away with is far below the total premiums you paid. In some policies it is close to nothing in the first year or two.</p>

<h2>Why the rising cost of insurance matters</h2>
<p>The cost of insurance goes up every year as you age. If the cash value is not large enough to cover it later in life, the policy needs more premium or it ends. A policy that ends is said to lapse. A lapse can also <a href="/iul/loans/">trigger a tax bill</a> if you have borrowed from it.</p>

<h2>How to see the charges</h2>
<ol class="steps">
  <li><b>Ask for the illustration.</b> This is the year-by-year projection the insurer must give you.</li>
  <li><b>Read the guaranteed columns.</b> They show the policy with the highest charges and lowest credits the contract allows.</li>
  <li><b>Compare "premiums paid" with "surrender value"</b> for years 1, 5 and 10. That gap is the cost of leaving.</li>
</ol>

<div class="note">
  <b>The flat-year example</b>
  <p>Here is a made-up example for 2026. The index goes nowhere and charges total $2,000. A $100,000 cash value ends the year at <mark>$98,000</mark>. Your own charges are on your annual statement. See <a href="/iul/zero-floor-myth/">the 0% floor myth</a>.</p>
</div>
`,
    next: ["/iul/loans/", "Read about policy loans", "Loans are how most people take money out of an IUL. They have their own risks."],
    sources: [SRC.naicB, SRC.naicA, SRC.given],
  },

  {
    slug: "iul/loans",
    title: "Policy loans",
    nav: "Loans",
    description: "How IUL policy loans work, why they are not taxed while the policy stays in force, and the tax bill if the policy lapses with a loan.",
    lead: "You can borrow from the insurer using your cash value as collateral. The loan is not taxed as income while the policy stays in force. That is the feature behind the phrase \"tax-free retirement income\". It comes with conditions.",
    body: `
<h2>How a loan works</h2>
<ol class="steps">
  <li><b>You borrow from the insurer,</b> not from yourself. Your cash value backs the loan.</li>
  <li><b>Interest is charged</b> on the loan every year. If you don't pay it, it is added to the loan.</li>
  <li><b>You don't have to repay on a schedule.</b> The loan and its interest are subtracted from the death benefit when you die.</li>
</ol>

<div class="pc">
  <div>
    <h2>What's good</h2>
    <ul class="pros">
      <li>No income tax on the loan while the policy stays in force and is not a <a href="/iul/mec/">MEC</a>.</li>
      <li>No credit check and no fixed repayment date.</li>
      <li>No 10% extra tax for being under 59&frac12;.</li>
    </ul>
  </div>
  <div>
    <h2>What's bad</h2>
    <ul class="cons">
      <li>Unpaid interest compounds. The loan grows every year.</li>
      <li>The loan reduces the death benefit your family receives.</li>
      <li>A growing loan plus rising insurance costs can drain the policy.</li>
      <li>If the policy lapses with a loan, you owe tax.</li>
    </ul>
  </div>
</div>

<h2>The lapse tax</h2>
<p>If the policy ends while a loan is outstanding, the loan is treated as money you received. Everything above what you paid in premiums becomes taxable income in that one year.</p>
<p>The insurer keeps the cash value to repay the loan. So you can owe tax on a large gain and receive no cash to pay it with.</p>

<h2>How people get into trouble</h2>
<ul>
  <li>They borrow as much as an illustration says they can, and the illustration assumed higher credits than the policy earned.</li>
  <li>They stop paying premiums while the loan is growing.</li>
  <li>They don't read the yearly statement, so they don't see the policy running low.</li>
</ul>

<div class="note warn">
  <b>If you already have a loan</b>
  <p>Ask the insurer once a year for an "in-force illustration". It shows how long the policy lasts at current charges and credits, with your loan included.</p>
</div>
`,
    next: ["/iul/mec/", "Read what a MEC is", "Put in too much too fast and the loan tax break goes away."],
    sources: [SRC.naicA, SRC.naicB, SRC.mec],
  },

  {
    slug: "iul/mec",
    title: "What a MEC is",
    nav: "MEC",
    description: "A modified endowment contract is a life insurance policy funded too fast. Loans and withdrawals from a MEC are taxed gain first, plus 10% before 59½.",
    lead: "MEC stands for modified endowment contract. It is what the tax law calls a life insurance policy that was funded too quickly. A MEC is still life insurance, but it loses the tax break on loans and withdrawals.",
    body: `
<h2>The 7-pay test</h2>
<p>The law sets a limit on how much you can pay into a policy during its <mark>first 7 years</mark>. The limit is based on the premiums that would pay the policy up in seven level yearly payments. Pay in more than that at any point in those years and the policy becomes a MEC. A big change to the policy, such as raising the death benefit, starts a new 7-year test. So a policy can become a MEC after its first 7 years.</p>
<p>The insurer calculates the limit for your policy. It is shown on the illustration, often as the "7-pay premium".</p>

<h2>What changes when a policy is a MEC</h2>
<table class="cmp">
  <thead><tr><td></td><th>Not a MEC</th><th>MEC</th></tr></thead>
  <tbody>
    <tr><td>Loans</td><td>Not taxed while the policy is in force</td><td>Taxed as income, up to the gain in the policy</td></tr>
    <tr><td>Withdrawals</td><td>Your premiums usually come out first, untaxed. A cash-out tied to a cut in the death benefit in the first 15 years can be taxed.</td><td>Gain comes out first, taxed</td></tr>
    <tr><td>Under 59&frac12;</td><td>No extra tax</td><td><mark>10% extra tax</mark> on the taxable part, with few exceptions</td></tr>
    <tr><td>Death benefit</td><td>Generally free of income tax</td><td>Generally free of income tax</td></tr>
  </tbody>
</table>

<h2>Why this matters for a lump sum</h2>
<p>People with a large sum, such as money from an old retirement account, are sometimes shown a policy funded with one big payment. A large single premium usually fails the 7-pay test. The policy is a MEC from the first day.</p>
<p>That means the "tax-free loans" in the sales material do not apply to it.</p>

<h2>Three facts to know</h2>
<ul>
  <li>Once a policy is a MEC, it almost always stays one. The insurer can fix an overpayment only in narrow cases, such as returning the extra premium within 60 days after the policy year ends. Don't count on it.</li>
  <li>Reducing the death benefit in the first 7 years can turn a policy into a MEC after the fact.</li>
  <li>A MEC is not always a mistake. If you only want the death benefit and never plan to borrow, the MEC rules may not affect you.</li>
</ul>

<div class="note">
  <b>What to ask</b>
  <p>"Is this policy a MEC as illustrated?" and "What is the most I can pay each year without making it one?" Get both answers in writing.</p>
</div>
`,
    next: ["/iul/zero-floor-myth/", "Read the 0% floor myth", "See why a floor of zero does not mean the balance can't fall."],
    sources: [SRC.mec, SRC.p525],
  },

  {
    slug: "iul/zero-floor-myth",
    title: "Myth: the 0% floor means you can't lose money",
    nav: "0% floor myth",
    description: "The 0% floor in an IUL applies to the index credit, not to fees. In a made-up 2026 example, $2,000 of charges takes a $100,000 cash value to $98,000 in a flat year.",
    lead: "The 0% floor is real. In a year the index falls, the index credit is zero, not negative. But the floor only covers the credit. It does not cover the charges, and the charges come out every month.",
    body: `
<h2>A flat year, in dollars</h2>
<figure class="fig">
  <div class="stack" role="img" aria-label="A $100,000 IUL cash value in a year the index is flat. The index credit is zero. About $2,000 comes out in fees. About $98,000 is left.">
    <div class="seg s-keep" style="flex:98"><b>$98,000</b><span>left at year end</span></div>
    <div class="seg s-tax" style="flex:2"></div>
  </div>
  <ul class="legend">
    <li><i class="k s-keep"></i><b>$98,000</b> cash value at the end of the year</li>
    <li><i class="k s-tax"></i><b>$2,000</b> taken out in policy charges</li>
  </ul>
  <figcaption>Illustration, 2026. A <mark>$100,000</mark> cash value, a 0% index credit, and charges of about $2,000. Actual charges depend on the policy, your age and the size of the death benefit.</figcaption>
</figure>

<h2>What the floor covers</h2>
<ul class="pros">
  <li>The interest credited from the index. It can't be less than the floor, usually 0%.</li>
</ul>

<h2>What the floor does not cover</h2>
<ul class="cons">
  <li>The cost of insurance, which rises with age.</li>
  <li>Administrative and rider charges.</li>
  <li>Any charge on the index account itself.</li>
  <li>Interest on a policy loan.</li>
  <li>The surrender charge if you cancel early.</li>
</ul>

<h2>Why the wording misleads</h2>
<p>"You can't lose money when the market drops" is true of the credit and false of the balance. The balance is the number you can spend, borrow against or walk away with.</p>
<p>Two flat or down years in a row mean two years of charges with no credit. The balance falls both years.</p>

<h2>The fair comparison</h2>
<p>An index fund can fall much more than 2% in a bad year. An IUL's index credit can't go below the floor, so a market drop alone does not cut the cash value. Charges and loan interest still can. In exchange, it gives up gains above the <a href="/iul/crediting/">cap</a>, leaves out dividends, and charges for insurance every year, including the good ones.</p>

<div class="note">
  <b>How to check your own policy</b>
  <p>Look at last year's annual statement. Find "total charges" or "monthly deductions". That is the amount the index credit has to beat before the cash value grows at all.</p>
</div>
`,
    next: ["/iul/cannot-roll-401k-into-iul/", "Read the rollover myth", "See what happens to the tax when retirement money is used to fund an IUL."],
    sources: [SRC.given, SRC.naicB, SRC.naicA],
  },

  {
    slug: "iul/cannot-roll-401k-into-iul",
    title: "Myth: you can roll a 401(k) into an IUL tax-free",
    nav: "Rollover myth",
    description: "You cannot roll a 401(k), IRA, TSP or 403(b) into an IUL. Using that money for premiums is a taxable distribution, plus 10% before 59½.",
    lead: "There is no rollover from a retirement account into life insurance. A 401(k), IRA, TSP or 403(b) can roll into another retirement account. It cannot roll into an IUL. The only way to get that money into a policy is to take it out and pay tax on it.",
    body: `
<h2>What the law allows</h2>
<p>The IRS publishes a chart of every rollover that is permitted. The destinations are IRAs and employer plans. Life insurance is not on the chart.</p>
<p>The law also bars an IRA from holding a life insurance policy.</p>

<h2>What really happens</h2>
<ol class="steps">
  <li><b>The money is withdrawn</b> from the retirement account. This is a distribution, not a rollover.</li>
  <li><b>All of the pre-tax money is added to your income</b> for the year and taxed at your rate.</li>
  <li><b>If you are under 59&frac12;, a <mark>10% extra tax</mark> applies</b> in most cases.</li>
  <li><b>If it comes from an employer plan, <mark>20%</mark> is withheld</b> for federal tax before you see it.</li>
  <li><b>What is left pays the premium.</b></li>
</ol>
<p>The cost is the same as <a href="/just-left-a-job/cash-out/">cashing out</a>, because it is a cash-out.</p>

<h2>What the pitch usually leaves out</h2>
<ul class="cons">
  <li>The tax is due now, on money that could have stayed untaxed for decades.</li>
  <li>A large withdrawal can push part of your income into a higher bracket for that year.</li>
  <li>The policy then takes out <a href="/iul/fees-and-surrender/">charges</a> in its early years, on top of the tax already paid.</li>
  <li>One large premium usually makes the policy a <a href="/iul/mec/">MEC</a>, which removes the tax break on loans.</li>
  <li>The money leaves an account with strong federal protection from creditors. Protection for life insurance cash value depends on your state.</li>
</ul>

<h2>Words to listen for</h2>
<p>"Reposition", "rescue your 401(k)" and "move it to a tax-free account" all describe a withdrawal. Ask one question: "Will I get a Form 1099-R showing a taxable amount?" If the answer is yes, it is not a rollover.</p>

<div class="note">
  <b>If you want both</b>
  <p>Some people roll the old account into an IRA or a new plan with no tax, and pay for life insurance from their paycheck. The two decisions don't have to be tied together.</p>
</div>
`,
    next: ["/just-left-a-job/", "Go back to the four options", "See the choices for an old account that are not taxed."],
    sources: [SRC.chart, SRC.roll, SRC.early, SRC.mec],
  },
];
