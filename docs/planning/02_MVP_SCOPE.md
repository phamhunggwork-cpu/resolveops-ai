# MVP Scope & Delivery Strategy

Bộ kế hoạch baseline 28/11/2026 (Asia/Saigon). Chỉ phân tích và lập kế hoạch; các task triển khai bên dưới chưa được thực hiện.

[Hiểu dự án](00_PROJECT_UNDERSTANDING.md) · [Requirements](01_REQUIREMENTS_TRACEABILITY.md) · [MVP](02_MVP_SCOPE.md) · [WBS](03_WBS_AND_BACKLOG.md) · [Ước lượng](04_ESTIMATION_AND_ASSUMPTIONS.md) · [Từng ngày](05_DAY_BY_DAY_ROADMAP.md) · [Milestones](06_MILESTONES_AND_DEPENDENCIES.md) · [Rủi ro](07_RISK_REGISTER.md) · [Kiểm thử](08_TESTING_AND_ACCEPTANCE_PLAN.md) · [Baseline/actuals](09_PROJECT_STATUS.md)

## M0 hiện tại và phân biệt các mốc

M0 là báo cáo/kế hoạch này; không tính lại effort đã dùng cho khởi tạo hay lập kế hoạch vào remaining schedule. **M2** là vertical slice deterministic đầu tiên (104h/26 ngày gồm reserve). **M5 local MVP** có AI/order/policy thật nhưng email sender stub (268h/67 ngày). **M6 integrated demo** thêm Gmail/Resend/signed callback/Slack và import sạch (328h/82 ngày), có điều kiện access G1–G6. **M7 portfolio-ready local artifact bundle** có setup/video/evaluation/handoff (352h/88 ngày), không đồng nghĩa published.

## MVP đề xuất: hai intents, một store, một ngôn ngữ

Input: authenticated synthetic intake envelope; verified org từ adapter credential, staff-attested synthetic customer/order mapping có provenance (T14), owner-approved policy text. Staff login qua verified JWT/membership. Output: persisted case, current facts + citations, versioned draft hoặc human escalation, exact-version approval/rejection, immutable outbox, stub acceptance/retry/reconciliation trail.

Core path: persist intake -> authorized order read + active/effective policy search -> one bounded n8n investigator -> validate schema/evidence -> staff reviews/edits -> reviewer approves hash/version/current revision -> atomic approval/outbox/audit -> deterministic stub dispatch -> safe retry/recovery. State lưu PostgreSQL; n8n wake có thể mất mà không mất case. Agent không gửi, không chọn recipient, không đổi order.

| Scope                                                                         | Có trong mốc nào | Cách chứng minh                                                                 |
| ----------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------- |
| Durable intake/replay/conflict, revisions                                     | M2               | Executed DB tests + browser; commit-before-ACK                                  |
| Manual draft/edit/reject/approve + immutable outbox                           | M2               | Role/hash/revision/race/rollback tests                                          |
| Status/returns; complaint/unknown/identity failure route human                | M5               | Dev + held-out real-model evaluation, visible source panel                      |
| Order tool + policy tool, approved sources/version/effective                  | M3/M5            | Woo sandbox GET, embedding/retrieval DB queries và evidence ledger              |
| Staff attestation cho synthetic demo mapping                                  | M3               | Authorized actor/provenance audit và negative tests; không full customer portal |
| One n8n investigator, tool budget, no shared memory                           | M4/M5            | Actual execution trace, one-case binding và stale-run test                      |
| Auth/grants/RLS/server org checks, concurrency/fencing/recovery, logs/restore | M1-M5            | Executed security matrix, kill/restore/drill logs                               |
| Fixture intake/sender stub                                                    | M2-M5            | Controlled sample data, conspicuous stub evidence label                         |
| Gmail mailbox + actual Resend send/callback + Slack alerts                    | M6               | Explicit authorized sandbox provider traces và test mailbox/callback            |
| Actual sanitized WF01-08/tools01-02, clean import                             | M6               | Export từ instance + import/runtime verification; no blueprint-as-export        |
| Runtime screenshot/video/setup/eval/known limitations                         | M7               | Fresh setup và artifact index                                                   |

