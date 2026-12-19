# Copilot instructions — Vouch
Before every task, read and follow AGENTS.md, docs/PLAN.md and docs/DESIGN.md.
They override your defaults.
- One task per request. Do only what was asked, then list changed files.
- Do not invent features, pages, libraries, colours or fonts. Follow docs/DESIGN.md exactly.
- Sample data only. No API keys in frontend code.
- LLM calls go through Groq from Supabase Edge Functions only (Supabase secret GROQ_API_KEY); never expose keys in frontend code.
- Anti-cheat wording: "detects and flags", never "blocks" or "tamper-proof".
- Run `npm run build` with zero errors before saying done.
