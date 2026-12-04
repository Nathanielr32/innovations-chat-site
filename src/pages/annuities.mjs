// Annuities, explained honestly. One lesson per page.

const SRC = {
  secVa: ["SEC, Variable Annuities: what you should know", "https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities/variable-annuities"],
  finra: ["FINRA, Annuities", "https://www.finra.org/investors/investing/investment-products/annuities"],
  p575: ["IRS Publication 575, Pension and Annuity Income", "https://www.irs.gov/publications/p575"],
  early: ["IRS, Exceptions to tax on early distributions (the IRS now marks this page as archived)", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions"],
  n2567: ["IRS Notice 2025-67, 2026 limits for retirement plans and IRAs", "https://www.irs.gov/pub/irs-drop/n-25-67.pdf"],
  ria: ["Retirement Income Journal, 2011-2020 FIA returns were modest, data suggests", "https://retirementincomejournal.com/article/2011-2020-fia-returns-were-modest-data-suggests/"],
  qlac: ["IRS, Instructions for Form 1098-Q, Qualifying Longevity Annuity Contract Information", "https://www.irs.gov/instructions/i1098q"],
  p590b: ["IRS Publication 590-B, Distributions from IRAs", "https://www.irs.gov/publications/p590b"],
};

export default [
  {
    slug: "annuities",
    title: "The five kinds of annuity",
    nav: "The five kinds",
    description: "MYGA, fixed indexed, variable, SPIA and DIA. What each kind of annuity is, in one table, and what they all have in common.",
    lead: "An annuity is a contract with an insurance company. You give the company money. In return it promises interest, or income, or both. The word covers five very different products, and most confusion comes from mixing them up.",
    body: `
<h2>The five kinds</h2>
<table class="cmp">
  <thead><tr><th>Kind</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><a href="/annuities/myga/">MYGA</a></td><td>Pays a fixed interest rate for a set number of years. It pays a set rate for a set term, like a bank CD. It is not a CD. An insurer issues it, it is not FDIC insured, and leaving early costs a surrender charge.</td></tr>
    <tr><td><a href="/annuities/fixed-indexed/">Fixed indexed</a></td><td>Pays interest tied to a market index, with a limit on the upside and a floor on the downside. You never own the index.</td></tr>
    <tr><td><a href="/annuities/variable/">Variable</a></td><td>Invests your money in fund-like accounts. It can lose value. It usually has more layers of fees than the other kinds.</td></tr>
    <tr><td><a href="/annuities/spia/">SPIA</a></td><td>You hand over a lump sum. Income starts within a year and lasts for life or a set period.</td></tr>
    <tr><td><a href="/annuities/dia/">DIA</a></td><td>The same trade, but the income starts years later. A QLAC is a DIA bought with IRA or plan money.</td></tr>
  </tbody>
</table>
<p>The first three are for growing money. The last two are for turning money into a paycheck.</p>

<h2>What all five share</h2>
<ul>
  <li><b>The promise is the insurer's.</b> An annuity is not a bank deposit and is not insured by the FDIC. It is only as good as the company that issued it. Check the insurer's financial strength rating before you buy.</li>
  <li><b>Getting out early costs money.</b> Most annuities have a surrender charge, which is a fee for taking out more than the contract allows during the first several years. That stretch of years is the surrender period.</li>
  <li><b>Gains are taxed as ordinary income.</b> They never get the lower capital gains rate.</li>
  <li><b>Taking gains out before 59&frac12; usually costs a 10% extra tax</b>, on top of income tax.</li>
  <li><b>The seller is usually paid a commission</b> by the insurer. It is built into the product, so you don't see it as a line item.</li>
</ul>

<div class="note">
  <b>Rolling over an old account?</b>
  <p>An annuity bought with IRA money gets no extra tax break. The IRA already has it. Read that page before you compare products.</p>
</div>
`,
    next: ["/annuities/myga/", "Read about the MYGA", "Start with the simplest kind. It is the easiest one to compare."],
    sources: [SRC.finra, SRC.secVa, SRC.p575, SRC.early],
  },

  {
    slug: "annuities/myga",
    title: "MYGA: a fixed rate for a set term",
    nav: "MYGA",
    description: "A multi-year guaranteed annuity pays one fixed rate for a set number of years. When it fits, what it costs to leave early, and what it can't do.",
    lead: "MYGA stands for multi-year guaranteed annuity. You give an insurer a lump sum. It pays you one fixed interest rate for a set term, often three to ten years. It pays a set rate for a set term, like a bank CD. It is not a CD. It is not FDIC insured, and leaving early costs a surrender charge.",
    body: `
<h2>What it pays</h2>
<div class="bars" role="img" aria-label="Five-year MYGA rates from A-rated insurers in 2026 ranged from roughly 4.5 percent to 5.65 percent.">
  <div><div class="bar-l"><span>Low end, 5-year MYGA, A-rated insurer</span><b>4.5%</b></div><div class="bar"><i style="width:75%"></i></div></div>
  <div><div class="bar-l"><span>High end, 5-year MYGA, A-rated insurer</span><b>5.65%</b></div><div class="bar"><i style="width:94%"></i></div></div>
</div>
<p class="small">Roughly <mark>4.5% to 5.65%</mark> a year for five-year terms from A-rated insurers in 2026. Rates change often.</p>
<p>The rate is set on the day you buy and does not move for the whole term. The market going up or down has no effect on it.</p>

<h2>Fees and the surrender period</h2>
<p>A MYGA usually has no yearly fee. The insurer earns its money by investing yours and keeping the difference.</p>
<p>The cost is access. The surrender period usually lasts the full term. Take out more than the contract allows before then and you pay a surrender charge. Some contracts also adjust your payout up or down if interest rates have moved since you bought. That is called a market value adjustment.</p>

<div class="pc">
  <div>
    <h2>When it fits</h2>
    <ul class="pros">
      <li>You want a known rate on money you won't need for a set number of years.</li>
      <li>You are near retirement and want part of your savings out of the market.</li>
      <li>Some people use one for rollover money they would otherwise hold in cash.</li>
    </ul>
  </div>
  <div>
    <h2>What it can't do</h2>
    <ul class="cons">
      <li>It can't grow faster than its rate. Over long periods, stocks have usually earned more.</li>
      <li>It can't keep up if prices rise faster than the rate.</li>
      <li>It can't be cashed in early without a cost.</li>
      <li>It is not FDIC insured. The guarantee comes from the insurer.</li>
    </ul>
  </div>
</div>

<h2>Before you buy one</h2>
<ol class="steps">
  <li><b>Check the insurer's financial strength rating.</b> A higher rate from a weaker company is not the same product.</li>
  <li><b>Ask what happens at the end of the term.</b> Many contracts renew on their own at a new rate unless you act within a short window.</li>
  <li><b>Ask how much you can take out each year without a charge.</b></li>
</ol>
`,
    next: ["/annuities/fixed-indexed/", "Read about fixed indexed annuities", "See the kind that ties your interest to the market instead of a set rate."],
    sources: [SRC.finra, SRC.p575],
  },

  {
    slug: "annuities/fixed-indexed",
    title: "Fixed indexed annuity: market-linked interest with limits",
    nav: "Fixed indexed",
    description: "A fixed indexed annuity credits interest tied to an index, with a cap and a floor. How the crediting works, what one review found they paid from 2011 through 2020, and the long surrender periods.",
    lead: "A fixed indexed annuity, or FIA, credits interest based on how a market index did, such as the S&P 500. You don't own the index or any stock. The insurer uses the index only as a measuring stick, and it limits how much of the gain you get.",
    body: `
<h2>Three terms decide what you earn</h2>
<ul>
  <li><b>Floor.</b> The least you can be credited in a year. It is usually 0%. If the index falls, you are credited nothing and you don't lose interest already earned.</li>
  <li><b>Cap.</b> The most you can be credited in a year. If the cap is 8% and the index rises more than that, you are credited 8%.</li>
  <li><b>Participation rate.</b> The share of the index gain that counts. A 50% participation rate credits half of the gain.</li>
</ul>
<p>Most contracts measure the index without dividends, so the gain being measured is smaller than what a stock investor earned. The insurer can also reset the cap and participation rate each year, within limits written in the contract.</p>

<h2>The cap is not what people have earned</h2>
<div class="bars" role="img" aria-label="2026 one-year S&P 500 caps ranged from roughly 8 to 12 percent. One review found the average rate actually credited on fixed indexed annuities from 2011 through 2020 was about 3.23 percent.">
  <div><div class="bar-l"><span>S&amp;P 500 one-year cap, high end, 2026</span><b>12%</b></div><div class="bar"><i style="width:100%"></i></div></div>
  <div><div class="bar-l"><span>S&amp;P 500 one-year cap, low end, 2026</span><b>8%</b></div><div class="bar"><i style="width:67%"></i></div></div>
  <div><div class="bar-l"><span>Average rate actually credited, 2011 through 2020</span><b>3.23%</b></div><div class="bar"><i style="width:27%"></i></div></div>
</div>
<p class="small">Caps of roughly <mark>8% to 12%</mark> are 2026 figures. One review of industry data found the average credited rate from 2011 through 2020 was about <mark>3.23%</mark>. Caps were lower in those years, so this is not a forecast.</p>
<p>The cap is the best possible year. The average includes the flat and down years that are credited 0%. The insurer can also lower the cap each year, down to a minimum written in the contract. Ask for that minimum.</p>

<h2>Fees and the surrender period</h2>
<p>The base contract often has no stated yearly fee. The cost is the cap and the participation rate. An income rider, which is an add-on that guarantees lifetime withdrawals, charges a yearly fee taken from your account value.</p>
<p>Surrender periods are long. Many run seven to ten years, and some run longer. Leaving early costs a surrender charge.</p>
<p><a href="/annuities/real-example/">See the figures from a real contract</a>. It shows what leaving in year two would cost in dollars.</p>

<div class="pc">
  <div>
    <h2>When it fits</h2>
    <ul class="pros">
      <li>You want protection from market losses and accept modest growth in exchange.</li>
      <li>You can leave the money alone for the whole surrender period.</li>
    </ul>
  </div>
  <div>
    <h2>What it can't do</h2>
    <ul class="cons">
      <li>It can't match the stock market. The cap and the missing dividends see to that.</li>
      <li>It can't promise any credit above the floor.</li>
      <li>It can't be left early without a cost.</li>
    </ul>
  </div>
</div>
`,
    next: ["/annuities/variable/", "Read about variable annuities", "See the kind that is invested in the market and can lose value."],
    sources: [SRC.finra, SRC.ria, SRC.p575],
  },

  {
    slug: "annuities/variable",
    title: "Variable annuity: invested, with several layers of fees",
    nav: "Variable",
    description: "A variable annuity invests in fund-like subaccounts and can lose value. The layers of fees the SEC describes, surrender charges, and when it fits.",
    lead: "A variable annuity puts your money into subaccounts, which work like mutual funds held inside the contract. The value goes up and down with the market. It can lose money. Of the five kinds, it usually has the most layers of fees.",
    body: `
<h2>The layers of fees</h2>
<p>The SEC gives these examples:</p>
<table class="cmp">
  <thead><tr><th>Fee</th><th>Example size, per the SEC</th></tr></thead>
  <tbody>
    <tr><td>Base contract fee, also called the mortality and expense charge</td><td>For example, <mark>1.25%</mark> a year</td></tr>
    <tr><td>Administration fee</td><td>Around <mark>0.15%</mark> a year</td></tr>
    <tr><td>Fund fees for each subaccount</td><td>Varies by fund</td></tr>
    <tr><td>Optional riders, such as a guaranteed income or a larger death benefit</td><td>Extra, charged yearly</td></tr>
  </tbody>
</table>
<p>These are charged every year on your whole balance, in good years and bad. The contract's prospectus lists every fee. Add them up before you compare it with anything else.</p>

<h2>The surrender period</h2>
<p>Take money out in the early years and you usually pay a surrender charge. An older SEC guide used this example: <mark>7%</mark> in the first year, stepping down by one point each year after. Many contracts let you take out a portion each year without the charge.</p>

<div class="pc">
  <div>
    <h2>When it fits</h2>
    <ul class="pros">
      <li>You have already filled your 401(k) and IRA for the year and want more tax-deferred growth. The 2026 limits are $24,500 for a 401(k) and $7,500 for an IRA if you are under 50. They are higher at 50 and older.</li>
      <li>You want market growth and are willing to pay for a guaranteed income rider.</li>
      <li>You will hold it for a long time. The SEC says tax deferral outweighs the costs only as a long-term investment.</li>
    </ul>
  </div>
  <div>
    <h2>What it can't do</h2>
    <ul class="cons">
      <li>It can't protect your balance from market losses, unless you pay for a rider that does.</li>
      <li>It can't turn gains into capital gains. Gains come out as ordinary income.</li>
      <li>It can't add a tax benefit inside an IRA.</li>
      <li>It can't be left early without a cost.</li>
    </ul>
  </div>
</div>

<div class="note warn">
  <b>Rollover money and variable annuities</b>
  <p>The main reason to accept a variable annuity's fees is tax deferral. Money in an IRA already has it. Inside an IRA you pay the fees and get no added tax benefit.</p>
</div>
`,
    next: ["/annuities/spia/", "Read about the SPIA", "See the kind built for income instead of growth."],
    sources: [SRC.secVa, SRC.finra, SRC.n2567],
  },

  {
    slug: "annuities/spia",
    title: "SPIA: income that starts now",
    nav: "SPIA",
    description: "A single premium immediate annuity trades a lump sum for a monthly check that starts within a year. What $100,000 buys at 65, and what you give up.",
    lead: "SPIA stands for single premium immediate annuity. You give an insurer one lump sum. Within a year it starts sending you a check every month, for the rest of your life or for a set number of years. It is a pension you buy.",
    body: `
<h2>What $100,000 buys</h2>
<div class="bars" role="img" aria-label="A $100,000 SPIA bought at age 65 paid a man roughly $650 to $706 a month in 2026.">
  <div><div class="bar-l"><span>Monthly income, low quote</span><b>$650</b></div><div class="bar"><i style="width:92%"></i></div></div>
  <div><div class="bar-l"><span>Monthly income, high quote</span><b>$706</b></div><div class="bar"><i style="width:100%"></i></div></div>
</div>
<p class="small">A <mark>$100,000</mark> SPIA bought at 65 pays a man roughly <mark>$650 to $706 a month</mark> for life. 2026 quotes. Women are quoted a little less because they live longer on average.</p>
<p>The gap between the low and high quote is real money every month for life. Insurers price the same contract differently, so get several quotes.</p>

<h2>Fees and the surrender period</h2>
<p>There is no yearly fee and no surrender period, because there is no account to surrender. The insurer's costs and the agent's commission are already inside the payment you are quoted.</p>
<p>That is also the catch. Once you buy, the lump sum is gone. After a short free-look period set by your state, you can't change your mind and take it back.</p>

<h2>Choices that change the payment</h2>
<ul>
  <li><b>Life only.</b> The highest payment. It stops when you die, even if that is next year.</li>
  <li><b>Life with a guaranteed period.</b> If you die early, payments continue to your beneficiary for the rest of that period. The payment is lower.</li>
  <li><b>Joint life.</b> Pays as long as either spouse is alive. The payment is lower.</li>
</ul>

<div class="pc">
  <div>
    <h2>When it fits</h2>
    <ul class="pros">
      <li>You are at or near retirement and your fixed bills are more than Social Security and any pension will cover.</li>
      <li>You are in good health and worry about running out of money in your 80s or 90s.</li>
    </ul>
  </div>
  <div>
    <h2>What it can't do</h2>
    <ul class="cons">
      <li>It can't give the lump sum back.</li>
      <li>It can't keep up with rising prices. The payment is fixed unless you buy an inflation adjustment, which lowers the starting amount.</li>
      <li>It can't grow. There is no balance.</li>
      <li>It rarely makes sense while you are still working and decades from retirement.</li>
    </ul>
  </div>
</div>
`,
    next: ["/annuities/dia/", "Read about the DIA and QLAC", "See what changes when the income starts years from now."],
    sources: [SRC.finra, SRC.p575],
  },

  {
    slug: "annuities/dia",
    title: "DIA and QLAC: income that starts later",
    nav: "DIA and QLAC",
    description: "A deferred income annuity trades a lump sum now for a monthly check that starts years later. How a QLAC works inside an IRA, and the 2026 limit.",
    lead: "DIA stands for deferred income annuity. You give an insurer a lump sum today. The monthly checks start on a date you pick, years from now. Because the insurer holds the money longer, each dollar buys more income than a SPIA would.",
    body: `
<h2>What you are buying</h2>
<p>A DIA is insurance against living a very long time. You pay now so that a check is waiting at 75, 80 or 85, no matter what happened to the rest of your savings.</p>
<p>Like a SPIA, it has no yearly fee and no account balance. Most contracts can't be cashed in at all once the purchase is final. If you die before the start date, your beneficiary gets something only if you chose a death benefit when you bought. Adding one lowers the income.</p>

<h2>QLAC: a DIA bought with IRA or plan money</h2>
<p>QLAC stands for qualifying longevity annuity contract. It is a DIA that meets IRS rules, bought with money from a traditional IRA or an employer plan.</p>
<p>The reason it exists is RMDs. An RMD, or required minimum distribution, is the amount the IRS makes you take out of pre-tax retirement accounts each year once you reach age 73, under 2026 rules. Money you put in a QLAC is left out of that calculation until the income starts.</p>
<table class="cmp">
  <thead><tr><th>QLAC rule</th><th>Detail</th></tr></thead>
  <tbody>
    <tr><td>Most you can put in</td><td><mark>$210,000</mark> in 2026</td></tr>
    <tr><td>Latest the income can start</td><td>The month after you turn <mark>85</mark></td></tr>
    <tr><td>Cash value</td><td>None. You can't surrender it for a lump sum.</td></tr>
    <tr><td>Roth IRA money</td><td>Not allowed</td></tr>
  </tbody>
</table>

<div class="pc">
  <div>
    <h2>When it fits</h2>
    <ul class="pros">
      <li>You are close to retirement, have enough to live on for the next ten to twenty years, and want a guaranteed check after that.</li>
      <li>You have a large pre-tax balance and want to lower your RMDs in your 70s.</li>
    </ul>
  </div>
  <div>
    <h2>What it can't do</h2>
    <ul class="cons">
      <li>It can't be undone. The money is locked up until the start date.</li>
      <li>It can't keep up with rising prices unless you pay for that feature.</li>
      <li>It can't pay you anything if you die early with no death benefit.</li>
      <li>It is rarely the right tool for someone decades from retirement.</li>
    </ul>
  </div>
</div>
`,
    next: ["/annuities/inside-an-ira/", "Read: an annuity inside an IRA adds no extra tax deferral", "This matters most if your money is coming from an old 401(k) or IRA."],
    sources: [SRC.qlac, SRC.n2567, SRC.finra, SRC.p590b],
  },

  {
    slug: "annuities/inside-an-ira",
    title: "An annuity inside an IRA adds no extra tax deferral",
    nav: "Inside an IRA",
    description: "Rollover money is already tax-deferred. Buying an annuity with it adds no tax benefit. What to judge the annuity on instead.",
    lead: "Tax deferral means you pay no tax on growth until you take the money out. An IRA already does that. So does an annuity. Put an annuity inside an IRA and you get the benefit once, not twice.",
    body: `
<h2>What the SEC says</h2>
<p>The SEC puts it plainly: if you buy a variable annuity through a tax-advantaged plan such as an IRA or 401(k), you get no additional tax advantage from the annuity. The same logic holds for every kind of annuity.</p>
<p>This matters because tax deferral is often the first benefit listed in a sales pitch. For rollover money, cross it off. You have it either way.</p>

<h2>What is left to judge it on</h2>
<p>That leaves the guarantees. They are the only reason to hold an annuity in an IRA.</p>
<table class="cmp">
  <thead><tr><th>Guarantee</th><th>Kind that offers it</th></tr></thead>
  <tbody>
    <tr><td>A fixed rate for a set term</td><td><a href="/annuities/myga/">MYGA</a></td></tr>
    <tr><td>No loss from a market drop, if you stay to the end of the term. Rider fees, surrender charges and market value adjustments can still lower the value.</td><td><a href="/annuities/myga/">MYGA</a>, <a href="/annuities/fixed-indexed/">fixed indexed</a></td></tr>
    <tr><td>Income for life</td><td><a href="/annuities/spia/">SPIA</a>, <a href="/annuities/dia/">DIA</a>, or an income rider</td></tr>
  </tbody>
</table>
<p>Ask three questions. Do I want this guarantee? What does it cost me in fees, caps or lost growth? How many years is my money locked up?</p>

<h2>Two traps specific to IRAs</h2>
<ul class="cons">
  <li><b>RMDs still apply.</b> An RMD is the yearly withdrawal the IRS requires from pre-tax accounts once you reach age 73, under 2026 rules. An annuity in an IRA does not excuse you, with the limited exception of a QLAC. Make sure the contract lets you take RMDs without a surrender charge.</li>
  <li><b>The surrender period can outlast your plans.</b> If you need the money during the surrender period, you pay the charge plus income tax. You may also owe the 10% extra tax if you are under 59&frac12;. There are exceptions, such as some first-home and medical costs.</li>
</ul>

<div class="note">
  <b>Rule of thumb</b>
  <p>For IRA money, compare the annuity with a plain investment in the same IRA. If the guarantee is not worth the cost and the lock-up to you, the plain investment costs less. The tax treatment is identical.</p>
</div>
`,
    next: ["/annuities/real-example/", "See a real contract", "Real figures from one statement. See what leaving early would cost."],
    sources: [SRC.secVa, SRC.qlac, SRC.n2567, SRC.p590b],
  },
];
