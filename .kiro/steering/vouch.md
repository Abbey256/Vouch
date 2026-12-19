---
inclusion: always
---
# Vouch steering
Always follow these project documents. They override your own defaults:
#[[file:AGENTS.md]]
#[[file:docs/DESIGN.md]]
#[[file:docs/PLAN.md]]

Do one task per request, do not invent design or features, use sample data only,
and say "detects and flags" (never "blocks") for anti-cheat.

Work from .kiro/specs/vouch-mvp/tasks.md, one task at a time. After each task: npm run build, list
changed files, add an AGENT_LOG row with `ME: ?` in the decision column, then stop and wait for the human.
Default model for the app's AI Examiner: openai/gpt-oss-20b via Groq from Supabase Edge Functions.
