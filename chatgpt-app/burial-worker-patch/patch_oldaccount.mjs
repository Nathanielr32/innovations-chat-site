// Adds the "oldaccount" app (Old 401(k) Options Check) to the burial-cost-check worker.
// Usage: node patch_oldaccount.mjs <worker-v1.3-single-file.js> <out.js>
// Only adds branches: tool schemas and every existing app's behavior stay the same.
import fs from "node:fs";
const [src, out] = process.argv.slice(2);
let s = fs.readFileSync(src, "utf8");
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error("not found once: " + a.slice(0, 70)); s = s.replace(a, b); };
const OA = 'args.app === "oldaccount"';
rep('source: args.app === "funeral" ? "ChatGPT App - Funeral Cost Calculator"', `source: ${OA} ? "ChatGPT App - Old 401(k) Options Check" : args.app === "funeral" ? "ChatGPT App - Funeral Cost Calculator"`);
rep('tags: args.app === "funeral" ? ["chatgpt-app", "funeral-calculator"]', `tags: ${OA} ? ["chatgpt-app", "old-401k", "annuity-iul-lead"] : args.app === "funeral" ? ["chatgpt-app", "funeral-calculator"]`);
rep('args.app === "funeral" ? "Source: ChatGPT app (Funeral Cost Calculator)"', `${OA} ? "Source: ChatGPT app (Old 401(k) Options Check)" : args.app === "funeral" ? "Source: ChatGPT app (Funeral Cost Calculator)"`);
rep('if ((args.app === "gpt" || args.app === "web") && est) {', `if (${OA} && est) {\n      lines.push("Old retirement account: " + (est.accountType || "?") + ", balance " + (est.balanceBand || "?") + ", left job at age " + String(est.ageBand || "?").replace(/_/g, " ") + ". Wants someone to go over the numbers (rollover, annuity or IUL conversation).");\n    } else if ((args.app === "gpt" || args.app === "web") && est) {`);
rep('const appName = args.app === "funeral" ? "Funeral Cost Calculator"', `const appName = ${OA} ? "Old 401(k) Options Check" : args.app === "funeral" ? "Funeral Cost Calculator"`);
rep('await enqueueFollowUp(env, { contactId, first, appName, state: est?.state || "", oppId: s2l.oppId || null, assignedTo });', 'await enqueueFollowUp(env, { contactId, first, appName, kind: args.app || "burial", state: est?.state || "", oppId: s2l.oppId || null, assignedTo });');
// Follow-up texts: old-account leads get their own wording.
rep('__name((c) => `Hi ${c.first}, Nate with Innovations Financial. We tried you about the ${c.state', '__name((c) => c.kind === "oldaccount" ? `Hi ${c.first}, Nate with Innovations Financial. We tried you about the old retirement account you looked at. When\'s a good time today? Reply with a time or call (575) 545-3012.` : `Hi ${c.first}, Nate with Innovations Financial. We tried you about the ${c.state');
rep('__name((c) => `${c.first}, quick one. The page gives estimates.', '__name((c) => c.kind === "oldaccount" ? `${c.first}, quick one. Before you move or cash out that old account, a 10 minute call can save you a costly mistake. Want me to call this afternoon or tomorrow morning?` : `${c.first}, quick one. The page gives estimates.');
rep('__name((c) => `Hi ${c.first}, still here if you want the exact numbers.', '__name((c) => c.kind === "oldaccount" ? `Hi ${c.first}, still here if you want a second set of eyes on your old account. Reply YES and I\'ll call.` : `Hi ${c.first}, still here if you want the exact numbers.');
rep('__name((c) => `Last one from me, ${c.first}. If the timing\'s off, no problem. Keep the page for when you need it: cost.innovations-financial.com.', '__name((c) => c.kind === "oldaccount" ? `Last one from me, ${c.first}. If the timing\'s off, no problem. The full guide is here when you need it: stillyours.innovations-financial.com. Nate (575) 545-3012. Reply STOP to opt out.` : `Last one from me, ${c.first}. If the timing\'s off, no problem. Keep the page for when you need it: cost.innovations-financial.com.');
fs.writeFileSync(out, s);
console.log("patched", out, s.length);
