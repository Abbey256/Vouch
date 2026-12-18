# AGENT_LOG.md — How I directed, checked and fixed my AI agent
(Judging: "Building with AI agents" = 25%. Log as you go. Screenshot good examples for slides.)

Agent(s) used: GitHub Copilot (VS Code, agent mode) · LLM in app: OpenRouter → model ______ · Other tools: OpenRouter, Supabase, Vercel, shadcn/ui, MediaPipe

| # | Time | What I asked | What the agent did / got wrong | How I checked/tested | What I fixed or decided myself | Commit |
|---|------|--------------|-------------------------------|----------------------|-------------------------------|--------|
| 1 | 18 Dec 2026 | "Run Prompt 2: scaffold the Vite React TypeScript app." | Created the Vite app, empty route pages, Tailwind tokens, shadcn config, and router. Corrected the Windows scaffold path. | `npm run build` passed; removed TypeScript 7's unsupported `baseUrl` setting after the first build failed. | Kept React 18 and React Router v6; removed the starter screen and Oxlint template. `npm audit` reports two React Router advisories; its suggested fix is a major-version upgrade, so v6 stays locked. | 01-scaffold |
| 2 |      |              |                               |                      |                               |        |
| 3 |      |              |                               |                      |                               |        |

## Key human decisions (for slide 4)
- Chose "detect and flag" over "block" because browsers cannot block phones (honest claim).
- Moved LLM calls to Edge Functions so the API key is never in the browser.
- Added a deterministic fallback so the live demo survives Wi-Fi drops.
- 