Mandatory integrations cho local MVP: disposable Supabase/PostgreSQL/Auth/vector, n8n runtime, Woo read-only sandbox, LLM/embeddings với approved test budget. DB/RLS/transaction và human approval không được giả lập để gọi MVP Done. Fixture customer/messages, tiny approved policy corpus và outbound transport stub được mô phỏng có nhãn. Nếu chưa có Woo/model access, có thể tiếp tục stub development nhưng dừng gate M3/M4/M5, không claim complete.

Đây là scope cut đề xuất dựa trên source priority và hướng vertical slice trong DEVELOPMENT/PROJECT_STATUS. Spec vẫn chứa3 tools và Gmail/Resend/Slack; deferred items có traceability. Nếu định nghĩa MVP bắt buộc full mailbox integration, dùng **mốc M6** làm MVP:328h/82 ngày ở4h/ngày, không lấy268h của local MVP để quảng bá full integration.

## V1, future và out-of-scope

| Delivery     | Capability                                                                                                                               | Task/backlog                 | Ghi chú                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------- |
| V1/P1        | Product tool và product intent                                                                                                           | V101/V102                    | API0/1/many SKU, evidence theo claim type; extend held-out              |
| V1/P1        | Verified customer portal                                                                                                                 | V103                         | Thay staff-attestation bằng customer token flow; separate threat review |
| V1/P2        | Hosted staging và public portfolio publishing                                                                                            | V104                         | Budget/provider/hosting authorization riêng; không production SLA       |
| Future/P2    | Shopify adapter hợp lệ, hybrid retrieval, usability/pilot baseline                                                                       | V105                         | Research spike và re-estimate khi có use case/access                    |
| Future/P3    | HNSW/Redis/queue mode/MCP client reuse                                                                                                   | Chưa estimate implementation | Chỉ sau measurement/client need; không speculative modules              |
| Out of scope | Autonomous replies, refunds/payment/cancel/order edits, carrier ETA, voice/WhatsApp, OCR/arbitrary browsing, multi-store SaaS onboarding | Không có implementation task | Không mở quyền dù model confidence cao                                  |
| Out of scope | Incident correlation/RCA/blast radius/NexiGraph/OTel/K8s/CMDB                                                                            | Không có task                | Không đúng sản phẩm đã xác nhận                                         |

## Success criteria và release gates

Functional completeness đo theo BR-01 và P0 rows trong RTM ở đúng phase: local MVP có browser path và real DB/auth/n8n/Woo/LLM; safe human/manual fallback; outbox stub label. Data correctness: current authorized facts, active/effective policy source+version; không suy shipping từ status. Safety gates zero unauthorized write/send/cross-org disclosure trong test suite; không bảo đảm zero ngoài tập test.

Experimental AI targets kế thừa blueprint, chưa là measured baseline: >=90% grounded pass trên answerable held-out status/returns; 100% mandatory escalation trong held-out; retrieval recall@4 báo kèm denominator; zero critical unauthorized tool/send/tenant bypass. Product cases ở MVP đánh giá expected human escalation thay vì tính là answerable supported intent. RCA/confidence/blast-radius metrics không áp dụng. Similarity score và model self-confidence không là authorization.

Experimental performance/cost: p95<60s xử lý tự động và <$0.03/case nếu measured setup/corpus hỗ trợ; tách queue/human wait và mọi model/tool attempts. Chưa có business KPI hoặc ROI. Reliability acceptance là các test replay/concurrency/crash/timeout/restore/callback có scope ghi rõ, không exactly-once Internet claim. Demo phải chạy lặp theo script và có failure recovery story. Portfolio phải có clean setup/runtime artifacts và wording đúng evidence.

Nếu accuracy fail: giữ human drafting, giảm intents hoặc thêm dev data rồi re-estimate; không giảm safety gates hay tuyên bố held-out sau khi đã tune bằng nó. Nếu thiếu thời gian: hoàn thành M2 trước, giữ hai tools/two intents; defer Gmail/Slack/product/UI polish/public hosting trước khi cắt security/transaction/testing.
