# Tasks — Vouch MVP
Execute ONE task at a time. After each: `npm run build` must pass, list changed files, add a row to
docs/AGENT_LOG.md with the "What I fixed or decided myself" column set to `ME: ?`, then STOP and wait.

- [x] 0. Scaffold (done: 01-scaffold)
- [x] 1. Landing page polish (R1): favicon + title in index.html, NavBar with /vouch-mark.png, product-first
      Home.tsx per R1. Remove icon cards, table, green box.
- [x] 2. Types + seed (R9): src/lib/types.ts, src/lib/seed.ts (tunde-ade + 2 other fictional candidates,
      3 projects, 2 endorsements, 1 verified JS card; 3 Kwara jobs; 2 lab templates with rubric),
      supabase/migrations/001_initial_schema.sql.
- [x] 3. Data layer (R9): src/lib/supabase.ts + src/lib/api.ts with seed/localStorage fallback. .env.example only.
- [x] 4. SkillCard + CardStack + IntegrityBadge + EvidenceSheet (R2) using DESIGN.md.
- [x] 5. Wallet page /u/:slug (R2), new-card glow via ?new=<id>. Check 375px.
- [x] 6. Jobs page /jobs with skill gap and "I want this" (R3).
- [x] 7. Employer page /employer/:jobId (R4).
- [x] 8. Verify page /verify (R5).
- [x] 9. src/lib/fallback.ts deterministic responses for all 3 examiner steps (R7).
- [x] 10. Edge Function generate-lab (R7) + client call in api.ts with fallback. Test once.
- [ ] 11. Edge Function inspect-interrogate (R7). Test once.
- [~] 12. Edge Function final-verdict (R7). Test once.
- [~] 13. Lab UI /lab/:sessionId (R6): task -> 2 questions with CountdownRing (35s, paste disabled) -> verdict ->
      save card -> redirect to wallet ?new=<id>.
- [~] 14. useProctorGuard + lab status bar + Stage Demo Mode (R8). Manually test tab switch.
- [~] 15. README final (R10) from docs/AGENT_LOG.md; deploy notes.
- [~] 16. Full loop check + 375px check + incognito test on production URL.
- [~] 17. (OPTIONAL, Saturday only if all done) useVisionGuard face presence, labelled experimental.
