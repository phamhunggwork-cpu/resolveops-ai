# Development and agent handoff

## Commands

Run from root: npm ci; npm run dev:gateway; npm run dev:web (separate terminals); npm run check; npm run format; npm audit. No credentials for the initial shell. npm scripts use portable Node/npm commands; do not add shell-specific rm/cp commands. Match Node types to Node 24. Pin direct dependencies and commit the lockfile when committing becomes requested.

## Directory boundaries

UI components/state belong in apps/review-desk/src; no server keys or privileged database writes. Gateway transport/config and future feature modules belong in services/gateway/src; no provider keys in response bodies. Create auth/intake/knowledge/approval modules only when implementing those slices. contracts holds external/AI schemas, not secrets. database holds the unexecuted proposal until a Supabase sandbox migration workflow is verified; don't run it against an existing project. n8n holds blueprint now and sanitized exports later, not credentials or production execution dumps. tests/reference is an offline oracle of selected invariants; don't import its in-memory Desk into production. fixtures are synthetic only.

## Agent entry points and validation

Open THIS repository root as the project in each agent. Codex reads AGENTS.md and .agents/skills. Claude reads CLAUDE.md importing @AGENTS.md; its .claude/skills wrapper explicitly reads the canonical integration skill. Antigravity current docs support AGENTS.md and .agents/skills in App/CLI/IDE. No GEMINI.md/rules/workflows copies are needed. Runtime discovery is not tested in a fresh session of each product; verify in the agent's skill/customization list and ask it to summarize the invariants. Older client versions can differ. No global config has been changed.

## Work sequence

Inspect git status, read PROJECT_STATUS and only relevant docs; implement one authorized slice; use the integration skill for API/tool changes; run relevant checks; record observed results and the next task. Prefer readable TypeScript, explicit state transitions, typed failures and parameterized SQL. New business endpoints need input/output validation, authorization, org checks and failure tests before exposure. Use feat/fix/docs/chore commit prefixes when asked to commit. Do not overwrite another agent's changes; reserve distinct files or use worktrees. No delegation by default.

## Testing and release boundaries

The gateway inject test checks health plus absence of a pretend intake endpoint. Reference tests exercise only in-memory dedup/approval/retry. Real database/RLS/concurrency, n8n import/execution, real LLM evaluation and browser behavior are separate future gates. npm build is a compile/bundle check, not a deployment or UI E2E test. No production deploy flow exists yet.

Next implementation order: deterministic durable intake -> manual draft/review/outbox -> read tools and policy ingestion -> AI -> failure/recovery -> staging/evaluation -> portfolio. Require explicit authorization for a live send, deployment or production access; existing user authorization remains effective within its stated scope.
