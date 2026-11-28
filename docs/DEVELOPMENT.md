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

## GitHub Flow

Adopted by the owner on 2026-11-28 for this solo portfolio repository. Main is the only long-lived branch and holds the latest integrated source that passes the checks appropriate to implemented behavior. Source publication and CI do not authorize deployment or provider operations. Commit, push, open PRs and merge only when covered by the current task or existing user authorization; a local edit request alone does not authorize publishing it.

Use short-lived `codex/<task-or-change>` branches, normally one or two focused working days. Examples: `codex/chore-ci-baseline`, `codex/t06-durable-intake`, `codex/fix-stale-approval`, `codex/docs-local-setup`. Keep one active implementation branch by default. Roadmap tasks map to Txx and requirement IDs; a task may span multiple independently verifiable PRs. Do not keep a milestone-sized branch or introduce develop/release branches without a concrete maintenance need and recorded decision.

1. Read AGENTS.md, PROJECT_STATUS.md, relevant requirements, task prerequisites and acceptance criteria. Inspect status and preserve user edits before switching branches.
2. From clean main, fetch/pull with fast-forward only and create the task branch. If main is not clean or has diverged, resolve the specific situation without discarding work or rewriting published history.
3. Implement one bounded change with relevant tests and documentation. Use small `feat`, `fix`, `docs` or `chore` commits, optionally scoped: `feat(intake): persist events with replay protection`. Push only authorized source; use a Draft PR for unfinished work.
4. Update PROJECT_STATUS.md with actual behavior, checks, gaps and next task. Update the planning actuals when roadmap work is performed; preserve historical baseline estimates. Architecture changes also require rationale in ARCHITECTURE.md. Historical planning notes about untracked source or the CRLF failure are baseline evidence; root PROJECT_STATUS.md is current truth.
5. Before marking the PR ready, run targeted checks and full `npm run check`, inspect the complete diff and record evidence in the PR template. Use the latest main as the base; when main moves, merge origin/main into the task branch and rerun affected checks. Avoid rebasing/force-pushing published branches by default.
6. Resolve discussions, verify the latest PR checks and relevant acceptance evidence, then squash merge into main. Use a meaningful PR title as the squash commit title. The owner retains merge authority; an agent may perform the diff review and merge when covered by user authorization. Do not invent an external approving review or require another confirmation when existing authorization already covers the action.
7. GitHub deletes the merged remote branch. Switch local work to main, pull with `--ff-only`, verify a clean status and remove the local task branch once its work is confirmed in the squash commit. Squash merges may cause `git branch -d` to refuse deletion; do not force-delete until checking the merged PR and local branch for extra work.

Example start, after the task prerequisites have passed and the working tree is clean:

```powershell
git switch main
git pull --ff-only
git switch -c codex/t06-durable-intake
# Implement and run the relevant boundary tests.
npm run check
git add <explicit-task-files>
git commit -m "feat(intake): persist events with replay protection"
git push -u origin codex/t06-durable-intake
```

Create a PR targeting main. The PR records the concrete before/after behavior, Task/Requirement IDs (or repository maintenance scope), checks and target/environment, remaining gaps and relevant recovery considerations. Documentation accompanying behavior belongs in the same PR. A prerequisite or test blocked by access remains explicitly blocked, not passed.

## CI and main protection

`.github/workflows/ci.yml` runs on every PR targeting main and every push to main, without path exclusions. The single stable required job name is `repository-check`. It uses an Ubuntu runner, Node 24.15.0 and npm 11.12.1, runs `npm ci` followed by `npm run check`, and has a bounded timeout. npm is selected through npx without changing local/global npm settings. Actions are pinned to verified full commit SHAs; review upstream releases before updating them.

The workflow has only `contents: read`, does not persist checkout credentials and requires no repository/provider secrets. It performs repository validation, Biome, typechecking, the gateway test, offline reference tests and both builds. It does not deploy, send messages, provision resources or claim database, browser, n8n, real-model or provider coverage. Use ordinary `pull_request`, not privileged `pull_request_target`, for running PR code.

Main branch protection requires:

- A pull request before merging, with zero required external approvals while the project has one developer. The full diff must be reviewed by the owner or an agent acting within owner-authorized scope. Add an external approval requirement when a regular second reviewer exists.
- A successful `repository-check` from GitHub Actions on an up-to-date PR. Keep this job name unique across workflows. Configure it only after a real successful run; do not silently rename/remove a required check.
- Resolved conversations and linear commit history. Repository merge settings permit squash only and automatically delete merged branches.
- Enforcement for administrators, with force pushes and deletion disabled. Do not disable protection or bypass a failing check to complete a task.

Read GitHub's actual settings when verifying enforcement; these live settings are not enforced by Markdown. For initial setup, validate CI on a real PR, enable protection and then merge through that PR. Subsequent CI or governance edits follow the same flow.

## Boundary evidence and milestone tags

Green CI is the baseline merge requirement. Add checks and evidence alongside the boundary they exercise: disposable DB rebuild and grants/RLS/tenant negatives for database/auth changes; replay/stale/concurrency/rollback/fencing for intake/approval/outbox; browser interaction for review UI; actual workflow/schema/tool-budget/evidence tests for n8n/AI. Provider tests use authorized sandboxes; keep unavailable real-provider acceptance explicitly open. A safely isolated, tested increment may merge before its milestone is complete, but cannot claim that milestone's acceptance.

Group roadmap tasks in GitHub Milestones when project tracking is established. Create annotated tags on verified main commits only after all corresponding milestone criteria and reserve fixes have passed:

| Milestone | Suggested tag                  | Required outcome                                                         |
| --------- | ------------------------------ | ------------------------------------------------------------------------ |
| M1        | `milestone/m1-foundation`      | Executed disposable DB/Auth/RLS gates                                    |
| M2        | `milestone/m2-deterministic`   | Durable intake/manual review/outbox/stub with race and recovery evidence |
| M3        | `milestone/m3-evidence`        | Authorized facts and current policy retrieval                            |
| M4        | `milestone/m4-investigator`    | Bounded actual n8n investigator and evidence guards                      |
| M5        | `milestone/m5-local-mvp`       | Local AI MVP, evaluation/recovery evidence; sender stub explicit         |
| M6        | `milestone/m6-integrated-demo` | Authorized provider demo and clean workflow import                       |
| M7        | `milestone/m7-portfolio`       | Fresh setup and verified, sanitized portfolio artifacts                  |

Milestones are evidence gates, not dates or release branches. Published tags are immutable; create a new tag for a corrected checkpoint. Release publication and deployment remain separate authorized actions. Revert incorrect source through a new PR or submit a fix; reverting Git does not undo database migrations or external messages. Use an explicit recovery plan for those effects.

Official references checked 2026-11-28: [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow), [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), [Node.js CI](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs).
