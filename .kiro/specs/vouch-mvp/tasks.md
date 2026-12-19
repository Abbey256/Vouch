# Tasks — Vouch MVP
Execute ONE task at a time. After each: `npm run build` must pass, list changed files, add a row to
docs/AGENT_LOG.md with the "What I fixed or decided myself" column set to `ME: ?`, then STOP and wait.
Never run multiple tasks in a row without the human saying "next".

## Phase 1 — done (Fri afternoon)
- [x] 0–16 Scaffold, seed, data layer, wallet, jobs, employer, verify, fallback, 3 Edge Functions, lab,
      proctor guard, README, code-review test.
- [-] 17. useVisionGuard — SKIPPED (decision: too risky for demo).

## Phase 2 — Fri night: foundation fixes FIRST (no new features until these pass)
- [ ] 18. Repo cleanup: move the stray `@/components/*` folder contents into `src/components/ui/` (fix
      components.json alias to `@/components` -> `src/components`), delete the `@` folder. Move
      REFINEMENTS.md and TEST_RESULTS.md into docs/, delete TASK_16_SUMMARY.md. Make sure `dist/` and `.env`
      are git-ignored. Build must pass.
- [ ] 19. Refinements from docs/REFINEMENTS.md, honesty first:
      (a) Stage Demo Mode NEVER changes grading. It only stops the extended-screen flag (projector).
          Remove the forced VERIFIED from fallback.ts and final-verdict. Hidden; toggle with Ctrl+Shift+D.
      (b) temperature 0.2 in all 3 Edge Functions. (c) Lab timer starts after the task has loaded.
      (d) "I want this" spinner using the Vouch V mark. (e) CardStack swipe (framer-motion drag) + tap expand.
- [ ] 20. Real AI check (human does setup, agent guides): Supabase project, run migration, set secrets
      GROQ_API_KEY + GROQ_MODEL=openai/gpt-oss-20b in Supabase secrets, deploy all AI functions, .env has
      VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY. Add a small "AI: live / offline fallback" indicator in the lab
      footer so the demo is honest about which is running.

## Phase 3 — Fri night: the real Vouch vision (R11–R16)
- [ ] 21. Landing page rebuild (R11): content-rich, two sides, "Send me your Vouch." (see requirements).
- [ ] 22. Onboarding /start (R12): simulated "Continue with Google/Apple", photo initials, NIN check
      (simulated, sample NIN only), profile auto-filled -> /u/:slug. Every step labelled "Simulated in demo".
- [ ] 23. CV to claims (R13, REAL AI): new Edge Function `extract-claims`. Paste CV text -> list of claims
      (education, work, skills), each "Claimed" until proven; skill claims link to "Prove it" (/verify).
- [ ] 24. Verified vs Claimed on the wallet (R14): sections Education, Work history (employer-confirmed,
      "Currently at ..."), Skills, Certificates. Status pill on every item: Verified / Claimed / Needs review.
- [ ] 25. Career path (R15, REAL AI): Edge Function `career-path`. "I want to be an AI engineer" -> steps,
      showing which skills the user already has verified.
- [ ] 26. Employer side (R16): /employer/start simulated company verification (CAC, sample only) ->
      verified company badge; post a job form; search verified people only; "Request Vouch" button.
- [ ] 27. Agent apply (R16, REAL AI): on a job, "Let my agent apply" drafts a short application using ONLY
      verified items, user reviews and sends.

## Phase 4 — Sat morning (freeze 10:30, submit by 12:45, closes 13:20)
- [ ] 28. Human clicks the full loop in Chrome, bugs fixed one per prompt.
- [ ] 29. Deploy (Vercel production URL), README update (vision, simulated items, tools incl. Kiro, Copilot,
      Impeccable, Gemini logo, OpenRouter), push, incognito test at 11:30.
