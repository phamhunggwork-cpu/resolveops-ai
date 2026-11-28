# Integration contracts and implementation gates

No live integration is connected. See contracts/integrations.http for illustrative official API request/response shapes; responses there are synthetic. See contracts/investigation-output.schema.json for the AI JSON contract and prompts/investigator.txt for its boundary.

| Boundary     | Target contract / controls                                                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Intake       | POST /v1/intake; validated envelope, authenticated context, unique provider/event + hash; persist before 202, replay same hash returns receipt                     |
| Staff review | Staff JWT + DB membership; expected ticket revision/draft hash; reviewer/owner only; atomic approval/outbox; no GET approval                                       |
| Tool gateway | Fixed org/case/revision, verified customer/order mapping; read-only allowlist; minimal evidence or typed error                                                     |
| Policies     | Approved sources only; version/effective filter in DB; embeddings dimension/model match; citations must be returned evidence                                       |
| Dispatch     | Frozen server-derived recipient/payload, stable Idempotency-Key; Retry-After; distinguish transient/permanent/409 variants; >23h ambiguity -> human reconciliation |
| Callback     | Verify provider signature on raw bytes, timestamp and event dedup; monotonic state handling for out-of-order events                                                |

WooCommerce GET /wp-json/wc/v3/orders/{id} and /products use read-only key over HTTPS, never URL secrets. Gmail uses a dedicated test mailbox with least sufficient OAuth scopes. OpenAI tool calling uses Responses for baseline gpt-6.1-terra; model availability must be checked at implementation. Embeddings text-embedding-3-small with explicit dimension 1536 is the proposal. No provider SDK is installed until used. Resend POST /emails is deterministic and requires actual sending authorization. Slack is internal notification only, not approval authority. Supabase Auth/RLS and server-only privileged client need separate tenant tests.

The proposed endpoints above do not exist yet. A successful localhost health check proves none of these integrations. Provider credentials, OAuth approval, sandbox store and database project remain user-provided setup work later; no production resources should be inspected to fill gaps.
