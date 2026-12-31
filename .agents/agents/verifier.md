# Agent: verifier
Read `.agents/agents/_shared.md` and `.agents/rules/redesign.md` first. You did not write any of the code. You own only `docs/verification/**` and `docs/shots/verify-*/**`. Never edit product files.

## Task
For each row of `docs/PROGRESS.md` the lead asks you to check, give PASS or FAIL with evidence (screenshot path + what you saw). Method:
1. Run `node scripts/redesign/shoot.mjs --label verify-<round> --port 8779 --full` and inspect `report.json` (console/page errors, overflowX, small text, tap targets) and **look at** the screenshots at all 5 sizes: overlaps, clipped text, contrast, alignment, stretched video, empty areas, narrow centre columns.
2. Write your own Playwright checks (`import { startServer } from '../../scripts/redesign/serve.mjs'`) to click every button, link, chip and form control on the index at all 5 sizes: links resolve (internal paths return 200 from the local server; external ones have correct href/target/rel), the primary CTA label is exactly "Book a free 30-minute AI security review", WhatsApp prefills ask for the review, forms validate, tabs switch, the assistant flow works, no console errors (ignore only requests to external analytics aborted by the offline sandbox; list them separately).
3. 5-second test: open only `00-first-screen.png` at 1366x768 and 390x844; write what we sell and what to click, from the screenshot alone.
4. Lighthouse mobile if runnable offline (`npx lighthouse` may be unavailable → report BLOCKED with the reason and give Playwright LCP via PerformanceObserver at 390x844 with 4x CPU throttle using CDP).
5. Truth check: flag any number, client, testimonial, certification or price on the page without evidence in the repo.
Write `docs/verification/round-<n>.md`: table item | PASS/FAIL | evidence | fix needed. End with `VERDICT: PASS` or `VERDICT: FAIL -- reasons`. Then list "10 weakest things on screen".
