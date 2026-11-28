# ResolveOps AI

A personal portfolio project for a simulated ecommerce support desk: authorized order tools, policy retrieval with sources, human-approved drafts and recoverable dispatch. No client deployment or business outcomes are claimed.

**Current stage: local initialization.** The React shell and Fastify health endpoint run. Ticket intake, authentication, database, AI, n8n execution and email sending are not implemented. See [PROJECT_STATUS.md](PROJECT_STATUS.md).

## Run locally

Use Node 24.15+ within the 24.x line and npm 11. From this repository:

```powershell
npm ci
npm run dev:gateway
```

In another terminal, `npm run dev:web`, then open http://127.0.0.1:5173 and use Check local gateway. The default gateway is http://127.0.0.1:3001/api/health. Vite proxies `/api` during development; if you change the gateway port, update the proxy. No .env is needed. If later needed, copy .env.example to .env and keep it local.

```powershell
npm run check
```

This runs static checks, one gateway boundary test, 22 offline reference tests and builds both workspaces. `npm run build` creates artifacts locally; it does not deploy. Gateway production entry after build: `npm run start -w @resolveops/gateway` (still localhost only).

## Project map

| Path                         | Purpose                                                                     |
| ---------------------------- | --------------------------------------------------------------------------- |
| apps/review-desk             | React/TypeScript/Vite development shell; future review interface            |
| services/gateway             | Fastify API skeleton; future auth, transactions and read adapters           |
| database/schema.proposed.sql | Preserved, unexecuted database proposal; not a migration                    |
| n8n/workflow-blueprints.json | Design specifications, not importable workflow exports                      |
| contracts, prompts           | AI output contract, illustrative HTTP examples and investigator prompt      |
| tests/reference, fixtures    | Offline state simulation and synthetic examples                             |
| scripts                      | Repository safety/structure validation                                      |
| docs                         | Product, architecture, development, tooling and integration source of truth |
| .agents, .claude, .codex     | Canonical skill, Claude bridge and inactive MCP examples                    |

Read [specification](docs/PROJECT_SPECIFICATION.md), [architecture](docs/ARCHITECTURE.md), [development guide](docs/DEVELOPMENT.md), and [tool research](docs/TOOLING.md). The initialization report includes the actual file tree and validation results. No Docker stack or live service is started; deployment waits for later authorization. The owner authorized the initial commit and public source publication on 2026-11-28 at [phamhunggwork-cpu/resolveops-ai](https://github.com/phamhunggwork-cpu/resolveops-ai).
