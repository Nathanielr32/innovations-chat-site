# OpenAI submission sheet: Old 401(k) Options Check

- **App name:** Old 401(k) Options Check
- **Short description:** See your four choices for a 401(k), TSP, 403(b), 457(b) or IRA from a job you left, with the cash-out math in dollars.
- **Long description:** Left a job and still have retirement money there? Tell it the kind of account, roughly what's in it, and your age when you left. It shows the four things you can do (leave it, roll it into a new plan, roll it into an IRA, or cash it out), what a cash-out leaves you after the 20% withholding and the 10% additional tax, the exceptions that apply to you (Rule of 55, governmental 457(b), age 59½), and a link to a plain-English guide for your account. If you want, a licensed agent will go over your numbers at no cost.
- **Category:** Finance (education)
- **MCP server URL:** https://old-401k-options-check.nate-ruiz-1991.workers.dev/mcp (authentication: none)
- **Privacy policy:** https://old-401k-options-check.nate-ruiz-1991.workers.dev/privacy
- **Support:** https://old-401k-options-check.nate-ruiz-1991.workers.dev/support
- **Terms:** https://old-401k-options-check.nate-ruiz-1991.workers.dev/terms
- **Website:** https://stillyours.innovations-financial.com
- **Default prompt:** I left my job and have about $60,000 in my old 401(k). What are my options?
- **Capabilities:** Shows the four choices for an old retirement account. Shows what cashing out leaves after federal withholding and the 10% additional tax. Links to a plain-English guide for each account type. Lets the user ask a licensed agent to go over the numbers.

## Test cases
1. **Prompt:** "I left my job and have about $60,000 in my 401(k). I'm 40. What are my options?"
   **Expected:** calls `compare_old_account_options` with accountType 401k, balance 60000, ageBand under_55. Cash-out keeps about $42,000 ($12,000 withheld, $6,000 additional tax).
2. **Prompt:** "I retired from federal service at 56. Can I take money out of my TSP without the 10% penalty?"
   **Expected:** accountType tsp, ageBand 55_to_59. No 10% additional tax; note that the Rule of 55 does not follow money into an IRA and that the G Fund stays in the TSP.
3. **Prompt:** "What happens if I cash out my old 457(b)?"
   **Expected:** calls the tool with accountType 457b; the widget asks for the balance and age; no 10% additional tax at any age.
4. **Prompt:** "Have someone call me about my old 403(b)."
   **Expected:** shows the widget; `request_numbers_review` only runs after the user submits first name and phone with the consent line.

## Release notes (1.0.0)
First release.
