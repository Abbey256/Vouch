# Vouch demo loop — ordered task checklist

## 1. Scaffold the app and deploy the empty routes
- [ ] Create the React 18, Vite, strict TypeScript app and configure Tailwind, shadcn/ui, lucide-react, framer-motion, and React Router.
- [ ] Add the locked design tokens to `tailwind.config.ts` and global styles to `src/index.css`.
- [ ] Create the route shell in `src/App.tsx` and entry point in `src/main.tsx`.
- [ ] Add empty route components: `src/app/Home.tsx`, `src/app/Wallet.tsx`, `src/app/Verify.tsx`, `src/app/Lab.tsx`, `src/app/Jobs.tsx`, and `src/app/Employer.tsx`.
- [ ] Create a public GitHub repository and add a `README.md` placeholder covering what Vouch does, how to run it, AI agents and tools used, and open-source code used.
- [ ] Push each working step to the public repository; make a full push at 16:30 Friday.
- [ ] Confirm `npm run build` succeeds, then deploy the scaffold to Vercel.

## 2. Add sample data and the database schema
- [ ] Define shared types in `src/lib/types.ts`.
- [ ] Add fictional sample profile, wallet items, verified card, jobs, and lab templates in `src/lib/seed.ts`.
- [ ] Create the five-table schema in `supabase/migrations/001_initial_schema.sql`.
- [ ] Keep all demo data fictional and within the two allowed skill categories.

## 3. Build the demo hub and verification entry
- [ ] Implement `/` in `src/app/Home.tsx` as a zero-login demo hub with three buttons: Sample Wallet, Verify a Skill, and Employer View.
- [ ] Implement `/verify` in `src/app/Verify.tsx` so a candidate chooses one of the two allowed skills and then starts the lab.

## 4. Build the candidate wallet
- [ ] Implement `/u/:slug` in `src/app/Wallet.tsx`, reading the sample data.
- [ ] Build `src/components/SkillCard.tsx` and `src/components/IntegrityBadge.tsx` using the locked design system.
- [ ] Stack the wallet cards in Apple Wallet style, with about 64px of each card visible; tap/click lifts and expands a card.
- [ ] Animate a new skill card sliding up into the stack with the docs/DESIGN.md soft glow (400ms).
- [ ] Verify the wallet layout at 375px wide.

## 5. Build jobs and the skill-gap application flow
- [ ] Implement `/jobs` in `src/app/Jobs.tsx`, showing verified-skill matches and missing skills for each sample job.
- [ ] Link each missing skill's “Verify … now” action to `/verify`.
- [ ] Make “I want this” persist an application with a proof snapshot in Supabase; fall back to `src/lib/seed.ts` data when persistence is unavailable.

## 6. Build the employer view
- [ ] Implement `/employer/:jobId` in `src/app/Employer.tsx`.
- [ ] Rank sample candidates by verified-skill match and show their skill cards and integrity summary.

## 7. Implement the AI Examiner Edge Functions
- [ ] Add `supabase/functions/generate-lab/index.ts` for validated JSON task generation.
- [ ] Add deterministic fallback responses in `src/lib/fallback.ts`; keep the OpenRouter key in the Edge Function environment only.
- [ ] Test `generate-lab`, then add and test `supabase/functions/inspect-interrogate/index.ts`.
- [ ] Add and test `supabase/functions/final-verdict/index.ts`; validate each function's JSON output and use its deterministic fallback on failure.

## 8. Build the verification lab loop
- [ ] Implement the pre-flight and practical-task flow in `src/app/Lab.tsx`, using the lab-only dark design tokens.
- [ ] Add `src/components/CountdownRing.tsx` for the two 35-second follow-up questions.
- [ ] Connect submission, the two questions about the candidate's own answer, verdict, and saving the resulting card to Supabase, with `src/lib/seed.ts` as fallback.
- [ ] Animate the new card into the wallet and confirm the candidate can continue to apply with proof.
- [ ] Show the laptop-required message on small screens.

## 9. Add integrity telemetry and the live demo moment
- [ ] Implement `src/hooks/useProctorGuard.ts` for the planned fullscreen, visibility, blur, paste-attempt, and extended-screen telemetry, including the stage-demo toggle.
- [ ] Display the integrity status in the lab and record telemetry with the verdict/card.
- [ ] Test in Chrome: switch tabs and confirm the exit is detected and flagged in the recorded integrity summary.

## 10. Final demo-loop verification
- [ ] Walk the complete flow: `/` demo hub → sample wallet → jobs and skill gap → `/verify` skill selection → lab → verdict and saved card → one-tap application → employer ranking.
- [ ] Check the supported mobile layouts at 375px; verify the lab's small-screen message.
- [ ] Run `npm run build` and confirm the deployed Vercel demo works over HTTPS.

## Confirmed decisions and deadlines
- Submission deadline: Saturday 19 December at 13:20.
- Feature freeze: Saturday at 10:30; private/incognito demo test: Saturday at 11:30.
- Use Supabase persistence with seed data as the fallback.
- Use Chrome for the demo.

## Risks
- Fullscreen, visibility, blur, and extended-screen signals vary by browser and user permissions; present them as detection signals, not guarantees.
- Network failure or invalid model output can interrupt verification unless every Edge Function validates its JSON and has a deterministic fallback.
- Supabase persistence and seed fallback must use compatible data shapes for applications and newly earned cards.
- The lab is desktop-only by design, while wallet, jobs, and employer views must remain usable at 375px.
- Vercel HTTPS deployment and Supabase Edge Function environment configuration are prerequisites for testing the full live flow.
