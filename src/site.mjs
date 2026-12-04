// Site-wide settings. Edit this file, then run `npm run build`.

export const site = {
  // Working title. Change freely.
  name: "Still Yours",
  tagline: "What to do with retirement money from a job you left",
  // Set to the live address before launch, for sitemap and share links.
  url: "https://stillyours.innovations-financial.com",

  author: "Nate Ruiz",
  agency: "Innovations Financial",

  // The date the rules and numbers on the site were last checked.
  checked: "December 2026",

  // IndexNow key (Bing and other engines). The build publishes it at /<key>.txt.
  indexNowKey: "a617db4f4e97f889fd64cdc032944470",

  // Keep false until you are ready for Google to list the site.
  indexable: true,

  contact: {
    // Booking page, pulled from the connected Calendly account.
    bookingUrl: "https://calendly.com/nate-ruiz-1991",
    // Optional: GoHighLevel form link. When set, it shows as a second button.
    formUrl: "https://api.leadconnectorhq.com/widget/form/VBnVVx8UkJhsQzS4JL3g",
    // Optional: mobile number for a "Text me" button, like "+15551234567".
    smsNumber: "",
  },
};

// Every page the site will have, in reading order.
// Pages without a content file yet are listed on the home page as "coming next".
export const sections = [
  {
    id: "start",
    title: "Start here",
    pages: [
      ["just-left-a-job", "I just left a job. What happens to my 401(k)?"],
      ["just-left-a-job/leave-it", "Option 1: Leave it where it is"],
      ["just-left-a-job/roll-to-new-plan", "Option 2: Roll it into your new employer's plan"],
      ["just-left-a-job/roll-to-ira", "Option 3: Roll it into an IRA"],
      ["just-left-a-job/cash-out", "Option 4: Cash it out"],
    ],
  },
  {
    id: "accounts",
    title: "Account guides",
    pages: [
      ["accounts/401k", "Old 401(k)"],
      ["accounts/tsp", "Thrift Savings Plan (TSP)"],
      ["accounts/403b", "403(b)"],
      ["accounts/457b-governmental", "Governmental 457(b)"],
      ["accounts/457b-non-governmental", "Non-governmental 457(b)"],
      ["accounts/simple-ira", "SIMPLE IRA"],
      ["accounts/sep-ira", "SEP IRA"],
      ["accounts/old-ira", "Old IRA"],
      ["accounts/inherited-ira", "Inherited IRA"],
      ["accounts/pension-lump-sum", "Pension lump sum"],
    ],
  },
  {
    id: "rollovers",
    title: "Rollover rules",
    pages: [
      ["rollovers/direct-vs-indirect", "Direct vs. indirect rollover"],
      ["rollovers/20-percent-withholding", "The 20% withholding trap"],
      ["rollovers/60-day-rule", "The 60-day rule"],
      ["rollovers/one-per-12-months", "One IRA-to-IRA rollover per 12 months"],
      ["rollovers/rmds", "RMDs can't be rolled over"],
      ["rollovers/rule-of-55", "The Rule of 55"],
      ["rollovers/nua", "Company stock and NUA"],
      ["rollovers/tsp-g-fund", "Losing the TSP G Fund"],
      ["rollovers/457b-penalty-free", "The 457(b) penalty-free withdrawal"],
      ["rollovers/forced-out", "The $7,000 forced-out rule"],
    ],
  },
  {
    id: "iul",
    title: "IUL, explained honestly",
    pages: [
      ["iul", "What an IUL is"],
      ["iul/crediting", "How crediting works: cap, floor, participation"],
      ["iul/fees-and-surrender", "Fees and surrender periods"],
      ["iul/loans", "Policy loans"],
      ["iul/mec", "What a MEC is"],
      ["iul/zero-floor-myth", "Myth: the 0% floor means you can't lose money"],
      ["iul/cannot-roll-401k-into-iul", "Myth: you can roll a 401(k) into an IUL tax-free"],
    ],
  },
  {
    id: "annuities",
    title: "Annuities, explained honestly",
    pages: [
      ["annuities", "The five kinds of annuity"],
      ["annuities/myga", "MYGA"],
      ["annuities/fixed-indexed", "Fixed indexed annuity"],
      ["annuities/variable", "Variable annuity"],
      ["annuities/spia", "SPIA: income that starts now"],
      ["annuities/dia", "DIA and QLAC: income that starts later"],
      ["annuities/inside-an-ira", "An annuity inside an IRA adds no extra tax deferral"],
      ["annuities/real-example", "A real contract: what leaving early would cost"],
      ["annuities/what-if", "Try it: three ways an indexed annuity could go"],
    ],
  },
  {
    id: "more",
    title: "Traps and lost accounts",
    pages: [
      ["mistakes", "Expensive mistakes with old accounts"],
      ["find-lost-accounts", "How to find a lost 401(k)"],
    ],
  },
];

// Home page: finish the sentence "I left a job and I still have ..."
export const situations = [
  ["a 401(k)", "Start here. The four things you can do with it.", "just-left-a-job"],
  ["a TSP", "Federal employees and service members", "accounts/tsp"],
  ["a 403(b)", "Teachers, hospital and nonprofit workers", "accounts/403b"],
  ["a 457(b)", "State, county and city workers", "accounts/457b-governmental"],
  ["an old IRA", "Including SEP and SIMPLE IRAs from small employers", "accounts/old-ira"],
  ["a pension offer", "One check now, or a payment every month for life", "accounts/pension-lump-sum"],
  ["an inherited IRA", "The rules are not the same as for your own", "accounts/inherited-ira"],
  ["an account I can't find", "How to track down money from an old job", "find-lost-accounts"],
  ["a pitch for an IUL or annuity", "What they are, what they cost, what they can't do", "iul"],
];
