// Traps and lost accounts.

const SRC = {
  roll: ["IRS, Rollovers of retirement plan and IRA distributions", "https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions"],
  early: ["IRS, Exceptions to tax on early distributions (the IRS now marks this page as archived)", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions"],
  chart: ["IRS Rollover Chart", "https://www.irs.gov/pub/irs-tege/rollover_chart.pdf"],
  n2613: ["IRS Notice 2026-13, Safe harbor explanations for eligible rollover distributions", "https://www.irs.gov/pub/irs-drop/n-26-13.pdf"],
  sec: ["SEC, Variable Annuities: no additional tax advantage inside a retirement plan", "https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities/variable-annuities"],
  dol: ["U.S. Department of Labor, Retirement Savings Lost and Found Database", "https://lostandfound.dol.gov/"],
  pbgc: ["PBGC, Find unclaimed retirement benefits", "https://www.pbgc.gov/workers-retirees/find-unclaimed-retirement-benefits/search-unclaimed"],
  naupa: ["National Association of Unclaimed Property Administrators, state search", "https://unclaimed.org/search/"],
  p560: ["IRS Publication 560, involuntary cash-out and automatic rollover rules", "https://www.irs.gov/pub/irs-pdf/p560.pdf"],
  cap: ["Capitalize, The True Cost of Forgotten 401(k) Accounts, 2025", "https://www.hicapitalize.com/resources/the-true-cost-of-forgotten-401ks/"],
  emp: ["Empower, lost-track survey of U.S. adults, 2026", "https://www.empower.com/press-center/1-3-americans-have-lost-track-retirement-savings-previous-job-new-empower-research"],
};

export default [
  {
    slug: "mistakes",
    title: "Expensive mistakes with old accounts",
    nav: "Mistakes",
    description: "Twelve common and costly mistakes people make with an old 401(k), TSP, 403(b), 457(b) or IRA, and where to read about each one.",
    lead: "Most of the money people lose on old retirement accounts is lost to a short list of mistakes. None of them are complicated. Each one links to the page that explains it.",
    body: `
<ol class="steps">
  <li><b>Cashing out.</b> The pre-tax amount is taxed as income, and a <mark>10% extra tax</mark> applies in most cases before 59&frac12;. <a href="/just-left-a-job/cash-out/">What a cash-out costs</a>.</li>
  <li><b>Taking a check made out to you.</b> The plan must hold back <mark>20%</mark>, and you have to replace it from your own pocket to finish the rollover. <a href="/rollovers/20-percent-withholding/">The 20% withholding trap</a>.</li>
  <li><b>Missing the 60 days.</b> A check paid to you has to be in the new account within <mark>60 days</mark>. After that it is a taxable withdrawal. <a href="/rollovers/60-day-rule/">The 60-day rule</a>.</li>
  <li><b>Leaving rollover money in cash.</b> Money often arrives in an IRA as cash. It may earn little until you pick investments. <a href="/just-left-a-job/roll-to-ira/">Rolling into an IRA</a>.</li>
  <li><b>Losing track of the account.</b> You move, the company is sold, the plan changes providers, and the mail stops reaching you. <a href="/find-lost-accounts/">How to find a lost 401(k)</a>.</li>
  <li><b>Rolling company stock without checking NUA.</b> Stock of your old employer can qualify for a lower tax rate. Rolling it into an IRA gives that up for good. <a href="/rollovers/nua/">Company stock and NUA</a>.</li>
  <li><b>Emptying a TSP.</b> The G Fund exists only inside the TSP. Once your balance is zero, you can't get back in. <a href="/rollovers/tsp-g-fund/">Losing the TSP G Fund</a>.</li>
  <li><b>Rolling a governmental 457(b) into an IRA before 59&frac12;.</b> The 457(b) has no 10% extra tax at any age. The IRA does. <a href="/rollovers/457b-penalty-free/">The 457(b) penalty-free withdrawal</a>.</li>
  <li><b>Rolling into an IRA between 55 and 59&frac12;.</b> If you left the job in or after the year you turned 55, money from that plan skips the 10% extra tax. The IRA does not. <a href="/rollovers/rule-of-55/">The Rule of 55</a>.</li>
  <li><b>Buying an annuity inside an IRA for "tax deferral".</b> The IRA is already tax-deferred. The annuity adds none. <a href="/annuities/inside-an-ira/">An annuity inside an IRA</a>.</li>
  <li><b>Pulling retirement money to fund an IUL.</b> There is no rollover into life insurance. It is a taxable withdrawal. <a href="/iul/cannot-roll-401k-into-iul/">The rollover myth</a>.</li>
  <li><b>Not updating beneficiaries.</b> The beneficiary form decides who gets the account, not your will. In a 401(k), your current spouse usually comes first unless they signed a waiver. An old form can send the money to a former spouse. <a href="/just-left-a-job/leave-it/">What to do if you leave it</a>.</li>
</ol>

<div class="note">
  <b>The pattern</b>
  <p>Almost every item here happens when money moves. Before any money leaves an account, find out who the check is made out to, whether anything is withheld, and what you give up at the old account.</p>
</div>
`,
    next: ["/find-lost-accounts/", "Find a lost account", "If one of your old accounts has gone quiet, start the search."],
    sources: [SRC.roll, SRC.early, SRC.chart, SRC.n2613, SRC.sec],
  },

  {
    slug: "find-lost-accounts",
    title: "How to find a lost 401(k)",
    nav: "Find lost accounts",
    description: "Six steps to track down a retirement account from an old job, including the Department of Labor's Retirement Savings Lost and Found database.",
    lead: "The money in a lost account is still yours. It is sitting with a plan, an IRA company or a state office, waiting for you to claim it. Finding it is a matter of working through a short list.",
    body: `
<p>One 2025 estimate puts about <mark>$2.13 trillion</mark> in 31.9 million 401(k) accounts left at old jobs. The average is about <mark>$66,691</mark>. Most are smaller.</p>
<p class="small">Estimate by Capitalize, a rollover company, as of July 2025, with input from the Center for Retirement Research at Boston College. It counts every 401(k) left at a former employer, not only lost ones.</p>
<p>In a 2026 survey, <mark>34%</mark> of U.S. adults said they may have lost track of retirement savings from an old job. For Gen Z it was 50%.</p>
<p class="small">Empower, 2026.</p>

<h2>Six steps, in order</h2>
<ol class="steps">
  <li><b>Check your own records.</b> Look for an old statement, or a W-2 from that job. Box 12 of a W-2 shows what you put in. Box 13 has a "Retirement plan" box that is checked if you were covered.</li>
  <li><b>Call the old employer.</b> Ask human resources for the name and phone number of the plan administrator. That is the company that runs the plan.</li>
  <li><b>Search the Department of Labor database.</b> The <a href="https://lostandfound.dol.gov/" rel="noopener">Retirement Savings Lost and Found</a> lists plans tied to your Social Security number. Details are below.</li>
  <li><b>Search the PBGC.</b> The Pension Benefit Guaranty Corporation is a federal agency that holds benefits from plans that closed. <a href="https://www.pbgc.gov/workers-retirees/find-unclaimed-retirement-benefits/search-unclaimed" rel="noopener">Its search</a> uses your last name and the last four digits of your Social Security number.</li>
  <li><b>Search state unclaimed property.</b> Uncashed checks can end up with the state. Use <a href="https://unclaimed.org/search/" rel="noopener">unclaimed.org</a> to reach each state's official site. Search every state you have lived or worked in. It is free.</li>
  <li><b>Ask about a forced-out IRA.</b> If your balance was $7,000 or less ($5,000 or less before 2024), the plan may have moved it into an IRA it chose. The plan administrator can tell you which company holds it. See <a href="/rollovers/forced-out/">the $7,000 forced-out rule</a>.</li>
</ol>

<h2>Using the Department of Labor database</h2>
<ul>
  <li>You need a Login.gov account with your identity verified. That takes your legal name, date of birth, Social Security number, a phone and photos of the front and back of your driver's license or state ID. A passport does not work.</li>
  <li>It searches by your Social Security number and shows the plans linked to it, with contact details for each plan administrator.</li>
  <li>It covers plans from private-sector employers and unions, both 401(k)-type plans and pensions. It does not cover government plans such as the TSP, or some church plans. Some contact details are old.</li>
  <li>It does not find IRAs. It does not show a balance.</li>
  <li>Only you can search for yourself. Labor Department staff can't run the search for you, and you can't search for a spouse who has died.</li>
</ul>

<div class="note">
  <b>A result is a lead, not a balance</b>
  <p>The database gives you a phone number. Call the plan administrator, prove who you are, and ask what you are owed. The answer may be an account, a small pension, or nothing if you were already paid.</p>
</div>

<div class="note warn">
  <b>You don't need to pay anyone</b>
  <p>Every search on this page is free. Be careful with companies that charge a fee or a share of the account to find it for you.</p>
</div>
`,
    next: ["/just-left-a-job/", "Found one? See your four options", "Once you know where the account is, decide what to do with it."],
    sources: [SRC.dol, SRC.pbgc, SRC.naupa, SRC.p560, SRC.cap, SRC.emp],
  },
];
