// Rollover rules. One rule per page.

const SRC = {
  roll: ["IRS, Rollovers of retirement plan and IRA distributions", "https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions"],
  n2613: ["IRS Notice 2026-13, Safe harbor explanations for eligible rollover distributions", "https://www.irs.gov/pub/irs-drop/n-26-13.pdf"],
  term: ["IRS, Retirement topics: Termination of employment", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-termination-of-employment"],
  p560: ["IRS Publication 560, involuntary cash-out and automatic rollover rules", "https://www.irs.gov/pub/irs-pdf/p560.pdf"],
  p575: ["IRS Publication 575, Pension and Annuity Income", "https://www.irs.gov/publications/p575"],
  p590b: ["IRS Publication 590-B, Distributions from IRAs", "https://www.irs.gov/publications/p590b"],
  p590a: ["IRS Publication 590-A, Contributions to IRAs (rollover rules)", "https://www.irs.gov/publications/p590a"],
  early: ["IRS, Exceptions to tax on early distributions (the IRS now marks this page as archived)", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions"],
  chart: ["IRS Rollover Chart", "https://www.irs.gov/pub/irs-tege/rollover_chart.pdf"],
  rp2046: ["IRS Revenue Procedure 2020-46, self-certification for a late rollover", "https://www.irs.gov/pub/irs-drop/rp-20-46.pdf"],
  rmd: ["IRS, Required minimum distributions FAQs", "https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs"],
  tc412: ["IRS Topic no. 412, Lump-sum distributions", "https://www.irs.gov/taxtopics/tc412"],
  gfund: ["TSP, G Fund", "https://www.tsp.gov/g-fund/"],
  tspbk08: ["TSP, Summary of the Thrift Savings Plan (moving money into the TSP)", "https://www.tsp.gov/publications/tspbk08.pdf"],
  tspw: ["TSP, Withdrawals in retirement", "https://www.tsp.gov/withdrawals-in-retirement/"],
  dol: ["Department of Labor, Retirement Savings Lost and Found Database", "https://lostandfound.dol.gov/"],
};

export default [
  {
    slug: "rollovers/direct-vs-indirect",
    title: "Direct vs. indirect rollover",
    nav: "Direct vs. indirect",
    description: "A direct rollover sends the money straight to the new account with nothing withheld. An indirect rollover pays you first, with 20% held back and a 60-day clock.",
    lead: "There are two ways to move retirement money. In a direct rollover the money goes from the old account to the new one and never passes through you. In an indirect rollover it is paid to you first. The first way has no withholding and no deadline. The second has two traps.",
    body: `
<h2>Direct rollover</h2>
<div class="flow" role="img" aria-label="Direct rollover: the old plan sends the money to the new account. It never passes through you. Nothing is withheld.">
  <div class="flow-box">Old plan</div>
  <div class="flow-arrow"><span>Paid to the new account, for your benefit</span></div>
  <div class="flow-box">New plan or IRA</div>
</div>
<p>The old plan sends the money to the new plan or IRA. Sometimes it mails you a check instead. If the check is made out to the new company "FBO" you, which means "for the benefit of", it still counts as direct. You forward it.</p>
<p><mark>Nothing is withheld.</mark> Nothing is taxed when pre-tax money goes to a traditional IRA or a new plan. Moving pre-tax money into a Roth IRA is taxed.</p>

<h2>Indirect rollover</h2>
<p>The plan pays you. The check has your name on it, or the money lands in your bank account. Two things follow.</p>
<ul class="cons">
  <li>An employer plan must hold back <mark>20%</mark> for federal income tax. You receive only 80%.</li>
  <li>You have <mark>60 days</mark> to deposit the full amount, including the 20% you never received, into a plan or IRA.</li>
</ul>
<p>Whatever you don't deposit in time is a withdrawal. It is taxed as income, and the 10% extra tax can apply if you are under 59&frac12;.</p>

<table class="cmp">
  <thead><tr><td></td><th>Direct</th><th>Indirect</th></tr></thead>
  <tbody>
    <tr><td>Who the check is made out to</td><td>The new company</td><td>You</td></tr>
    <tr><td>Tax held back by an employer plan</td><td>None</td><td>20%</td></tr>
    <tr><td>Deadline</td><td>None</td><td>60 days</td></tr>
    <tr><td>Limit on how often</td><td>None</td><td>Once per 12 months between IRAs</td></tr>
  </tbody>
</table>

<h2>How to get the direct kind</h2>
<ol class="steps">
  <li>Open the new account first, so there is somewhere for the money to go.</li>
  <li>Call the old plan and say "direct rollover". Give them the new company's name and your account number.</li>
  <li>If a check arrives, read who it is payable to before you do anything with it.</li>
</ol>
`,
    next: ["/rollovers/20-percent-withholding/", "Read: The 20% withholding trap", "See what the held-back 20% costs if the check comes to you."],
    sources: [SRC.roll, SRC.n2613, SRC.term],
  },

  {
    slug: "rollovers/20-percent-withholding",
    title: "The 20% withholding trap",
    nav: "20% withholding",
    description: "When an employer plan pays a rollover to you, it must hold back 20%. To avoid tax you have to replace that 20% from your own pocket within 60 days.",
    lead: "If an employer plan pays your balance to you instead of to your new account, the law makes it keep 20% for federal income tax. That is true even if you plan to roll over every dollar.",
    body: `
<h2>The IRS's own example</h2>
<p>You take <mark>$10,000</mark> from an old 401(k), paid to you.</p>
<figure class="fig">
  <div class="stack" role="img" aria-label="A $10,000 payment from an employer plan made out to you. You receive $8,000. The plan sends $2,000 to the IRS.">
    <div class="seg s-keep" style="flex:8"><b>$8,000</b><span>paid to you</span></div>
    <div class="seg s-tax" style="flex:2"><b>$2,000</b></div>
  </div>
  <ul class="legend">
    <li><i class="k s-keep"></i><b>$8,000</b> arrives in your hands</li>
    <li><i class="k s-tax"></i><b>$2,000</b> held back by the plan and sent to the IRS</li>
  </ul>
  <figcaption>IRS example. Federal rules in effect for 2026.</figcaption>
</figure>

<p>To owe no tax, you have to put the full $10,000 into an IRA or plan within 60 days. You only received $8,000. The other <mark>$2,000</mark> has to come from your own savings.</p>

<table class="cmp">
  <thead><tr><th>What you deposit in 60 days</th><th>What happens</th></tr></thead>
  <tbody>
    <tr><td>$10,000, using $2,000 of your own</td><td>No tax on the rollover. The $2,000 held back counts as tax you already paid when you file. You get it back if you owe nothing else.</td></tr>
    <tr><td>$8,000</td><td>The missing $2,000 is taxed as income. If you are under 59&frac12;, the 10% extra tax can apply to it too.</td></tr>
    <tr><td>Nothing</td><td>All $10,000 is a taxable withdrawal. The 10% extra tax can apply if you are under 59&frac12;.</td></tr>
  </tbody>
</table>

<h2>How to avoid it</h2>
<p>Ask for a <a href="/rollovers/direct-vs-indirect/">direct rollover</a>. When the money goes straight to the new plan or IRA, the plan holds back nothing.</p>

<div class="note">
  <b>IRAs work differently</b>
  <p>The 20% rule applies to employer plans such as 401(k)s, 403(b)s and the TSP. When you take money from an IRA, the default withholding is 10% and you can turn it off.</p>
</div>
`,
    next: ["/rollovers/60-day-rule/", "Read: The 60-day rule", "The other half of the trap is the deadline."],
    sources: [SRC.roll, SRC.n2613, SRC.p575],
  },

  {
    slug: "rollovers/60-day-rule",
    title: "The 60-day rule",
    nav: "60-day rule",
    description: "If retirement money is paid to you, you have 60 days from the day you receive it to deposit it into a plan or IRA. Miss it and the money is taxed.",
    lead: "When retirement money is paid to you, a clock starts. You have 60 days to put it into another plan or IRA. After that, it counts as a withdrawal.",
    body: `
<h2>How the clock works</h2>
<ul>
  <li>It starts the day you <mark>receive</mark> the money, not the day the check was written.</li>
  <li>It is <mark>60 days</mark>, not two months.</li>
  <li>The deposit has to be in the new account by day 60. Don't count on the postmark.</li>
</ul>
<p>Whatever is not deposited in time is taxed as income for that year. If you are under 59&frac12;, the 10% extra tax can apply as well.</p>

<h2>If you already missed it</h2>
<p>The IRS can waive the deadline when the delay was outside your control. For a set list of reasons, you don't have to ask first. You sign a letter, called a self-certification, and give it to the company receiving the money. The reasons on the list include:</p>
<ul>
  <li>The financial company made an error.</li>
  <li>The check was misplaced and never cashed.</li>
  <li>You or a family member was seriously ill, or a family member died.</li>
  <li>Your home was severely damaged.</li>
  <li>The post office made an error.</li>
  <li>The money was sent to a state unclaimed property fund.</li>
</ul>
<p>You have to make the deposit as soon as the reason no longer stops you. Within 30 days counts. You can't use the letter if the IRS already said no. The IRS can still review it later. "I forgot" is not on the list.</p>

<div class="note">
  <b>Loan balances get more time</b>
  <p>If you left a job with an unpaid 401(k) loan, the plan usually subtracts it from your balance. That amount counts as paid to you. You have until your tax filing deadline for that year, including extensions, to deposit the same amount into an IRA with your own money. This longer deadline applies when the loan is subtracted because you left the job or the plan ended.</p>
</div>

<h2>How to never deal with this rule</h2>
<p>Use a <a href="/rollovers/direct-vs-indirect/">direct rollover</a>. Money that goes straight from one account to another has no 60-day clock.</p>
`,
    next: ["/rollovers/one-per-12-months/", "Read: One IRA-to-IRA rollover per 12 months", "There is a limit on how often you can use the 60-day method."],
    sources: [SRC.roll, SRC.rp2046, SRC.p575],
  },

  {
    slug: "rollovers/one-per-12-months",
    title: "One IRA-to-IRA rollover per 12 months",
    nav: "One per 12 months",
    description: "You can do only one 60-day rollover between IRAs in any 12-month period, counting all your IRAs together. Direct transfers are not limited.",
    lead: "If you take money out of an IRA and put it into an IRA within 60 days, you can't do that again for 12 months. The limit counts every IRA you own as one.",
    body: `
<h2>What the limit covers</h2>
<p>It covers one kind of move only: money paid to you from an IRA, then deposited by you into the same IRA or another one. You get <mark>one of those in any 12-month period</mark>.</p>
<p>All your IRAs are counted together. Traditional, Roth, SEP and SIMPLE IRAs are treated as a single IRA for this rule. The 12 months run from the day you received the first payment. It is not a calendar year.</p>

<h2>What it does not cover</h2>
<table class="cmp">
  <thead><tr><th>Type of move</th><th>Limited?</th></tr></thead>
  <tbody>
    <tr><td>IRA company sends money directly to another IRA company</td><td>No</td></tr>
    <tr><td>401(k), 403(b), 457(b) or TSP to an IRA</td><td>No</td></tr>
    <tr><td>IRA to an employer plan</td><td>No</td></tr>
    <tr><td>Plan to plan</td><td>No</td></tr>
    <tr><td>Traditional IRA to Roth IRA, called a conversion</td><td>No</td></tr>
    <tr><td>IRA paid to you, then deposited into an IRA</td><td>Yes, once per 12 months</td></tr>
  </tbody>
</table>

<h2>What happens if you do a second one</h2>
<p>The second payment can't be rolled over. It is a taxable withdrawal, and the 10% extra tax can apply if you are under 59&frac12;. If you deposit it into an IRA anyway, it counts as an excess contribution, which is taxed at 6% for each year it stays there.</p>

<h2>How to stay clear of it</h2>
<p>When you move an IRA from one company to another, ask the new company to request a <mark>direct transfer</mark>. The money goes company to company. That is not a rollover under this rule, and you can do it as often as you like.</p>
`,
    next: ["/rollovers/rmds/", "Read: RMDs can't be rolled over", "One more kind of payment that can't go back in."],
    sources: [SRC.roll, SRC.chart, SRC.p590a],
  },

  {
    slug: "rollovers/rmds",
    title: "RMDs can't be rolled over",
    nav: "RMDs",
    description: "A required minimum distribution has to come out and be taxed. It can't be rolled into another plan or IRA. What that means when you move an account.",
    lead: "An RMD is a required minimum distribution. It is the amount the law makes you take out of pre-tax retirement accounts each year once you reach a certain age. That money has to come out and be taxed. It can't be moved into another retirement account.",
    body: `
<h2>Who this affects</h2>
<p>In 2026, RMDs start with the year you reach <mark>age 73</mark>. For people born in 1960 or later, the age is 75. If you are younger than that and the account is your own, this rule doesn't touch you yet. Two groups need to know it now:</p>
<ul>
  <li>People 73 or older who are moving an account.</li>
  <li>People with an <a href="/accounts/inherited-ira/">inherited IRA</a>, who can owe RMDs at any age.</li>
</ul>

<h2>The rule</h2>
<p>In a year when an RMD is due, the first money out of the account counts as the RMD. So the RMD has to be taken <mark>before</mark> the rest can be rolled over.</p>

<h2>What goes wrong</h2>
<p>Someone who owes an RMD rolls the whole balance into an IRA. The RMD went in with it. That part was never allowed to be rolled over, so it is treated as an excess contribution. An excess contribution is taxed at <mark>6% for each year</mark> it stays in the account. The RMD is still taxable income on top of that.</p>

<h2>How to do it right</h2>
<ol class="steps">
  <li>Ask the old plan or IRA company for this year's RMD amount.</li>
  <li>Take that amount as a payment to you. It is taxed as income.</li>
  <li>Then ask for a direct rollover of the rest.</li>
</ol>
<p>Most plans do this in order for you. Ask, so you know it happened.</p>

<div class="note">
  <b>Still working past 73?</b>
  <p>Many employer plans let you wait on RMDs from that employer's plan until you retire. This does not apply if you own more than 5% of the company. IRAs don't have that option. Rolling a current plan into an IRA can start RMDs sooner.</p>
</div>
`,
    next: ["/rollovers/rule-of-55/", "Read: The Rule of 55", "A rule that lets some people take money early without the 10% extra tax."],
    sources: [SRC.rmd, SRC.p590b, SRC.n2613],
  },

  {
    slug: "rollovers/rule-of-55",
    title: "The Rule of 55",
    nav: "Rule of 55",
    description: "If you leave a job in or after the year you turn 55, you can take money from that employer's plan without the 10% extra tax. Rolling it to an IRA ends that.",
    lead: "Most withdrawals before age 59&frac12; cost an extra 10% in tax. The Rule of 55 is an exception. If you leave a job in or after the year you turn 55, money you take from that employer's plan skips the 10%.",
    body: `
<h2>What you need</h2>
<ul>
  <li>You left the job in the calendar year you turned <mark>55</mark>, or later. It doesn't matter whether you quit, were laid off or retired.</li>
  <li>The money is in the plan of the employer you just left.</li>
  <li>The plan lets former employees take withdrawals. Some only allow the whole balance at once.</li>
</ul>
<p>For public safety workers in a government plan, such as police, firefighters, corrections officers and some federal officers, the test is <mark>age 50</mark> or 25 years of service in the plan, whichever comes first. Private-sector firefighters get the same rule.</p>
<p>Income tax still applies. The rule only removes the extra 10%.</p>

<h2>Where it does not work</h2>
<ul class="cons">
  <li><b>IRAs.</b> The rule doesn't exist for IRAs. Once plan money is rolled into an IRA, the 10% applies again until <mark>59&frac12;</mark>, unless another exception fits.</li>
  <li><b>Plans from earlier jobs.</b> A 401(k) from a job you left at 48 doesn't qualify, even if you are 56 now.</li>
  <li><b>Leaving too early.</b> If you left at 54 and turned 55 the next year, the rule doesn't apply to that plan.</li>
</ul>

<h2>An example</h2>
<p>You are 56 and just left a job. You have $200,000 in that employer's 401(k) and may need some of it before 59&frac12;. If you leave it in the plan, you can take withdrawals with income tax only. If you roll all of it into an IRA, a withdrawal before 59&frac12; costs the extra 10% unless another exception fits. The balance here is only an example.</p>

<h2>How to keep the option open</h2>
<ol class="steps">
  <li>Ask the plan whether former employees can take partial withdrawals.</li>
  <li>One choice is to leave in the plan what you may need before 59&frac12; and roll the rest to an IRA.</li>
  <li>If you are still working and have older 401(k)s, your current plan may accept them as a roll-in. If you later leave that job in or after the year you turn 55, the rule is generally read to cover the combined balance. Ask the plan.</li>
</ol>
`,
    next: ["/rollovers/nua/", "Read: Company stock and NUA", "Another plan-only tax break that a rollover can erase."],
    sources: [SRC.early, SRC.term, SRC.n2613],
  },

  {
    slug: "rollovers/nua",
    title: "Company stock and NUA",
    nav: "Company stock (NUA)",
    description: "If your old 401(k) holds your employer's stock, a rule called NUA can tax its growth at capital gains rates. Rolling the stock into an IRA gives that up.",
    lead: "NUA stands for net unrealized appreciation. It is the growth in your employer's stock while it sat inside the plan. A special rule lets that growth be taxed at long-term capital gains rates, which are usually lower than regular income tax rates. You only get it if you don't roll the stock over.",
    body: `
<h2>How it works</h2>
<ol class="steps">
  <li>After you leave the job or reach 59&frac12;, you take your <mark>whole balance</mark> out within one calendar year. That means every plan of the same kind at that employer. This is called a lump-sum distribution.</li>
  <li>The company stock is moved as shares, not sold, into a regular taxable brokerage account.</li>
  <li>The rest of the account can be rolled into an IRA as usual.</li>
</ol>

<h2>How it is taxed</h2>
<table class="cmp">
  <thead><tr><th>Part of the stock's value</th><th>Tax</th></tr></thead>
  <tbody>
    <tr><td>Cost basis, which is what the plan paid for the shares</td><td>Regular income tax, in the year the shares come out</td></tr>
    <tr><td>NUA, which is the growth inside the plan</td><td>Long-term capital gains rate, when you sell</td></tr>
    <tr><td>Growth after the shares leave the plan</td><td>Capital gains, long or short term by how long you held them after</td></tr>
  </tbody>
</table>
<p>If you are under 59&frac12;, the 10% extra tax can apply to the cost basis unless an exception such as the <a href="/rollovers/rule-of-55/">Rule of 55</a> covers you.</p>

<h2>What ends the option</h2>
<div class="note warn">
  <b>Rolling the stock into an IRA</b>
  <p>Once the shares go into an IRA, NUA is gone. Everything that later comes out of the IRA is taxed as regular income. It can't be undone.</p>
</div>

<h2>When it is worth a look</h2>
<p>NUA helps most when the stock has grown a lot, so the cost basis is a <mark>small part</mark> of today's value. If the basis is most of the value, you pay regular income tax on most of it right away and gain little.</p>
<p>It also leaves you holding a large amount of one company's stock, which is a risk of its own.</p>

<h2>Before you roll anything</h2>
<p>Ask the plan two questions. Do I hold employer stock? What is its cost basis? Then have a tax professional run the numbers before you sign a rollover form. This rule has strict steps, and a mistake can't be reversed.</p>
`,
    next: ["/rollovers/tsp-g-fund/", "Read: Losing the TSP G Fund", "A federal plan feature you can't get anywhere else."],
    sources: [SRC.p575, SRC.tc412, SRC.n2613],
  },

  {
    slug: "rollovers/tsp-g-fund",
    title: "Losing the TSP G Fund",
    nav: "TSP G Fund",
    description: "The G Fund exists only inside the Thrift Savings Plan. If you withdraw your entire TSP balance, you can't move money back in. How to keep access.",
    lead: "The TSP is the Thrift Savings Plan, the retirement plan for federal employees and service members. One of its funds, the G Fund, can't be bought anywhere else. If you empty your TSP account, you lose access to it.",
    body: `
<h2>What the G Fund is</h2>
<p>The G Fund holds U.S. Treasury securities issued only to the TSP. The government guarantees the principal and the interest. Its value does not go down. Only the interest rate changes.</p>
<p>The TSP says payment of principal and interest is guaranteed by the U.S. government, with <mark>no risk to principal</mark>. Its one stated risk is inflation. Over time it may not grow as fast as prices rise.</p>

<h2>Why you can't get it back</h2>
<p>An IRA can hold bond funds and money market funds. It can't hold the G Fund. And the TSP has this rule: you can roll money into the TSP only if you have an open account with a balance. Once you take a total distribution, your balance is <mark>$0</mark> and the account is closed to new money.</p>

<h2>What you can do instead</h2>
<ul class="pros">
  <li>Leave the account where it is. You can stay in the TSP after you separate if your vested balance is <mark>$200 or more</mark>.</li>
  <li>Roll out part and leave part. The part you leave keeps the account open.</li>
  <li>Move money in later. An open TSP account accepts pre-tax money from traditional IRAs and from employer plans such as 401(k)s.</li>
</ul>
<ul class="cons">
  <li>The TSP does not accept money from Roth IRAs.</li>
  <li>You can't make new contributions from a paycheck once you leave federal service.</li>
</ul>

<div class="note">
  <b>Being told to move your whole TSP?</b>
  <p>Ask what the new account offers that the TSP doesn't, and what it costs each year. Then compare that with what you give up. A partial rollover is allowed. It is not all or nothing.</p>
</div>
`,
    next: ["/accounts/tsp/", "Read the full TSP guide", "Everything else that changes when you leave federal service."],
    sources: [SRC.gfund, SRC.tspbk08, SRC.tspw],
  },

  {
    slug: "rollovers/457b-penalty-free",
    title: "The 457(b) penalty-free withdrawal",
    nav: "457(b) and the 10%",
    description: "Money in a governmental 457(b) can be withdrawn after you leave the job with no 10% extra tax at any age. Rolling it into an IRA or 401(k) ends that.",
    lead: "A governmental 457(b) is a retirement plan for state and local government workers. It has a feature no 401(k) or IRA has. After you leave the job, you can take money out at any age without the 10% extra tax.",
    body: `
<h2>The rule</h2>
<p>Withdrawals from 401(k)s, 403(b)s and IRAs before age 59&frac12; usually cost an <mark>extra 10%</mark> in tax. Withdrawals from a governmental 457(b) do not. It doesn't matter whether you are 35 or 58.</p>
<p>Income tax still applies to pre-tax money. Only the extra 10% is skipped.</p>

<h2>How people lose it</h2>
<p>They roll the 457(b) into an IRA or a 401(k). The IRS notice that plans hand out says it plainly: after that rollover, a later withdrawal before <mark>59&frac12;</mark> is subject to the 10% extra tax, unless another exception applies.</p>

<table class="cmp">
  <thead><tr><th>Where the money sits</th><th>Withdrawal before 59&frac12;</th></tr></thead>
  <tbody>
    <tr><td>Governmental 457(b), money you saved there</td><td>No 10% extra tax</td></tr>
    <tr><td>Rolled from the 457(b) into an IRA or 401(k)</td><td>10% extra tax applies, unless another exception fits</td></tr>
    <tr><td>Rolled into the 457(b) from a 401(k), 403(b) or IRA</td><td>10% extra tax still applies to that part</td></tr>
  </tbody>
</table>
<p>The last row matters too. Moving other accounts into a 457(b) does not clean them. The plan tracks rolled-in money separately, and it keeps the 10% rule.</p>

<h2>An example</h2>
<p>You are 45 and leave a city job with $60,000 in the 457(b). If you leave it there and need $10,000 at 50, you pay income tax on $10,000. If you had rolled it into an IRA first, the same withdrawal would also cost <mark>$1,000</mark> in extra tax. These amounts are only an example.</p>

<h2>Before you roll a 457(b)</h2>
<ul>
  <li>Ask yourself whether you might need any of this money before 59&frac12;.</li>
  <li>If yes, one choice is to leave that much in the 457(b) and roll over the rest.</li>
  <li>Confirm the plan is governmental. A 457(b) from a hospital or charity follows different rules. See <a href="/accounts/457b-non-governmental/">non-governmental 457(b)</a>.</li>
</ul>
`,
    next: ["/accounts/457b-governmental/", "Read the governmental 457(b) guide", "Your full set of options when you leave a state or local government job."],
    sources: [SRC.early, SRC.n2613, SRC.chart],
  },

  {
    slug: "rollovers/forced-out",
    title: "The $7,000 forced-out rule",
    nav: "Forced out under $7,000",
    description: "If you leave a job with $7,000 or less in the plan, the plan can move you out without asking. Small balances get a check. Larger ones go to an IRA the plan picks.",
    lead: "A plan doesn't have to keep small accounts for people who have left. If your vested balance is $7,000 or less, the plan can move the money out without your consent. What happens depends on the amount.",
    body: `
<h2>What the plan can do</h2>
<table class="cmp">
  <thead><tr><th>Your vested balance</th><th>What the plan can do</th></tr></thead>
  <tbody>
    <tr><td><mark>$1,000 or less</mark></td><td>Mail you a check, usually with 20% held back for federal tax</td></tr>
    <tr><td>More than $1,000, up to <mark>$7,000</mark></td><td>Roll it into an IRA that the plan picks, in your name</td></tr>
    <tr><td>More than $7,000</td><td>Usually nothing without your consent. Two exceptions: a plan may leave out money you rolled in when it counts the $7,000, and the rule stops at age 62 or the plan's retirement age.</td></tr>
  </tbody>
</table>
<p class="small">Federal limits in effect for 2026. The top limit rose from $5,000 to $7,000 in 2024. Plans may do this. Not every plan does. The plan has to send you a notice first.</p>

<h2>Why the automatic IRA is a problem</h2>
<ul class="cons">
  <li>You didn't choose the company. Many people never learn the account exists.</li>
  <li>By rule the money goes into an investment meant to protect the principal. That usually means a cash-type fund that earns little.</li>
  <li>The IRA company's fees come out of the balance. On a small account, fees can be larger than the interest.</li>
</ul>

<h2>If you got a check</h2>
<p>You have <a href="/rollovers/60-day-rule/">60 days</a> from the day you received it to deposit the money into an IRA or your new plan. To avoid tax on all of it, you have to add back the 20% that was held back.</p>

<h2>If you were moved to an IRA you didn't pick</h2>
<ol class="steps">
  <li>Call your old employer's plan administrator. Ask which company received the money and when.</li>
  <li>Contact that company and claim the account. Update your address.</li>
  <li>Ask your own IRA company, or your new plan, to request a direct transfer. Company to company, nothing is taxed.</li>
</ol>
<p>Can't reach the old employer? See <a href="/find-lost-accounts/">how to find a lost account</a>.</p>

<h2>How to avoid it</h2>
<p>When you leave a job with a small balance, choose where it goes before the plan does. A <a href="/rollovers/direct-vs-indirect/">direct rollover</a> to your new plan or your own IRA takes one phone call.</p>
`,
    next: ["/find-lost-accounts/", "Read: How to find a lost 401(k)", "If you think this already happened to you, start here."],
    sources: [SRC.p560, SRC.n2613, SRC.roll, SRC.dol],
  },
];
