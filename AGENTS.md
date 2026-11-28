# ResolveOps AI instructions

Personal portfolio project: staff support desk using authorized order facts, versioned policy retrieval, human-reviewed drafts and deterministic dispatch. Initialization only; no business endpoints or live integrations exist yet.

## Read and navigate

- Read PROJECT_STATUS.md and relevant docs before a task. docs/PROJECT_SPECIFICATION.md is the product source of truth; docs/ARCHITECTURE.md records boundaries and ADRs. User instructions take precedence.
- apps/review-desk: React/Vite UI. services/gateway: Fastify/TypeScript API. n8n: workflow specifications until real sanitized exports exist. database: proposed schema only. tests/reference: offline executable specification, not production domain code.
- docs/DEVELOPMENT.md describes commands, directory ownership and agent handoffs. docs/TOOLING.md records researched versions and tool recommendations.

## Commands and conventions

- Node 24.15+, npm 11. npm ci; npm run dev:gateway; npm run dev:web (separate terminals).
- npm run check verifies repository, Biome, typechecking, gateway test, reference tests and builds. Run targeted checks during edits; full check before handoff.
- Strict TypeScript; ESM; camelCase variables/functions, PascalCase React components, kebab-case files/directories. Preserve existing consistent names. Use structured validation at external boundaries.
- SQL uses snake_case, composite org/entity foreign keys and UTC timestamptz. Proposed schema is not a migration. Use current Supabase CLI/help and sandbox verification when migrations become authorized.

## Invariants

- Never expose server secrets to VITE_ variables, prompts, logs, fixtures or workflow exports. Never read unrelated .env files. Use synthetic data.
- Derive org/customer identity from verified server context. An email From or order ID is not authorization. RLS plus grants; privileged server queries also require explicit tenant predicates.
- Agent tools are read-only and case-bound. No autonomous sending, refunds, cancellation, order edits or arbitrary SQL/URLs. Every customer send needs approval of exact draft hash/version and current ticket revision.
- Persist before acknowledgement. Stable event IDs/payload hashes, atomic approval/outbox, immutable payload and lease fencing are required implementation gates. No exactly-once delivery claims.
- Classify transient/permanent failures; honor Retry-After. Keep provider key/payload stable. Ambiguous email outcomes beyond 23h require reconciliation. Accepted is not delivered.
- Never report reference unit tests as integration, RLS, real-agent or production evidence.

## Work and Git

- Product scope remains local initialization. The owner authorized public GitHub source publication and repository CI/main protection setup. Deployment, production access, global settings and paid resources still require their own authorization.
- Follow GitHub Flow in docs/DEVELOPMENT.md: main is the only long-lived branch; start a short-lived codex/<task-or-change> branch from updated main. Never push directly or force-push to main, bypass protection, or merge failing checks.
- Inspect git status and preserve user edits. Commit/push/PR/merge only within the user's authorized scope; existing authorization remains effective. Use small feat/fix/docs/chore commits. Publish changes through a PR, review its diff, require repository-check plus relevant boundary evidence, then squash merge and delete the branch.
- Keep one active implementation branch by default. Map roadmap work to Txx/requirements and milestone; split only into independently verifiable PRs. Tags mark achieved milestone criteria, not elapsed Dxx dates. Never move a published milestone tag or claim merge/tag means deployment.
- Main protection requires PRs, up-to-date passing repository-check, resolved conversations and linear history; it applies to administrators and blocks force pushes/deletion. Solo development requires zero external approvals, but complete diff review remains mandatory. An agent may review and merge within user-authorized scope; the owner retains merge authority. Never weaken these rules to unblock work; report the actual blocker.
- Update PROJECT_STATUS.md with implemented behavior, checks and next task. Record material architecture changes and rationale in docs/ARCHITECTURE.md; ask only when a change conflicts with confirmed scope or needs missing authorization.
- Keep one canonical skill in .agents/skills. Claude's wrapper points there. Do not create redundant instruction sets, speculative modules or empty directories. Coordinate agents with disjoint files/worktrees; do not spawn agents unless requested.
