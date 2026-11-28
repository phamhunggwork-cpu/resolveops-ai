# Project requirement summary

Source order: current user instructions; this normalized specification; architecture decisions; preserved technical blueprint files. The original 18-section research report remains at D:/Workspace/Upwork/resolveops-ai-blueprint/REPORT.vi.html, outside this repository. Its market analysis and personal profile are deliberately not copied into future publishable source. The original blueprint remains unchanged.

| Category          | Confirmed requirement                                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overview / vision | ResolveOps AI, staff support and order exception desk for a simulated online store                                                                                                    |
| Objectives        | Demonstrate n8n orchestration, read-tool calling, source-grounded policy retrieval, secure integration and recoverable workflows                                                      |
| Features          | Durable intake, case/revision ledger, read-only order/product tools, current policy retrieval, cited drafts, approval/rejection, immutable outbox, delivery states and error recovery |
| Roles             | Staff operator, reviewer, owner; customers submit but never access staff tools                                                                                                        |
| Main flow         | Receive -> persist -> authorized reads -> structured draft -> reviewer approves exact version -> deterministic dispatch -> reconcile                                                  |
| Constraints       | Single store/language; one investigator; bounded tools; n8n + TypeScript gateway + React + Supabase/PostgreSQL/pgvector                                                               |
| Integrations      | WooCommerce read-only, LLM/embeddings, Gmail intake, Resend outbound/events, Slack internal notifications; later sandbox authorization needed                                         |
| Outputs           | Runnable system, sanitized actual workflow exports, schema/migrations, API docs, evaluation, setup, video and screenshots after implementation                                        |
| Security          | Verified identity and org; RLS/grants; no model-chosen recipient/tenant; no secret in frontend/logs; human approval; retry/idempotency/lease fencing                                  |
| Nonfunctional     | Maintainability, bounded latency/cost, auditability, controlled recovery; measured targets before making claims                                                                       |
| Risks             | Incorrect retrieval/facts; stale approval; duplicate/ambiguous send; tenant leak; OAuth/quota changes; missing deployment experience                                                  |
| Scale             | One store/worker first; Redis, multiple agents and ANN indexes only after measurement                                                                                                 |

Out of MVP: automatic replies, refunds/payment/cancel/order edits, carrier ETA, voice/WhatsApp, multi-tenant SaaS onboarding, arbitrary browsing and OCR. Retain org isolation in the data model even for one demo store.

Assumptions: synthetic store/data, staff review of every reply, WooCommerce sandbox available later; token budgets and performance targets are hypotheses. Unknown: provider accounts/scopes, installed n8n runtime version, user-approved hosting budget, pilot feedback. No credentials, cloud project or live customer evidence is needed for this initialization.

This task creates the development foundation only. It does not authorize implementing every feature, publishing or connecting production.
