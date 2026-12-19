# AGENTS.md — READ THIS FIRST (any AI agent: GitHub Copilot in VS Code, Kiro, Cursor, Claude...)

You are helping build **Vouch** at the Kwara AI Summit 2.0 Hackathon (Work track).
Before ANY task, read: AGENTS.md, docs/PLAN.md, docs/DESIGN.md. They are the source of truth.

## Product in one line
Jobberman helps you write a better CV. Vouch makes the CV unnecessary: a candidate-owned
wallet of Verified Skill Cards, earned through a practical task + AI follow-up questions
about the candidate's OWN answer, used to apply in one tap with proof.

## Locked stack (do not change)
- React 18 + Vite + TypeScript (strict) + Tailwind CSS + shadcn/ui + lucide-react + framer-motion
- React Router v6
- Supabase: Postgres + Edge Functions (Deno). LLM calls ONLY in Edge Functions.
- LLM provider: Groq API. Call https://api.groq.com/openai/v1/chat/completions
  from Supabase Edge Functions with Authorization: Bearer ${GROQ_API_KEY}. Keep the key in Supabase secrets;
  GROQ_MODEL defaults to openai/gpt-oss-20b. Request schema-constrained JSON; ALWAYS validate it and fall back on failure.
- Deploy: Vercel (HTTPS required for fullscreen/screen/webcam APIs)
- Webcam (optional, last): @mediapipe/tasks-vision

## Folder structure (do not invent new top-level folders)
```
src/
  app/            routes: Home.tsx, Wallet.tsx, Verify.tsx, Lab.tsx, Jobs.tsx, Employer.tsx
  components/     ui/ (shadcn), SkillCard.tsx, IntegrityBadge.tsx, CountdownRing.tsx, ...
  hooks/          useProctorGuard.ts, useVisionGuard.ts (optional)
  lib/            supabase.ts, api.ts, types.ts, seed.ts, fallback.ts
supabase/
  migrations/     SQL schema
  functions/      _shared/groq.ts, generate-lab/, inspect-interrogate/, final-verdict/, extract-claims/
```

## Data model (5 tables)
- profiles(id, slug, full_name, headline, location, bio, avatar_initials)
- wallet_items(id, profile_id, kind['project'|'impact'|'endorsement'|'education'], title, organization, summary, proof_url, created_at)
- skill_verifications(id, profile_id, skill_name, lab_prompt, user_submission, defense_qa_json, telemetry_json, score, status['VERIFIED'|'FLAGGED'|'NEEDS_REVIEW'], verified_at)
- jobs(id, company_name, title, location, required_skills_json, summary)
- applications(id, job_id, profile_id, snapshot_json, applied_at)

## Routes
/ (demo hub, zero login) · /u/:slug (wallet) · /verify · /lab/:sessionId · /jobs · /employer/:jobId

## Hard rules
1. ONE task per prompt. Do only what was asked. Stop and report when done.
2. Do NOT add features, pages, libraries, colours or fonts not listed here. Ask first.
3. Do NOT change the design system. Follow docs/DESIGN.md exactly.
4. Sample data ONLY. No real names, phones, emails, NIN or certificates.
5. Never put API keys in frontend code. Use Supabase Edge Functions + env vars.
6. Wording: the app DETECTS and FLAGS suspicious behaviour. Never write "blocks cheating",
   "tamper-proof" or "cheat-proof" anywhere (UI, README, comments).
7. Every LLM call must return validated JSON and have a deterministic fallback in lib/fallback.ts
   so the demo works if Wi-Fi drops.
8. Keep TypeScript building with zero errors. Run `npm run build` before saying "done".
9. After each task, list the files you changed so the human can review the diff and commit.
10. If something in the request conflicts with this file, STOP and ask.
11. After each task, add a row to `docs/AGENT_LOG.md` recording what the user asked, what you did, what went wrong, and how it was tested. Put exactly `ME: ?` in the "What I fixed or decided myself" column; never fill it in. Ask the user one short question about their own decision.

## Out of scope (do not build)
Auth/signup, payments, chat, email, NIN/school integration, auto-apply agent, video storage,
multiple skill categories beyond 2 (Business Ops/Excel, JavaScript Bug Fix).
