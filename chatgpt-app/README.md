# Old 401(k) Options Check (ChatGPT app #4)

Shows the four choices for a retirement account left at an old job, with the federal cash-out math, and links every answer to the matching Still Yours page. Opt-ins go to GHL through the burial-cost-check worker (service binding), tagged `chatgpt-app`, `old-401k`, `annuity-iul-lead`, with a CALL NOW task and its own follow-up texts.

## Files
- `worker.js`: the single-file worker to deploy (built from `src/` with `node build.mjs`).
- `wrangler.toml`: deploy config (Cloudflare account nate-ruiz-1991).
- `burial-worker-patch/`: adds the `oldaccount` lead type to burial-cost-check. Apply it before this app goes live, or its leads get burial labels and funeral follow-up texts.
- `submission-sheet.md`: everything the OpenAI app form asks for.

## Deploy order
1. Patch burial-cost-check (after the Burial Cost Check review result is in): `node burial-worker-patch/patch_oldaccount.mjs <current single-file worker> worker-v1.4.js`, then deploy that file as burial-cost-check.
2. `npx wrangler@4 deploy` in this folder.
3. Check `https://old-401k-options-check.nate-ruiz-1991.workers.dev/health` and `/preview`.
4. Create the app in the OpenAI platform dashboard with the MCP URL `https://old-401k-options-check.nate-ruiz-1991.workers.dev/mcp`, put its domain challenge in `OPENAI_CHALLENGE`, fill the form from `submission-sheet.md`, then submit (the confirmation boxes are Nate's).
