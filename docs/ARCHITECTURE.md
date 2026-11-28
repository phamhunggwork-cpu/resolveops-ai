# Architecture and decisions

```mermaid
flowchart LR
  UI[React staff review desk] --> G[TypeScript gateway]
  IN[Gmail / verified intake] --> G
  G --> DB[(Supabase PostgreSQL / Auth / pgvector)]
  G --> N[n8n orchestration]
  N --> T[Case-bound read tools via gateway]
  T --> W[WooCommerce read-only]
  T --> DB
  N --> L[LLM investigator]
  N --> D[Draft for human review]
  D --> UI
  G --> O[Approved immutable outbox]
  O --> S[Deterministic dispatch]
  S --> E[Resend / delivery events]
```

The diagram is the target, not a claim of running integrations. Current runtime: browser shell -> Vite development proxy -> public localhost health endpoint. No auth or business endpoint is exposed.

## ADR-001 — npm workspace, two applications (accepted 2026-11-28)

One React app and one gateway service; npm's built-in workspaces avoid additional orchestration tooling. No shared package until real contracts are used by both applications. Preserve technical proposals and reference tests; do not copy LeadFlow business logic, credentials or its approval-heavy agent instructions. Root D:/Workspace is not a Git repository and resolveops-ai did not exist at inspection.

## ADR-002 — gateway framework (accepted 2026-11-28)

Fastify 5 supplies request lifecycle and local injection testing with a small setup. Express is a credible alternative familiar from LeadFlow, but not a confirmed ResolveOps requirement. Fastify's injection test is useful before external integrations. TypeScript strict ESM; Zod for configuration/external contracts. No extra CORS/auth/logging libraries are installed without a concrete endpoint need. Public health is localhost-only and reveals no credentials or dependency health claim.

## ADR-003 — orchestration and state (confirmed blueprint)

n8n orchestrates one investigator and separate deterministic flows. PostgreSQL is durable state; approve+outbox is one transaction, event replay is idempotent, worker leases need fencing. Service key bypasses RLS, so the gateway still enforces org authorization. Current proposed SQL is not runtime-verified and must become a reviewed migration later. DB schema, reference simulation and actual production implementation must never be presented as interchangeable.

## ADR-004 — scope and deferred components

No Redis, ORM, multi-agent framework, production Docker stack or MCP runtime in the initial shell. Raw order data is not embedded. Policies carry active/effective version and provenance. Read tools enforce case identity before returning minimal facts. All customer messages require exact-version approval; accepted is not delivered, ambiguous sends require reconciliation. Material changes are recorded here with reason and migration/test implications.
