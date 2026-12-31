# Redesign rules of work (index page) — these override speed

Source: owner brief, 29 Dec 2026, section 1.

1. Keep `docs/PROGRESS.md`: one row per section, button, link, animation and breakpoint. Columns: item, status, before screenshot, after screenshot, verifier result.
2. A row is DONE only when you have seen it working **in the browser** (`/browser`) and saved a screenshot. Reading code is not proof.
3. Check at 360x800, 390x844, 768x1024, 1366x768 and 1920x1080.
4. A separate verifier subagent, which did not write the code, passes or fails each row. Fail means fix and re-check.
5. Do not say "completed" while any row is open. If something is blocked, write BLOCKED with the reason. Never hide or skip it.
6. After each full pass, list the 10 weakest things on screen, fix them, and run again. Stop only when section 12 passes, or when the only open rows are BLOCKED.
7. Edit files deliberately. No bulk find-and-replace scripts across the codebase.
8. Do not remove any section or container. Cut words, not sections.

## Project-specific operating notes (added by lead)
- Never push and never deploy. Pushing `main` triggers `.github/workflows/deploy.yml` (production). The owner said "dont push".
- Local preview: `node scripts/redesign/serve.mjs 8765` (static + `/api/*` through `worker.js`). In the sandbox a server is only reachable from the same command, so use `node scripts/redesign/shoot.mjs --label <name>` which starts its own server, screenshots all 5 sizes and writes `docs/shots/<name>/report.json` (console errors, overflow, small text, small tap targets).
- External CDNs are unreachable offline; libraries are self-hosted in `static/vendor/`.
- File ownership is exclusive; see `.agents/agents/*.md`. Never edit a file another agent owns.
- Truth: never invent clients, testimonials, numbers, certifications or prices.
