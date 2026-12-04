// The "I just left a job" path. One lesson per page.

const SRC = {
  term: ["IRS, Retirement topics: Termination of employment", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-termination-of-employment"],
  roll: ["IRS, Rollovers of retirement plan and IRA distributions", "https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions"],
  n2613: ["IRS Notice 2026-13, Safe harbor explanations for eligible rollover distributions", "https://www.irs.gov/pub/irs-drop/n-26-13.pdf"],
  p560: ["IRS Publication 560, involuntary cash-out and automatic rollover rules", "https://www.irs.gov/pub/irs-pdf/p560.pdf"],
  early: ["IRS, Exceptions to tax on early distributions (the IRS now marks this page as archived)", "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions"],
  chart: ["IRS Rollover Chart", "https://www.irs.gov/pub/irs-tege/rollover_chart.pdf"],
  p575: ["IRS Publication 575, Pension and Annuity Income (plan loan offsets)", "https://www.irs.gov/publications/p575"],
};

export default [
  {
    slug: "just-left-a-job",
    title: "I just left a job. What happens to my 401(k)?",
    nav: "The four options",
    description: "Your old 401(k) stays put until you decide. The four things you can do with it, with honest pros and cons for each.",
    lead: "Nothing happens right away. The money stays in your old employer's plan, still invested, until you choose what to do. You have four options. Three of them cost you nothing in tax.",
    body: `
<h2>The four options</h2>
<div class="options">
  <a class="opt" href="/just-left-a-job/leave-it/">
    <span class="opt-n">1</span>
    <span class="opt-t">Leave it where it is</span>
    <span class="opt-d">No tax. No paperwork. Usually allowed if you have more than $7,000 in it.</span>
    <span class="tag ok">No tax</span>
  </a>
  <a class="opt" href="/just-left-a-job/roll-to-new-plan/">
    <span class="opt-n">2</span>
    <span class="opt-t">Roll it into your new employer's plan</span>
    <span class="opt-d">No tax. One account instead of two. Only works if the new plan accepts it.</span>
    <span class="tag ok">No tax</span>
  </a>
  <a class="opt" href="/just-left-a-job/roll-to-ira/">
    <span class="opt-n">3</span>
    <span class="opt-t">Roll it into an IRA</span>
    <span class="opt-d">No tax. You pick the company and the investments. You give up a few plan-only protections.</span>
    <span class="tag ok">No tax</span>
  </a>
  <a class="opt" href="/just-left-a-job/cash-out/">
    <span class="opt-n">4</span>
    <span class="opt-t">Cash it out</span>
    <span class="opt-d">Income tax on all of it, plus a 10% extra tax in most cases if you are under 59&frac12;.</span>
    <span class="tag bad">Taxed</span>
  </a>
</div>
<p class="small">A rollover means moving retirement money from one account to another without paying tax on it. An IRA is a retirement account you open yourself, not through an employer.</p>

<h2>Check three things before you choose</h2>
<h3>1. How much is in the account</h3>
<p>Your balance decides whether the plan can move you out without asking.</p>
<div class="bands" role="img" aria-label="What a plan can do with a former employee's account, by balance. $1,000 or less: the plan can mail you a check. More than $1,000 up to $7,000: the plan can move it into an IRA it picks. More than $7,000: the plan needs your consent to move it.">
  <div class="band b1"><b>$1,000 or less</b><span>The plan can mail you a check.</span></div>
  <div class="band b2"><b>$1,000 to $7,000</b><span>The plan can move it into an IRA that it picks for you.</span></div>
  <div class="band b3"><b>More than $7,000</b><span>The plan usually cannot move it without your consent.</span></div>
</div>
<p class="small">Federal limits in effect for 2026. Plans are allowed to do this. Not every plan does. Your plan's rules are in a document called the summary plan description.</p>

<h3>2. How much of it is vested</h3>
<p>Vested means it is yours to keep. Money you put in is always 100% vested. Money your employer put in may follow a schedule, and you can lose the unvested part when you leave. Your statement shows a "vested balance". That is the number that matters.</p>

<h3>3. Whether you have a loan against it</h3>
<p>Most plans want a 401(k) loan repaid soon after you leave. If you don't repay it, the unpaid amount is treated as a withdrawal. That means income tax, plus the 10% extra tax if you are under 59&frac12;. You can avoid the tax by putting the same amount into an IRA with your own money by your tax filing deadline for that year, including extensions.</p>

<h2>What people often weigh</h2>
<table class="cmp">
  <thead><tr><th>Situation</th><th>Option to read about first</th></tr></thead>
  <tbody>
    <tr><td>Your new job has a plan with low fees, and it accepts rollovers</td><td><a href="/just-left-a-job/roll-to-new-plan/">Option 2</a></td></tr>
    <tr><td>You have no new plan, or you want more investment choices</td><td><a href="/just-left-a-job/roll-to-ira/">Option 3</a></td></tr>
    <tr><td>You left at 55 or older and may need the money before 59&frac12;</td><td><a href="/just-left-a-job/leave-it/">Option 1</a></td></tr>
    <tr><td>You like the old plan and its fees are low</td><td><a href="/just-left-a-job/leave-it/">Option 1</a></td></tr>
    <tr><td>You need the cash to live on right now</td><td><a href="/just-left-a-job/cash-out/">Option 4</a>, and read the cost first</td></tr>
  </tbody>
</table>
<p>In 2026 there is no federal deadline to choose if your vested balance is over $7,000 and you are under 62. Taking a few weeks to decide costs nothing.</p>
`,
    next: ["/just-left-a-job/leave-it/", "Read Option 1: Leave it where it is", "Start with the option that takes no action, so you know what waiting costs."],
    sources: [SRC.term, SRC.n2613, SRC.p560, SRC.p575],
  },

  {
    slug: "just-left-a-job/leave-it",
    title: "Option 1: Leave it where it is",
    nav: "1. Leave it",
    description: "You can leave a 401(k) with your old employer if the balance is over $7,000. What you keep, what you lose, and when it makes sense.",
    lead: "Under 2026 federal rules, if your vested balance is over $7,000, your old plan generally has to let you stay until age 62 or the plan's retirement age. Some plans don't count money you rolled in from another plan. A plan that shuts down pays everyone out. The money keeps its investments and keeps growing tax-deferred. You just can't add to it.",
    body: `
<div class="pc">
  <div>
    <h2>What's good</h2>
    <ul class="pros">
      <li>No tax and no paperwork.</li>
      <li>You keep the same investments. Large employer plans often have lower fund fees than you can get on your own.</li>
      <li>You keep the Rule of 55. If you left this job in the year you turned 55 or later, you can take money from this plan without the 10% extra tax. That rule does not exist for IRAs.</li>
      <li>Money in an employer plan has strong federal protection from creditors. For IRAs, protection outside of bankruptcy depends on your state.</li>
    </ul>
  </div>
  <div>
    <h2>What's bad</h2>
    <ul class="cons">
      <li>You can't contribute to it anymore.</li>
      <li>You can't take a new loan from it.</li>
      <li>Some plans charge former employees an account fee that current employees don't pay.</li>
      <li>Many plans limit how former employees take money out. Some only allow all of it at once.</li>
      <li>It is one more account to track. People lose these. Mail goes to an old address, the company gets bought, the plan changes providers.</li>
    </ul>
  </div>
</div>

<h2>This fits if</h2>
<ul>
  <li>The plan's fees are low and you like the investments.</li>
  <li>You left at 55 or older and might need this money before 59&frac12;.</li>
  <li>You don't have a new plan yet and want time to decide.</li>
</ul>

<h2>If you leave it, do these three things</h2>
<ol class="steps">
  <li><b>Create your own login</b> on the plan provider's website, using a personal email. Your work email is gone.</li>
  <li><b>Update your mailing address and phone number</b> every time you move.</li>
  <li><b>Name a beneficiary</b> and check it once a year. The beneficiary form decides who gets the money, not your will.</li>
</ol>

<div class="note">
  <b>If your balance is $7,000 or less</b>
  <p>The plan may not let you stay. It can send balances between $1,000 and $7,000 to an IRA it chooses. Under the Labor Department rule most plans follow, that IRA starts in a cash-type investment meant to protect the principal, so it earns little, and fees come out of it. You can pick your own destination before the plan picks one for you.</p>
</div>
`,
    next: ["/just-left-a-job/roll-to-new-plan/", "Read Option 2: Roll it into your new employer's plan", "See what changes when you combine the old account with the new one."],
    sources: [SRC.term, SRC.early, SRC.p560],
  },

  {
    slug: "just-left-a-job/roll-to-new-plan",
    title: "Option 2: Roll it into your new employer's plan",
    nav: "2. New employer's plan",
    description: "Moving an old 401(k) into a new employer's plan. No tax if done as a direct rollover. What to ask the new plan first.",
    lead: "If your new job has a retirement plan and it accepts rollovers, you can move the old account into it. Done the right way, no tax is owed and nothing is withheld.",
    body: `
<p>Plans are allowed to accept rollovers. They are not required to. Ask your new plan before you do anything else.</p>

<div class="pc">
  <div>
    <h2>What's good</h2>
    <ul class="pros">
      <li>No tax when it moves directly from plan to plan.</li>
      <li>One account, one login, one statement.</li>
      <li>The money keeps employer-plan creditor protection.</li>
      <li>If the new plan allows loans, a bigger balance means you can borrow more.</li>
      <li>The Rule of 55 can apply to the whole combined balance if you later leave this new job at 55 or older.</li>
    </ul>
  </div>
  <div>
    <h2>What's bad</h2>
    <ul class="cons">
      <li>You are limited to the new plan's investment menu.</li>
      <li>The new plan's fees may be higher than the old plan's. Small-company plans often cost more.</li>
      <li>Some plans make new hires wait before they can roll money in.</li>
      <li>Once the money is in, the new plan's rules decide when you can take it out. Some plans let you withdraw rolled-in money at any time. Others don't. Ask first.</li>
    </ul>
  </div>
</div>

<h2>Three questions for the new plan</h2>
<ol class="steps">
  <li><b>Do you accept rollovers from a former employer's plan?</b> If you have Roth money, ask about that separately.</li>
  <li><b>What are the fees?</b> Ask for the fee disclosure. Look at the expense ratio of each fund, which is the yearly percentage the fund keeps.</li>
  <li><b>How do I send the money?</b> Get the exact name the check should be made out to and the mailing address.</li>
</ol>

<h2>How to do it</h2>
<ol class="steps">
  <li>Get the rollover instructions from the new plan.</li>
  <li>Call the old plan and ask for a <b>direct rollover</b> to the new plan. Use those words.</li>
  <li>The old plan sends the money to the new plan, or mails you a check made out to the new plan. Either way counts as direct. A check made out to you personally does not.</li>
  <li>Log in to the new plan a few weeks later. Confirm the money arrived and is invested the way you want.</li>
</ol>

<div class="note">
  <b>Company stock in the old plan?</b>
  <p>Stop before you roll it. Stock of your old employer held inside the plan can qualify for a lower tax rate under a rule called NUA. Rolling the stock over gives that up for good.</p>
</div>
`,
    next: ["/just-left-a-job/roll-to-ira/", "Read Option 3: Roll it into an IRA", "Compare this with the option that gives you the most choice."],
    sources: [SRC.term, SRC.roll, SRC.chart, SRC.n2613],
  },

  {
    slug: "just-left-a-job/roll-to-ira",
    title: "Option 3: Roll it into an IRA",
    nav: "3. Roll to an IRA",
    description: "Rolling an old 401(k) into an IRA. No tax as a direct rollover. More choice, fewer plan protections, and the steps to do it without a mistake.",
    lead: "An IRA is a retirement account you open yourself at a brokerage, bank or insurance company. Moving your old 401(k) into one is not taxed if the money goes straight from the plan to the IRA.",
    body: `
<div class="pc">
  <div>
    <h2>What's good</h2>
    <ul class="pros">
      <li>No tax as a direct rollover.</li>
      <li>You choose the company and the investments. The menu is as wide as you want it.</li>
      <li>It is yours. It does not change when you change jobs again.</li>
      <li>You can combine several old accounts into one.</li>
      <li>Withdrawals are flexible. You can take any amount at any time, though tax still applies.</li>
    </ul>
  </div>
  <div>
    <h2>What's bad</h2>
    <ul class="cons">
      <li>You lose the Rule of 55. From an IRA, the 10% extra tax applies until 59&frac12; unless you fit a listed exception, such as disability, a first home or college costs.</li>
      <li>No loans. IRAs don't allow them.</li>
      <li>Creditor protection outside of bankruptcy depends on your state.</li>
      <li>You make every investment decision, and you may pay more for funds than a large plan pays.</li>
      <li>IRAs are a common target for sales pitches. Once money is in an IRA, it can be moved into products that pay the seller a commission.</li>
    </ul>
  </div>
</div>

<h2>How the money should move</h2>
<div class="flow" role="img" aria-label="Direct rollover: the old plan sends the money to the new IRA. It never passes through you. No tax is withheld.">
  <div class="flow-box">Old 401(k)</div>
  <div class="flow-arrow"><span>Check made out to the IRA company, for your benefit</span></div>
  <div class="flow-box">Your new IRA</div>
</div>
<p class="small">This is a direct rollover. Nothing is withheld and nothing is taxed.</p>

<h2>How to do it</h2>
<ol class="steps">
  <li><b>Open the IRA first.</b> Pre-tax 401(k) money goes into a traditional IRA. Roth 401(k) money goes into a Roth IRA. If you have both, open both.</li>
  <li><b>Call the old plan and ask for a direct rollover.</b> Give them the IRA company's name and your new account number.</li>
  <li><b>If a check comes to your house, read who it is made out to.</b> If it names the IRA company "FBO" you, which means "for the benefit of", forward it to them. That is still a direct rollover.</li>
  <li><b>Invest it.</b> Rollover money lands in the IRA as cash. It stays in cash until you choose investments. Many people miss this step and earn almost nothing for years.</li>
  <li><b>Keep the tax form.</b> In January the old plan sends Form 1099-R. A direct rollover is reported to the IRS but is not taxed.</li>
</ol>

<div class="note warn">
  <b>If the check is made out to you</b>
  <p>That is not a direct rollover. The plan must hold back 20% for federal tax, and you have 60 days to deposit the full amount into an IRA, including the 20% you never received. Any part you don't deposit within 60 days is a taxable withdrawal. If you deposit the check but not the 20%, the 20% is taxed. The IRS can excuse a late deposit in a few cases, such as a bank error or serious illness.</p>
</div>

<div class="note">
  <b>Company stock in the old plan?</b>
  <p>Stop before you roll it. Stock of your old employer can qualify for a lower tax rate under a rule called NUA. Rolling it into an IRA gives that up for good.</p>
</div>
`,
    next: ["/just-left-a-job/cash-out/", "Read Option 4: Cash it out", "See what a withdrawal costs before you rule it in or out."],
    sources: [SRC.roll, SRC.n2613, SRC.early, SRC.chart],
  },

  {
    slug: "just-left-a-job/cash-out",
    title: "Option 4: Cash it out",
    nav: "4. Cash out",
    description: "What cashing out an old 401(k) costs: 20% withheld up front, income tax on the full amount, and a 10% extra tax before 59½. With the IRS's own example.",
    lead: "You can ask the plan to pay you the balance. It is the only one of the four options that is taxed, and it is taxed two ways if you are under 59&frac12;.",
    body: `
<h2>What comes out of a $10,000 cash-out</h2>
<figure class="fig">
  <div class="stack" role="img" aria-label="A $10,000 cash-out before age 59 and a half. $2,000 is withheld for federal income tax. $1,000 is owed as a 10% extra tax at filing. $7,000 is left, before state tax.">
    <div class="seg s-keep" style="flex:7"><b>$7,000</b><span>left</span></div>
    <div class="seg s-pen" style="flex:1"></div>
    <div class="seg s-tax" style="flex:2"><b>$2,000</b></div>
  </div>
  <ul class="legend">
    <li><i class="k s-keep"></i><b>$7,000</b> left for you, before any state income tax and before any more federal tax you owe at filing</li>
    <li><i class="k s-pen"></i><b>$1,000</b> extra tax of 10%, owed when you file, if you are under 59&frac12;</li>
    <li><i class="k s-tax"></i><b>$2,000</b> held back by the plan for federal income tax. The law sets this at 20%.</li>
  </ul>
  <figcaption>The $10,000 and the $2,000 held back come from an IRS example. The 10% extra tax and the $7,000 are this site's math. Federal rules in effect for 2026.</figcaption>
</figure>

<p>The 20% is a down payment, not the final bill. The whole $10,000 is added to your income for the year and taxed at your rate. If your rate is above 20%, you owe more when you file. If it is below 20%, you get some back. Most states tax it too.</p>

<h2>What else you lose</h2>
<ul class="cons">
  <li>The money stops growing tax-deferred. You can't put it back later, beyond the normal yearly limits.</li>
  <li>A large cash-out can push part of your income into a higher tax bracket for that year.</li>
  <li>Money inside a plan is protected from most creditors. Money in your checking account is not.</li>
</ul>

<h2>When the 10% extra tax does not apply</h2>
<ul>
  <li>You are 59&frac12; or older.</li>
  <li>You left this job in the year you turned 55 or later. This is the Rule of 55. For police, firefighters and similar public safety workers in a government plan, and for private-sector firefighters, the age is 50, or any age with 25 years of service in the plan.</li>
  <li>The account is a governmental 457(b). Money you and your employer put into that plan has no 10% extra tax at any age. Money you rolled into it from a 401(k), 403(b) or IRA still does.</li>
  <li>Other listed cases, such as total disability, terminal illness, or a birth or adoption.</li>
</ul>
<p>Income tax still applies in every one of these cases.</p>

<h2>If you need some cash, not all of it</h2>
<p>You don't have to cash out the whole account. Many plans let you take part and roll the rest. You pay tax only on the part you take.</p>

<div class="note">
  <b>Already took the check?</b>
  <p>You have 60 days from the day you received it to put the money into an IRA and undo the tax. To undo all of it, you have to deposit the full amount, including the 20% that was withheld, using your own money. The 20% that was withheld counts as tax you already paid for the year. It lowers what you owe or adds to your refund when you file.</p>
</div>
`,
    next: ["/just-left-a-job/", "Go back to the four options", "Compare this cost with the three options that are not taxed."],
    sources: [SRC.roll, SRC.early, SRC.n2613, SRC.term],
  },
];
