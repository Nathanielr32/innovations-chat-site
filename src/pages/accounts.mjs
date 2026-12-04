// Account guides. One account type per page.

const SRC = {
  term: ["IRS, Retirement topics: Termination of employment", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-termination-of-employment"],
  roll: ["IRS, Rollovers of retirement plan and IRA distributions", "https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions"],
  n2613: ["IRS Notice 2026-13, Safe harbor explanations for eligible rollover distributions", "https://www.irs.gov/pub/irs-drop/n-26-13.pdf"],
  p560: ["IRS Publication 560, Retirement Plans for Small Business", "https://www.irs.gov/pub/irs-pdf/p560.pdf"],
  early: ["IRS, Exceptions to tax on early distributions (the IRS now marks this page as archived)", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions"],
  chart: ["IRS Rollover Chart", "https://www.irs.gov/pub/irs-tege/rollover_chart.pdf"],
  p4484: ["IRS Publication 4484, Plan Feature Comparison Chart (2021 edition)", "https://www.irs.gov/pub/irs-pdf/p4484.pdf"],
  p575: ["IRS Publication 575, Pension and Annuity Income", "https://www.irs.gov/publications/p575"],
  p590a: ["IRS Publication 590-A, Contributions to IRAs (rollover rules)", "https://www.irs.gov/publications/p590a"],
  p590b: ["IRS Publication 590-B, Distributions from IRAs (inherited IRAs)", "https://www.irs.gov/publications/p590b"],
  tspLeave: ["TSP, Changes in federal service: Leaving the federal government", "https://www.tsp.gov/changes-federal-service/"],
  tspWd: ["TSP, Withdrawals in retirement", "https://www.tsp.gov/withdrawals-in-retirement/"],
  tspBk08: ["TSP, Summary of the Thrift Savings Plan (moving money into the TSP)", "https://www.tsp.gov/publications/tspbk08.pdf"],
  tspBk26: ["TSP, Tax Rules about TSP Payments", "https://www.tsp.gov/publications/tspbk26.pdf"],
  tspBk04: ["TSP, Loans booklet (loans after separation)", "https://www.tsp.gov/publications/tspbk04.pdf"],
  pbgcLump: ["PBGC, Annuity or lump sum", "https://www.pbgc.gov/workers-retirees/learn/annuity-lump-sum"],
  pbgcOver: ["PBGC, Pension benefits overview", "https://www.pbgc.gov/workers-retirees/learn/pension-benefits-overview"],
  pbgcGloss: ["PBGC, Glossary (spousal consent, joint-and-survivor annuity)", "https://www.pbgc.gov/glossary"],
};

export default [
  {
    slug: "accounts/401k",
    title: "Old 401(k): what happens when you leave",
    nav: "401(k)",
    description: "What happens to a 401(k) when you leave the job, the four options, and the traps that are specific to 401(k) plans.",
    lead: "A 401(k) from a job you left is still yours. It stays invested in the old plan until you move it or take it out. The rules below are the same whether you quit, were laid off, or were fired.",
    body: `
<h2>What happens when you leave</h2>
<ul>
  <li>Contributions stop. You can't add to the old plan.</li>
  <li>Your own contributions are always yours. Employer money may follow a vesting schedule, which is the timetable for when it becomes yours. The unvested part is lost.</li>
  <li>If your balance is <mark>$7,000 or less</mark>, the plan can move you out without asking. See <a href="/rollovers/forced-out/">the forced-out rule</a>.</li>
  <li>A plan loan usually comes due. An unpaid loan is treated as a withdrawal.</li>
</ul>

<h2>Your options</h2>
<table class="cmp">
  <thead><tr><th>Option</th><th>Taxed now?</th></tr></thead>
  <tbody>
    <tr><td><a href="/just-left-a-job/leave-it/">Leave it in the old plan</a></td><td>No</td></tr>
    <tr><td><a href="/just-left-a-job/roll-to-new-plan/">Roll it into your new employer's plan</a></td><td>No</td></tr>
    <tr><td><a href="/just-left-a-job/roll-to-ira/">Roll it into an IRA</a></td><td>No</td></tr>
    <tr><td><a href="/just-left-a-job/cash-out/">Cash it out</a></td><td>Yes</td></tr>
  </tbody>
</table>
<p class="small">A rollover means moving retirement money from one account to another without paying tax on it.</p>

<h2>Traps specific to a 401(k)</h2>
<ul class="cons">
  <li><b>A check made out to you.</b> The plan must hold back <mark>20%</mark> for federal tax, and you have 60 days to put the full amount into an IRA or another plan. Ask for a <a href="/rollovers/direct-vs-indirect/">direct rollover</a> so this never comes up.</li>
  <li><b>Company stock.</b> Stock of your old employer inside the plan can qualify for a lower tax rate under a rule called <a href="/rollovers/nua/">NUA</a>. Rolling the stock into an IRA gives that up for good.</li>
  <li><b>Leaving at 55 or older.</b> The <a href="/rollovers/rule-of-55/">Rule of 55</a> lets you take money from this plan without the 10% extra tax. It does not follow the money into an IRA.</li>
  <li><b>Roth and pre-tax money in the same plan.</b> Roth 401(k) money goes to a Roth IRA or a Roth account in a new plan. Pre-tax money goes to a traditional IRA or a pre-tax plan account. Mixing them up creates a tax bill.</li>
  <li><b>Forgetting it exists.</b> Plans change providers and companies get bought. Keep a personal email and current address on file.</li>
</ul>

<div class="note">
  <b>For reference</b>
  <p>In 2026 an employee under 50 can put up to $24,500 into a 401(k). People 50 or older can put in more. The limit changes most years. A rollover does not count against it.</p>
</div>
`,
    next: ["/just-left-a-job/", "Compare the four options side by side", "See what each choice keeps and what it gives up."],
    sources: [SRC.term, SRC.roll, SRC.n2613, SRC.early],
  },

  {
    slug: "accounts/tsp",
    title: "Thrift Savings Plan (TSP): what happens when you separate",
    nav: "TSP",
    description: "What happens to your TSP when you leave federal service or the military, what you can still do with it, and what you lose if you move it.",
    lead: "The TSP is the retirement plan for federal employees and service members. When you separate, you can keep your account as long as it holds <mark>$200 or more</mark>. Nothing forces you to move it.",
    body: `
<h2>What happens when you separate</h2>
<ul>
  <li>You can't make new contributions from pay.</li>
  <li>You can still change how the money is invested.</li>
  <li>You can still move money in from other plans and traditional IRAs. This works only while your account has a balance. Roth IRAs can't be moved in.</li>
  <li>If your vested balance is under $200, the TSP pays it out to you automatically. You can't stay.</li>
  <li>An unpaid TSP loan has to be dealt with. If you don't pay it off or keep making payments by the TSP's deadline, the unpaid amount is treated as taxable income.</li>
</ul>

<h2>Your options</h2>
<ul>
  <li><b>Leave it in the TSP.</b> No tax. You keep the TSP funds and their low costs.</li>
  <li><b>Roll it into a new employer's plan</b> if that plan accepts rollovers. No tax as a direct rollover.</li>
  <li><b>Roll it into an IRA.</b> No tax as a direct rollover.</li>
  <li><b>Take it out.</b> Taxed as income. A one-time payment made to you has 20% held back for federal tax. Long-running installments and annuity payments use different withholding rules.</li>
</ul>
<p>You can also take part and leave the rest. After you separate, the TSP allows partial withdrawals, installments paid monthly, every three months or yearly, and a life annuity purchase.</p>

<h2>Traps specific to the TSP</h2>
<ul class="cons">
  <li><b>The G Fund stays behind.</b> The G Fund exists only inside the TSP. No IRA or 401(k) can hold it. See <a href="/rollovers/tsp-g-fund/">losing the G Fund</a>.</li>
  <li><b>Taking everything out closes the door.</b> Once your balance is $0, you can no longer move money into the TSP. Leaving a small balance keeps the account open.</li>
  <li><b>The age 55 rule is plan-only.</b> If you separate in the year you turn 55 or later, TSP withdrawals skip the 10% extra tax. For public safety employees it is <mark>age 50, or 25 years of service</mark>. Money rolled into an IRA loses this and waits until 59&frac12;.</li>
  <li><b>Tax-exempt combat pay contributions.</b> Not every plan or IRA handles these the same way. Ask the receiving company before you move them.</li>
  <li><b>Sales pitches aimed at separating employees.</b> A product that requires you to empty your TSP should be compared against what the TSP already gives you for almost nothing.</li>
</ul>

<div class="note">
  <b>Returning to federal service?</b>
  <p>Your account is still there. Contributions start again through payroll.</p>
</div>
`,
    next: ["/rollovers/tsp-g-fund/", "Read: Losing the TSP G Fund", "Understand the one thing you can't get back before you move anything."],
    sources: [SRC.tspLeave, SRC.tspWd, SRC.tspBk08, SRC.tspBk26, SRC.tspBk04],
  },

  {
    slug: "accounts/403b",
    title: "403(b): what happens when you leave",
    nav: "403(b)",
    description: "What happens to a 403(b) when you leave a school, hospital, church or nonprofit. Your options, and why you need to know what kind of contract you hold.",
    lead: "A 403(b) is the retirement plan used by public schools, hospitals, churches and nonprofits. When you leave, it works much like a 401(k). The difference is what the money is held in.",
    body: `
<h2>What happens when you leave</h2>
<ul>
  <li>Contributions stop. The account stays where it is until you act.</li>
  <li>Your own contributions are yours. Employer money may follow a vesting schedule, which is the timetable for when it becomes yours.</li>
  <li>The account is held in one of two ways. Either mutual funds in a custodial account, or an annuity contract with an insurance company. Your statement will say which. Many people have both.</li>
</ul>

<h2>Your options</h2>
<p>The same four as a 401(k).</p>
<table class="cmp">
  <thead><tr><th>Option</th><th>Taxed now?</th></tr></thead>
  <tbody>
    <tr><td><a href="/just-left-a-job/leave-it/">Leave it where it is</a></td><td>No</td></tr>
    <tr><td><a href="/just-left-a-job/roll-to-new-plan/">Roll it into a new employer's plan</a>, such as a 401(k) or another 403(b)</td><td>No</td></tr>
    <tr><td><a href="/just-left-a-job/roll-to-ira/">Roll it into an IRA</a></td><td>No</td></tr>
    <tr><td><a href="/just-left-a-job/cash-out/">Cash it out</a></td><td>Yes</td></tr>
  </tbody>
</table>

<h2>Traps specific to a 403(b)</h2>
<ul class="cons">
  <li><b>Surrender charges.</b> If your money is in an annuity contract, the insurance company may charge a fee for moving it out during the first several years. This is called a surrender charge. Ask for the surrender schedule in writing before you request a rollover.</li>
  <li><b>More than one vendor.</b> School districts often let employees choose among several companies. You may have accounts at two or three of them. Each one has to be handled separately.</li>
  <li><b>Fees you never chose.</b> Annuity contracts inside a 403(b) can carry yearly insurance charges on top of fund fees. Ask what you pay each year, as a percentage.</li>
  <li><b>A check made out to you.</b> The plan must hold back <mark>20%</mark> for federal tax. Ask for a <a href="/rollovers/direct-vs-indirect/">direct rollover</a>.</li>
  <li><b>Leaving at 55 or older.</b> The <a href="/rollovers/rule-of-55/">Rule of 55</a> applies to a 403(b). It is lost if the money goes to an IRA.</li>
</ul>

<h2>Three questions to ask your 403(b) company</h2>
<ol class="steps">
  <li><b>Is my account a custodial account or an annuity contract?</b></li>
  <li><b>Is there a surrender charge today, and when does it end?</b></li>
  <li><b>What are my total yearly fees?</b></li>
</ol>

<div class="note">
  <b>Also have a pension?</b>
  <p>Many teachers do. The pension is a separate benefit with separate rules. Moving your 403(b) does not affect it.</p>
</div>
`,
    next: ["/just-left-a-job/", "Compare the four options side by side", "Once you know your contract type, the choice is the same as for a 401(k)."],
    sources: [SRC.term, SRC.chart, SRC.early, SRC.p4484],
  },

  {
    slug: "accounts/457b-governmental",
    title: "Governmental 457(b): what happens when you leave",
    nav: "457(b), government",
    description: "What happens to a state or local government 457(b) when you leave, and the penalty-free withdrawal you give up if you roll it into an IRA.",
    lead: "A governmental 457(b) is the savings plan for state, county and city workers. It has one feature no other plan has. After you leave the job, you can take money out at any age with <mark>no 10% extra tax</mark>.",
    body: `
<h2>What happens when you leave</h2>
<ul>
  <li>Contributions stop. The money stays invested in the plan.</li>
  <li>You gain the right to take withdrawals. Income tax applies to what you take. The 10% extra tax for being under 59&frac12; does not.</li>
  <li>The account is yours. The money is held in trust for employees.</li>
</ul>

<h2>Your options</h2>
<ul>
  <li><b>Leave it in the plan.</b> No tax. You keep the penalty-free access.</li>
  <li><b>Roll it into a new employer's plan.</b> Allowed into a 401(k), a 403(b) or another governmental 457(b), if the new plan accepts it. No tax as a direct rollover.</li>
  <li><b>Roll it into an IRA.</b> No tax as a direct rollover.</li>
  <li><b>Take it out.</b> Income tax on what you take. No 10% extra tax.</li>
</ul>

<h2>Traps specific to a governmental 457(b)</h2>
<ul class="cons">
  <li><b>Rolling it over ends the penalty-free access.</b> Once the money is in an IRA, a 401(k) or a 403(b), it follows that account's rules. A withdrawal before 59&frac12; then carries the 10% extra tax unless another exception applies. Only a move to another governmental 457(b) keeps the feature. See <a href="/rollovers/457b-penalty-free/">the 457(b) penalty-free withdrawal</a>.</li>
  <li><b>Money you rolled in is treated differently.</b> If you once moved a 401(k), 403(b) or IRA into your 457(b), that part still carries the 10% extra tax before 59&frac12;.</li>
  <li><b>Penalty-free is not tax-free.</b> Every pre-tax dollar you withdraw is added to your income for the year. A payment made to you has <mark>20%</mark> held back for federal tax.</li>
  <li><b>Confusing it with the pension.</b> Your government pension is a separate benefit. The 457(b) is your own savings on top of it.</li>
</ul>

<h2>This matters most if</h2>
<ul>
  <li>You are under 59&frac12; and may need some of this money before then.</li>
  <li>You are leaving government work for a private employer and are being told to combine everything into one IRA.</li>
</ul>
<p>You don't have to move all of it. You can roll part and leave part in the plan.</p>

<div class="note">
  <b>Not sure which kind of 457(b) you have?</b>
  <p>If your employer was a state, county, city, public school or other government body, it is governmental. If it was a private nonprofit such as a hospital or charity, read <a href="/accounts/457b-non-governmental/">non-governmental 457(b)</a>. The rules are very different.</p>
</div>
`,
    next: ["/rollovers/457b-penalty-free/", "Read: The 457(b) penalty-free withdrawal", "See what you keep by staying and what a rollover takes away."],
    sources: [SRC.early, SRC.n2613, SRC.chart, SRC.p4484],
  },

  {
    slug: "accounts/457b-non-governmental",
    title: "Non-governmental 457(b): what happens when you leave",
    nav: "457(b), nonprofit",
    description: "A 457(b) from a private nonprofit can't be rolled into an IRA or 401(k). What happens when you leave, and the risks that come with this account.",
    lead: "A non-governmental 457(b) is offered by private nonprofits, usually to executives and highly paid staff. It shares a name with the government version and little else. It <mark>cannot be rolled into an IRA or a 401(k)</mark>.",
    body: `
<h2>What happens when you leave</h2>
<ul>
  <li>Contributions stop.</li>
  <li>The plan document decides when you get paid. Many plans pay out soon after you leave. Others pay on a schedule you chose earlier.</li>
  <li>You owe income tax when the money is paid to you or made available to you under the plan's terms.</li>
</ul>

<h2>Why this account is different</h2>
<p>In a 401(k), your money sits in a trust that belongs to employees. In a non-governmental 457(b), the money remains the property of your employer until it is paid to you. The plan is a promise to pay.</p>
<p>That has one serious result. If the employer goes bankrupt or is sued, the money can be reached by the employer's creditors. You would stand in line with them.</p>

<h2>Your options</h2>
<table class="cmp">
  <thead><tr><th>Option</th><th>Allowed?</th></tr></thead>
  <tbody>
    <tr><td>Roll it into an IRA</td><td>No</td></tr>
    <tr><td>Roll it into a 401(k) or 403(b)</td><td>No</td></tr>
    <tr><td>Roll it into a governmental 457(b)</td><td>No</td></tr>
    <tr><td>Transfer it to another non-governmental 457(b) at a new nonprofit employer</td><td>Only if both plans allow it</td></tr>
    <tr><td>Take payment as the plan provides</td><td>Yes. Taxed as income.</td></tr>
  </tbody>
</table>

<h2>Traps specific to this account</h2>
<ul class="cons">
  <li><b>Assuming you can roll it over.</b> Anyone who tells you this account can go into an IRA has it confused with the government version.</li>
  <li><b>A forced payout.</b> If the plan pays everything in one year, the whole balance lands on that year's tax return. That can push much of it into a higher tax bracket.</li>
  <li><b>Missed elections.</b> Some plans let you choose a later payment date or installments, but only within a short window after you leave. Miss the window and the plan's default applies.</li>
  <li><b>Employer risk.</b> The longer the money stays, the longer it depends on the employer staying solvent.</li>
</ul>

<h2>Do this before your last day if you can</h2>
<ol class="steps">
  <li><b>Get the plan document</b> and the form that lists your payment choices.</li>
  <li><b>Find the election deadline.</b> Ask how many days after leaving you have to choose.</li>
  <li><b>Estimate the tax</b> on each payment choice with a tax professional before you pick one.</li>
</ol>

<div class="note">
  <b>Not sure which kind you have?</b>
  <p>If your employer was a government body or public school, read <a href="/accounts/457b-governmental/">governmental 457(b)</a> instead.</p>
</div>
`,
    next: ["/mistakes/", "Read: Expensive mistakes with old accounts", "See the other errors that turn a routine move into a tax bill."],
    sources: [SRC.p4484, SRC.chart],
  },

  {
    slug: "accounts/simple-ira",
    title: "SIMPLE IRA: what happens when you leave",
    nav: "SIMPLE IRA",
    description: "A SIMPLE IRA has a two-year clock. Move it or withdraw from it too early and the extra tax is 25% instead of 10%.",
    lead: "A SIMPLE IRA is a retirement plan for small employers. The account is an IRA in your own name, and everything in it is yours from day one. It has one rule other IRAs don't have, and that rule is a <mark>two-year clock</mark>.",
    body: `
<h2>What happens when you leave</h2>
<ul>
  <li>Contributions from that employer stop.</li>
  <li>The account stays open at the same company, in your name.</li>
  <li>All of the money is yours, including what your employer put in. There is no vesting schedule.</li>
</ul>

<h2>The two-year clock</h2>
<p>The clock starts on the day your employer first put money into your SIMPLE IRA. It does not start when you leave the job.</p>
<table class="cmp">
  <thead><tr><th>What you want to do</th><th>First two years</th><th>After two years</th></tr></thead>
  <tbody>
    <tr><td>Move it to another SIMPLE IRA</td><td>Allowed, no tax</td><td>Allowed, no tax</td></tr>
    <tr><td>Move it to a traditional IRA or an employer plan</td><td>Not a tax-free move. Treated as a withdrawal.</td><td>Allowed, no tax</td></tr>
    <tr><td>Withdraw before 59&frac12;</td><td>Income tax plus <mark>25%</mark> extra tax</td><td>Income tax plus 10% extra tax</td></tr>
  </tbody>
</table>

<h2>Your options</h2>
<ul>
  <li><b>Leave it where it is.</b> No tax. Always allowed.</li>
  <li><b>Wait out the clock, then move it</b> to a traditional IRA or to a new employer's plan that accepts it.</li>
  <li><b>Move it to another SIMPLE IRA</b> at any time.</li>
  <li><b>Withdraw it.</b> Taxed as income, with the extra tax above if you are under 59&frac12;.</li>
</ul>

<h2>Traps specific to a SIMPLE IRA</h2>
<ul class="cons">
  <li><b>Moving too soon.</b> A transfer to a regular IRA inside the two years is taxed as a withdrawal. The 25% extra tax can apply on top.</li>
  <li><b>Guessing the start date.</b> Ask the company that holds the account for the date of the first contribution. Get it in writing.</li>
  <li><b>Account fees.</b> Some SIMPLE IRA providers charge a yearly fee that your employer used to cover. Check your statement after you leave.</li>
  <li><b>A new job with a 401(k).</b> You can roll a SIMPLE IRA into that plan only after the two years, and only if the plan accepts it.</li>
</ul>

<div class="note">
  <b>Short version</b>
  <p>If you have had the account for less than two years, leaving it alone until the date passes avoids the 25% extra tax.</p>
</div>
`,
    next: ["/rollovers/direct-vs-indirect/", "Read: Direct vs. indirect rollover", "When the two years are up, this is how to move it without a tax bill."],
    sources: [SRC.early, SRC.chart, SRC.p4484, SRC.p590a],
  },

  {
    slug: "accounts/sep-ira",
    title: "SEP IRA: what happens when you leave",
    nav: "SEP IRA",
    description: "A SEP IRA is a traditional IRA that your employer funded. It is yours, and you can move it at any time.",
    lead: "A SEP IRA is a traditional IRA that an employer puts money into. Small businesses and self-employed people use them. The account is in your name and <mark>100% yours</mark> from the first deposit.",
    body: `
<h2>What happens when you leave</h2>
<ul>
  <li>The employer stops contributing.</li>
  <li>Nothing else changes. The account stays open at the same company, in your name.</li>
  <li>There is no vesting schedule and no waiting period. You owe your old employer nothing and need nothing from them.</li>
</ul>

<h2>Your options</h2>
<ul>
  <li><b>Leave it where it is.</b> No tax.</li>
  <li><b>Move it to another IRA company.</b> No tax if done as a transfer between the two companies.</li>
  <li><b>Combine it with a traditional IRA you already have.</b> For tax purposes they are the same kind of account.</li>
  <li><b>Roll it into a new employer's plan</b> if that plan accepts IRA money. No tax as a direct move.</li>
  <li><b>Withdraw it.</b> Taxed as income, plus the 10% extra tax if you are under <mark>59&frac12;</mark>.</li>
</ul>

<h2>How to move it</h2>
<ol class="steps">
  <li><b>Open the new IRA</b>, or pick the existing one you want to use.</li>
  <li><b>Ask the new company to request a transfer.</b> They send the paperwork to the old company. This is called a trustee-to-trustee transfer. The money never passes through you.</li>
  <li><b>Check that it arrived and is invested.</b> Transferred money often lands as cash.</li>
</ol>

<h2>Traps specific to a SEP IRA</h2>
<ul class="cons">
  <li><b>No Rule of 55.</b> That rule belongs to employer plans such as a 401(k). A SEP IRA is an IRA, so the 10% extra tax applies until 59&frac12;.</li>
  <li><b>Taking a check instead of a transfer.</b> If the old company pays you and you redeposit the money yourself, you have 60 days, and you can do that only <a href="/rollovers/one-per-12-months/">once in any 12 months</a> across all your IRAs. A transfer between companies has no such limit.</li>
  <li><b>Thinking you need the employer's sign-off.</b> You don't. The account was never theirs.</li>
  <li><b>Leaving it in cash.</b> Small employers sometimes set these up and no one ever chooses investments. Log in and look.</li>
  <li><b>Old beneficiary.</b> Check who is named to receive the account. That form controls, not your will.</li>
</ul>

<div class="note">
  <b>Had a SIMPLE IRA instead?</b>
  <p>The names are close and the rules are not. A <a href="/accounts/simple-ira/">SIMPLE IRA</a> has a two-year waiting period before you can move it.</p>
</div>
`,
    next: ["/accounts/old-ira/", "Read: Old IRA", "A SEP IRA follows the same rules from here on."],
    sources: [SRC.chart, SRC.p590a, SRC.early, SRC.p4484],
  },

  {
    slug: "accounts/old-ira",
    title: "Old IRA: what to check and how to move it",
    nav: "Old IRA",
    description: "An IRA you opened years ago is already yours. What to check on it, and the safe way to move it to another company.",
    lead: "An IRA is a retirement account you own directly. No employer is involved, so leaving a job changes nothing about it. The questions are whether it is in the right place and whether it is actually invested.",
    body: `
<h2>What happens when you change jobs</h2>
<p>Nothing. The IRA stays where it is. If it began as a rollover from an old 401(k), it has been a plain IRA since the day the money arrived.</p>

<h2>Check four things</h2>
<ol class="steps">
  <li><b>Is it invested?</b> Rollover money lands as cash and stays in cash until someone picks investments. Look at your holdings, not only the balance.</li>
  <li><b>What does it cost?</b> Look for a yearly account fee and the expense ratio of each fund, which is the yearly percentage the fund keeps.</li>
  <li><b>Who is the beneficiary?</b> The beneficiary form decides who gets the money, not your will.</li>
  <li><b>Is your contact information current?</b> Address, email and phone.</li>
</ol>

<h2>Your options</h2>
<ul>
  <li><b>Leave it where it is.</b></li>
  <li><b>Move it to another IRA company.</b> No tax when done as a transfer.</li>
  <li><b>Combine several old IRAs into one.</b> Traditional with traditional. Roth with Roth.</li>
  <li><b>Roll a traditional IRA into your current employer's plan</b> if the plan accepts it. Only pre-tax money can go.</li>
  <li><b>Withdraw it.</b> Taxed as income, plus the 10% extra tax before 59&frac12; in most cases.</li>
</ul>

<h2>Two ways to move an IRA</h2>
<table class="cmp">
  <thead><tr><td></td><th>Transfer</th><th>60-day rollover</th></tr></thead>
  <tbody>
    <tr><td>How it works</td><td>One company sends the money to the other</td><td>You receive the money and redeposit it yourself</td></tr>
    <tr><td>Deadline</td><td>None</td><td><mark>60 days</mark></td></tr>
    <tr><td>How often</td><td>No limit</td><td><mark>Once in any 12 months</mark>, across all your IRAs</td></tr>
  </tbody>
</table>
<p>A transfer avoids both limits. The new company can pull the money from the old one.</p>

<h2>Traps specific to an old IRA</h2>
<ul class="cons">
  <li><b>A second 60-day rollover inside 12 months.</b> It doesn't count as a rollover. It is a taxable withdrawal. See <a href="/rollovers/one-per-12-months/">the one-per-12-months rule</a>.</li>
  <li><b>Missing the 60 days.</b> The amount you did not redeposit in time becomes taxable. The IRS can excuse a late deposit in a few cases, such as a bank error or serious illness. See <a href="/rollovers/60-day-rule/">the 60-day rule</a>.</li>
  <li><b>Moving it into a product with a surrender period.</b> Some annuities charge a fee to leave during the first several years. An annuity inside an IRA also <a href="/annuities/inside-an-ira/">adds no extra tax deferral</a>.</li>
  <li><b>Losing track of it.</b> The Labor Department's lost-and-found database does not cover IRAs. Keep your own list.</li>
</ul>

<div class="note">
  <b>For reference</b>
  <p>In 2026 a person under 50 can contribute up to $7,500 to an IRA. People 50 or older can put in more. You can't put in more than you earned that year. Transfers and rollovers don't count against that limit.</p>
</div>
`,
    next: ["/rollovers/one-per-12-months/", "Read: One IRA-to-IRA rollover per 12 months", "Learn the rule that catches people who move an IRA by check."],
    sources: [SRC.roll, SRC.chart, SRC.p590a, SRC.early],
  },

  {
    slug: "accounts/inherited-ira",
    title: "Inherited IRA: the rules are different",
    nav: "Inherited IRA",
    description: "An IRA you inherit from someone other than your spouse can't be rolled into your own IRA. How to move it safely, and the 10-year rule.",
    lead: "An inherited IRA is an IRA left to you by someone who died. If that person was not your spouse, you can't treat it as your own. Most people must empty it within <mark>10 years</mark>.",
    body: `
<h2>What happens when you inherit</h2>
<ul>
  <li>The account must be retitled as an inherited IRA. The title keeps the name of the person who died and shows you as the beneficiary.</li>
  <li>You can't add money to it.</li>
  <li>You can take money out at any age with no 10% extra tax. Income tax still applies to pre-tax money.</li>
</ul>

<h2>If the person was not your spouse</h2>
<table class="cmp">
  <thead><tr><th>What you want to do</th><th>Allowed?</th></tr></thead>
  <tbody>
    <tr><td>Roll it into your own IRA</td><td>No</td></tr>
    <tr><td>Take a check and redeposit it within 60 days</td><td>No. It is a withdrawal and can't be undone.</td></tr>
    <tr><td>Move it to another company by direct transfer into an inherited IRA with the same kind of title</td><td>Yes</td></tr>
    <tr><td>Combine it with your own retirement accounts</td><td>No</td></tr>
  </tbody>
</table>

<h2>The 10-year rule</h2>
<p>If the owner died in 2020 or later, most non-spouse beneficiaries must withdraw the entire balance by <mark>December 31 of the year that contains the 10th anniversary of the death</mark>. If the owner died before 2020, older rules apply and you can usually keep taking yearly withdrawals over your life expectancy. If the account was left to an estate and not to a person, a shorter 5-year rule can apply.</p>
<p>Whether you must also take money out every year along the way depends on the person who died. It turns on their required beginning date. In 2026 that date is April 1 of the year after they turned 73. If they died before it, you can wait and take it all in year 10 if you choose. If they died on or after it, you generally must take a withdrawal each year in years 1 to 9 as well, then empty the account in year 10. An inherited Roth IRA has no yearly requirement. It only has to be empty by the end of year 10.</p>
<p>A few beneficiaries are exempt from the 10-year rule and can stretch withdrawals over their own life expectancy. The law calls them eligible designated beneficiaries. The group is a surviving spouse, a minor child of the owner, a person who is disabled or chronically ill, and anyone not more than 10 years younger than the owner, such as a brother or sister. A minor child gets the stretch only until 21. Then the 10-year clock starts.</p>

<h2>If the person was your spouse</h2>
<p>You have more choices. You can treat the IRA as your own, or roll it into your own IRA, or keep it as an inherited IRA. Each choice changes when you must take money out. Decide before you move anything.</p>

<h2>Traps specific to an inherited IRA</h2>
<ul class="cons">
  <li><b>Taking a check.</b> For a non-spouse beneficiary there is no 60-day fix. The full amount is taxable that year.</li>
  <li><b>Wrong title.</b> If the new account is opened in your name alone, the move counts as a withdrawal.</li>
  <li><b>Waiting until year 10.</b> Taking everything in one year can push much of it into a higher tax bracket. Spreading withdrawals across the 10 years often lowers the total tax.</li>
  <li><b>The year-of-death withdrawal.</b> If the owner was required to take a withdrawal in the year they died and had not taken it, you must take it.</li>
  <li><b>Skipping a required yearly withdrawal.</b> The IRS charges an extra tax on amounts you were required to take and didn't.</li>
  <li><b>Putting it in a product you can't leave.</b> Anything with a surrender period longer than your remaining years works against the 10-year deadline.</li>
</ul>
`,
    next: ["/rollovers/rmds/", "Read: RMDs can't be rolled over", "Learn how required withdrawals work, since they may now apply to you."],
    sources: [SRC.p590b, SRC.n2613, SRC.early],
  },

  {
    slug: "accounts/pension-lump-sum",
    title: "Pension lump sum: one check or a payment for life",
    nav: "Pension lump sum",
    description: "Your old employer offers a pension lump sum or a monthly payment for life. What each choice means, the tax rules, and why you can't undo it.",
    lead: "A pension pays a set monthly amount for life. Some plans also offer to pay the whole value at once, called a lump sum. You pick one, and once payment starts the choice is <mark>permanent</mark>. A few plans let you split it, part lump sum and part monthly.",
    body: `
<h2>What happens when you leave</h2>
<ul>
  <li>If you are vested, meaning you worked long enough to earn the benefit, the pension you earned stays yours.</li>
  <li>Many plans hold the benefit until you reach the plan's retirement age.</li>
  <li>Some plans offer a lump sum when you leave, or during a limited offer window later.</li>
</ul>

<h2>Your options</h2>
<div class="pc">
  <div>
    <h2>Monthly payment for life</h2>
    <ul class="pros">
      <li>Income you can't outlive.</li>
      <li>You don't have to invest or manage anything.</li>
      <li>You can choose a form that keeps paying your spouse after you die. This is called a joint-and-survivor annuity.</li>
      <li>Most private-sector pensions are insured by a federal agency, the PBGC, up to legal limits. Government and church pensions are not.</li>
    </ul>
    <ul class="cons">
      <li>Most pensions don't rise with inflation.</li>
      <li>Payments usually stop at death, or at your spouse's death. Nothing is left for heirs.</li>
      <li>No access to a larger amount in an emergency.</li>
    </ul>
  </div>
  <div>
    <h2>Lump sum</h2>
    <ul class="pros">
      <li>You control the money and how it is invested.</li>
      <li>Whatever you don't spend can go to your heirs.</li>
      <li>It can be rolled directly into an IRA or a new employer's plan with no tax and nothing withheld.</li>
    </ul>
    <ul class="cons">
      <li>You can outlive it.</li>
      <li>Investing it, and making it last, is your job.</li>
      <li>PBGC insurance does not follow the money into an IRA.</li>
    </ul>
  </div>
</div>

<h2>Traps specific to a pension lump sum</h2>
<ul class="cons">
  <li><b>You can't change your mind.</b> Once the lump sum is paid, the monthly pension is gone.</li>
  <li><b>Taking the lump sum as cash.</b> It is taxed as income. Before 59&frac12; the 10% extra tax can apply, unless you left the job in or after the year you turned 55.</li>
  <li><b>A check made out to you.</b> The plan must hold back <mark>20%</mark> for federal tax, and you have 60 days to roll over the full amount. Ask for a <a href="/rollovers/direct-vs-indirect/">direct rollover</a>.</li>
  <li><b>Your spouse has to agree.</b> In most private pensions, if you are married, your spouse must consent in writing before you can give up the survivor payment. That includes taking a lump sum over $7,000 under the 2026 rule.</li>
  <li><b>Interest rates move the offer.</b> Plans use interest rates to turn the monthly benefit into a lump sum. When rates are higher, the lump sum is smaller. The same pension can produce a different offer from one year to the next.</li>
  <li><b>Comparing the wrong numbers.</b> Ask the plan for the monthly amount at your retirement age and for each survivor option, next to the lump sum. Compare them with your health and other income in mind.</li>
  <li><b>Offers with a deadline.</b> A limited window is a reason to get the numbers quickly. It is not a reason to take the lump sum.</li>
</ul>

<div class="note">
  <b>Can't find an old pension?</b>
  <p>Companies merge and plans change hands. See <a href="/find-lost-accounts/">how to find a lost account</a>.</p>
</div>
`,
    next: ["/annuities/spia/", "Read: SPIA, income that starts now", "See what it costs to turn a lump sum back into a monthly payment, so you can compare it with the pension."],
    sources: [SRC.pbgcLump, SRC.pbgcOver, SRC.pbgcGloss, SRC.n2613, SRC.p575],
  },
];
