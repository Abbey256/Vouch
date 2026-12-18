# PROMPTS.md — feed ONE at a time. Review diff → test → commit → log.

Use Copilot Chat in AGENT mode. Start every prompt with: "Read AGENTS.md, docs/PLAN.md and docs/DESIGN.md first."
Use PLAN/ask mode for Prompt 1 so it cannot edit files.

1. PLAN ONLY (no code): "Review the docs. Write docs/TASKS.md: an ordered checklist with exact file paths
   for the demo loop. List risks and questions. Do not write code."
2. SCAFFOLD: "Create the Vite React TS project with Tailwind, shadcn/ui, lucide-react, framer-motion,
   React Router, following the folder structure. Add docs/DESIGN.md tokens to tailwind config. Empty route
   pages only. npm run build must pass." → commit 01-scaffold → deploy to Vercel now.
3. SEED: "Create lib/types.ts and lib/seed.ts: 1 profile (tunde-ade, fictional), 3 projects,
   2 endorsements, 1 verified card (JavaScript Bug Fix), 3 Kwara jobs with required skills,
   2 lab templates. Plus supabase/migrations SQL for the 5 tables." → commit 02-seed
4. WALLET: "Build /u/:slug and SkillCard + IntegrityBadge per docs/DESIGN.md, reading seed data.
   Check 375px width." → commit 03-wallet
5. JOBS + SKILL GAP: "Build /jobs: each job shows matched vs missing verified skills and a
   'Verify <skill> now' button to /verify. 'I want this' saves an application." → commit 04-jobs
6. EMPLOYER: "Build /employer/:jobId: 'N verified candidates', ranked by verified skill match,
   each with skill cards + integrity summary." → commit 05-employer
7. EDGE FUNCTIONS: "Create supabase/functions/generate-lab with strict JSON schema validation and
   lib/fallback.ts deterministic response. Key from env only." Test it. Then inspect-interrogate,
   then final-verdict — one prompt each. → commit 06-07-08
8. LAB UI: "Build /lab/:sessionId dark screen: task → submit → 2 questions with 35s CountdownRing,
   paste disabled → verdict → save card → redirect to wallet with new card animation." → commit 09-lab
9. PROCTOR: "Create hooks/useProctorGuard.ts: requestFullscreen, fullscreenchange,
   visibilitychange, blur, paste attempts, guarded 'isExtended' in window.screen, stageDemoMode
   toggle. Return telemetry. Show small status bar." Test by switching tabs. → commit 10-proctor
10. (OPTIONAL Sat) useVisionGuard.ts with MediaPipe FaceDetector only, labelled experimental.

Bug prompt template: "Symptom: ___. Where: file/route ___. Expected: ___. Fix only this."
