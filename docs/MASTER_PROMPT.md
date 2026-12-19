# MASTER PROMPT — Sat 19 Dec (freeze 10:30, submit by 12:45, closes 13:20)
Read AGENTS.md, docs/DESIGN.md, .kiro/specs/vouch-mvp/requirements.md first.
Do ONE step at a time. After each step: `npm run build` must pass, list changed files, add an AGENT_LOG row
with `ME: ?`, then STOP and wait for me to say "next". Sample data only. Label simulated things "Simulated in demo".
Never write "blocks"; write "detects and flags".

## Goal: a judge can do the whole journey from scratch in ~5 minutes
Landing -> "Build my Vouch" -> sign up (simulated) -> name/details -> pick a sample CV -> claims extracted ->
verify 1 skill in the lab -> card in wallet -> matching jobs -> apply (Manual / Auto-pilot) -> share link.
Employer: landing -> "I'm hiring" -> sign up (simulated, CAC optional) -> post or pick a job -> verified
candidates (rich seed list, many trades) -> view a Vouch -> Interview / Hire.

## STEP 1 — Honesty + loop fixes (bugs found yesterday, still in code)
- Use exactly "Business Operations (Excel)" everywhere (src/app/Lab.tsx line ~51, src/lib/fallback.ts ~21, seed, jobs).
- supabase/functions/final-verdict/index.ts ~165 and src/lib/fallback.ts: Stage Demo Mode must NEVER force VERIFIED.
  It only ignores the extended-screen flag. Toggle hidden, Ctrl+Shift+D. Statuses: VERIFIED / NEEDS_REVIEW / FLAGGED.
- Lab: question timer at 0 submits the CURRENT typed answer; task timer at 0 auto-submits; save card with final
  verdict score; timer starts after the task loads.
- No job may require a skill that cannot be verified in the demo.
- Replace any plain <a href> internal links with React Router <Link>. Remove any /employer/1 link (use real job id).

## STEP 2 — Clean slate: NO pre-existing logged-in user
- The person journey starts empty. The current user is whoever signs up (name saved in localStorage via
  src/lib/onboarding.ts). Their wallet route is /u/<slug-from-their-name>. Remove every hardcoded 'tunde-ade'
  as the "current user" (Tunde may stay only as ONE of the seed candidates an employer sees).
- Add a "Reset demo" link in the footer that clears Vouch localStorage keys, so judges can start again.

## STEP 3 — Person onboarding (src/app/StartPerson.tsx; extend what exists)
1) Simulated "Continue with Google / Apple / Email" -> just continues.
2) Name, location (Kwara town select), phone left out. Photo = initials.
3) NIN check (simulated): sample NIN prefilled, 2s "checking", pill "NIN verified (simulated)".
4) "Start from a sample CV" gallery: 5 AI-generated sample CVs in src/lib/sampleCvs.ts
   - Tech: Frontend developer, Data analyst (Excel), IT support
   - Non-tech: Barber, Primary school teacher
   Each shows a preview card; "Use this CV" puts the JUDGE'S REGISTERED NAME into the CV (not a fixed name).
   Also allow "Paste my own CV text".
5) Claims: call Edge Function `extract-claims` (OpenRouter, strict JSON, fallback in fallback.ts) -> list of claims
   (education, work, skills, character e.g. "works under pressure"), each status "Claimed". Skill claims that
   match a lab show "Prove it" -> /verify?skill=...  Others show "Verification coming (roadmap)".
6) Career goal (optional select) -> finish -> their wallet.

## STEP 4 — Wallet + jobs for the NEW user
- Wallet shows dark hero card (their name, NIN pill, counts), sections Education / Work / Skills / Character,
  every item with Verified / Claimed / Needs review pill, newly earned card glows (?new=).
- "Find matching jobs": list of seed jobs (include a few marked "Found on the web (simulated)"), each with
  matched vs missing verified skills. Toggle "Manual" vs "Auto-pilot (simulated)". Manual: "Apply with Vouch"
  shows a preview of the application built ONLY from verified items, then send. Auto-pilot: shows a simulated
  "Agent applied to 2 jobs, emailed you (simulated)" log.
- "Share my Vouch": checkboxes to choose which items are visible -> copy link /v/<slug>?items=... read-only view.

## STEP 5 — Employer journey (src/app/StartEmployer.tsx + Employer.tsx)
- Simulated sign-in -> business name + type (Barber shop, School, Shop/SME, Startup, Other) -> verification:
  "CAC number (optional)" OR "phone + location check" (both simulated) -> "Verified business (simulated)" badge.
- Post a job (title, trade, required skills) or use a sample job.
- Candidate list: RICH seed in src/lib/seed.ts — at least 12 fictional candidates across trades (barbers,
  teachers, developers, data analysts, IT support, sales) with mixed Verified/Claimed items, sorted by match %
  then integrity. The new user appears too if they applied.
- Open a candidate -> their shared Vouch view -> buttons "Invite to interview" and "Hire" (simulated confirmation).

## STEP 6 — Only if time before 10:30: landing page per docs/LANDING_BRIEF.md (keep current one otherwise).

## STOP RULES
Do not add libraries. Do not touch the design tokens. If a step will take >30 min, tell me first.
