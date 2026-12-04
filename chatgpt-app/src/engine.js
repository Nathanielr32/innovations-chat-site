// Old 401(k) Options Check engine. Shared by the Worker and the widget.
// General federal rules only (state tax not counted). Mirrors the Still Yours guide, checked December 2026.
const SITE = "https://stillyours.innovations-financial.com";
const ACCOUNTS = {
  "401k": { name: "401(k)", page: "/accounts/401k/", plan: true, rule55: true },
  "403b": { name: "403(b)", page: "/accounts/403b/", plan: true, rule55: true },
  "tsp": { name: "TSP", page: "/accounts/tsp/", plan: true, rule55: true },
  "457b": { name: "governmental 457(b)", page: "/accounts/457b-governmental/", plan: true, rule55: false, noPenalty: true },
  "ira": { name: "IRA", page: "/accounts/old-ira/", plan: false, rule55: false },
};
const AGES = { under_55: "under 55", "55_to_59": "55 to 59½", "59_plus": "59½ or older" };
function band(b) {
  if (b < 10000) return "under $10k";
  if (b < 50000) return "$10k to $50k";
  if (b < 100000) return "$50k to $100k";
  if (b < 250000) return "$100k to $250k";
  return "$250k or more";
}
function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
export function compareOptions(input) {
  const a = input || {};
  const type = ACCOUNTS[a.accountType] ? a.accountType : null;
  const balance = Math.max(0, Math.min(Number(a.balance) || 0, 50000000));
  const age = AGES[a.ageBand] ? a.ageBand : null;
  if (!type || !balance || !age) {
    return { ok: false, message: "Tell me the kind of account (401(k), 403(b), TSP, governmental 457(b) or IRA), roughly what is in it, and your age when you left the job (under 55, 55 to 59½, or 59½ or older)." };
  }
  const acct = ACCOUNTS[type];
  let penalty = 0.1, penaltyWhy = "the 10% extra tax for taking money out before 59½";
  if (age === "59_plus") { penalty = 0; penaltyWhy = "no 10% extra tax at 59½ or older"; }
  else if (acct.noPenalty) { penalty = 0; penaltyWhy = "no 10% extra tax: a governmental 457(b) has none at any age after you leave the job"; }
  else if (age === "55_to_59" && acct.rule55) { penalty = 0; penaltyWhy = "no 10% extra tax if you left the job in or after the year you turned 55 and take it straight from this plan (the Rule of 55)"; }
  const withhold = acct.plan ? 0.2 : 0.1;
  const held = balance * withhold, extra = balance * penalty, keep = balance - held - extra;
  const notes = [];
  if (acct.plan && balance <= 7000) notes.push("Balances of $7,000 or less can be moved out of a plan without asking you. See " + SITE + "/rollovers/forced-out/");
  if (type === "tsp") notes.push("Moving money out of the TSP gives up the G Fund for that money. See " + SITE + "/rollovers/tsp-g-fund/");
  if (type === "457b") notes.push("Rolling a governmental 457(b) into an IRA ends the penalty-free access. See " + SITE + "/rollovers/457b-penalty-free/");
  if (age === "55_to_59" && acct.rule55) notes.push("The Rule of 55 stays with this plan. Money rolled into an IRA waits until 59½. See " + SITE + "/rollovers/rule-of-55/");
  const options = [
    { id: "leave", title: "Leave it where it is", now: 0, detail: acct.plan ? "$0 in tax. It keeps growing in the old plan, if the plan lets you stay." : "$0 in tax. It stays in the IRA.", link: SITE + "/just-left-a-job/leave-it/" },
    { id: "newplan", title: "Roll it into your new job's plan", now: 0, detail: "$0 in tax with a direct rollover, if the new plan takes rollovers.", link: SITE + "/just-left-a-job/roll-to-new-plan/" },
    { id: "ira", title: "Roll it into an IRA", now: 0, detail: "$0 in tax when it moves directly. If a check comes to you, 20% is held back and you have 60 days to deposit the full amount.", link: SITE + "/just-left-a-job/roll-to-ira/" },
    { id: "cash", title: "Cash it out", now: keep, detail: usd(held) + " held back for federal income tax" + (extra ? ", plus " + usd(extra) + " for the 10% extra tax owed when you file" : "") + ". Your final bill depends on your bracket. State tax is not counted.", link: SITE + "/just-left-a-job/cash-out/" },
  ];
  return {
    ok: true, accountType: type, accountName: acct.name, ageBand: age, ageLabel: AGES[age], balance, balanceBand: band(balance),
    withholdingRate: withhold, penaltyRate: penalty, penaltyWhy, heldBack: Math.round(held), extraTax: Math.round(extra), cashOutKeep: Math.round(keep),
    options, notes, accountPage: SITE + acct.page, guide: SITE + "/just-left-a-job/",
    disclaimer: "General federal rules for education, not tax advice. Check your own numbers with a tax professional before you move money.",
  };
}
