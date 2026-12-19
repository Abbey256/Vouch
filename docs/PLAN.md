# PLAN.md — Vouch MVP

## Problem
Nigerian employers are flooded with AI-written CVs they cannot trust, so they fall back on referrals.
64% of Nigerian graduates are unemployed (Jobberman & Mastercard Foundation, Dec 2026).
Skilled people without connections get missed.

## Users
- Jobseeker: e.g. sample graduate "Tunde Ade", Ilorin (fictional)
- Employer: e.g. a Kwara SME that wants 3 trusted candidates, not 300 CVs

## The one demo loop (must work every time)
1. Open sample wallet /u/tunde-ade  (projects, endorsements, 1 existing verified card)
2. /jobs → "Operations Assistant – Ilorin SME" shows: "You have 1 of 2 verified skills. Verify Business Operations (Excel) now →"
3. /lab → pre-flight (fullscreen, single screen, tab check) → 3-min practical task
4. Submit → AI asks 2 questions about THEIR answer (35s each, paste disabled)
5. Verdict → new Verified Skill Card animates into the wallet, with integrity log
6. "I want this" → one-tap apply with proof
7. /employer/:jobId → "3 verified candidates", ranked by proof

Live "wow" moment: switch tab during the lab → red Integrity flag appears and is recorded on the card.

## AI Examiner (3 Edge Functions, JSON out)
1. generate-lab(skill) → { skillName, taskTitle, scenario, brokenArtifact, rubric, expectedConcept }
2. inspect-interrogate(brokenArtifact, submission) → { initialScore, feedback, questions:[{id, question, mustMention}] x2 }
3. final-verdict(submission, answers, telemetry) → { status, confidence, badgeSummary, transcriptSummary }
Telemetry: { tabExits, fullscreenExits, extendedScreen, pasteAttempts, faceIssues?, phoneHits? }

## Schedule
- Fri 13:00–15:00  Scaffold, seed, DEPLOY to Vercel, Wallet + Jobs (with skill gap) + Employer view
- Fri 15:00–19:00  AI Examiner loop (3 functions) + countdown questions + save card
- Fri evening      useProctorGuard (fullscreen, visibilitychange, blur, isExtended) + Stage Demo Mode
- Fri 16:30        PUSH everything to public GitHub (organiser instruction)
- Sat 08:00–10:30  Bug fixes, Wi-Fi fallback, mobile check (webcam only if all else works)
- Sat 10:30        FEATURE FREEZE. README, video (≤2 min), 5 slides PDF
- Sat 11:30        Test demo link + repo in a private/incognito window
- Sat 13:20        SUBMISSIONS CLOSE (hard, no late entries). Submit by 12:45.
Submit: public GitHub link, public demo link, project name, one-line description, AI agents used.
README must say: what it does, how to run it, AI agents/tools used, open-source code used.
OpenRouter key expires Sat 17:00; allowed models only: qwen/qwen3-coder (default), qwen/qwen3-coder-next,
moonshotai/kimi-k2.7-code, anthropic/claude-haiku-5.5, anthropic/claude-sonnet-5.5.

## Honest limits (say these if asked)
- Browser can detect tab/fullscreen exits and extended screens (Chrome/Edge only).
- It cannot detect mirrored screens or reliably block phones. The real check is the AI questions
  about the candidate's own work.

## Judging map
Impact 25% · Building with AI agents 25% (docs/AGENT_LOG.md!) · Innovation 20% · Feasibility 15% · Presentation 15%

## Future (slides only)
Vouch Agent that finds jobs and applies with verified proof · NIN / school record checks ·
trust layer for platforms like Jobberman · Kwara employers pilot after the summit.
