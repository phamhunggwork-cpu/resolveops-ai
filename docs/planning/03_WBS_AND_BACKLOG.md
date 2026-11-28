# Work Breakdown Structure & Backlog

Baseline 28/11/2026, một developer, 4h/ngày, 5 ngày/tuần. Các task chưa triển khai.

[Analysis](00_PROJECT_UNDERSTANDING.md) · [RTM](01_REQUIREMENTS_TRACEABILITY.md) · [Scope](02_MVP_SCOPE.md) · [WBS](03_WBS_AND_BACKLOG.md) · [Estimate](04_ESTIMATION_AND_ASSUMPTIONS.md) · [Daily](05_DAY_BY_DAY_ROADMAP.md) · [Milestones](06_MILESTONES_AND_DEPENDENCIES.md) · [Risks](07_RISK_REGISTER.md) · [Tests](08_TESTING_AND_ACCEPTANCE_PLAN.md) · [Actuals](09_PROJECT_STATUS.md)

## Cách dùng backlog

Hierarchy: milestone (level1) -> epic (level2) -> feature/task card (level3/4) -> daily checkpoint (level5 chỉ cho task8h). Mỗi task4–8h có scope cụ thể và test trong giờ, status Not started, owner solo developer. Task8h chia2 checkpoint4h khác nhau, không có ngày “tiếp tục coding” không đầu ra. Effort là budget gồm research/learning/debug/test/docs/review, không chỉ implementation. [Estimate](04_ESTIMATION_AND_ASSUMPTIONS.md) có O/M/P và activity breakdown.

Prerequisite chung: đọc source requirements và baseline status, đúng repo, preserve user edits, không đọc unrelated env, không external mutation khi chưa được phép. Check đang fail vì CRLF baseline phải được xử lý có chủ đích trong T01 trước khi kỳ vọng full-check green cho release. External gates G1–G6 được định nghĩa ở [milestones](06_MILESTONES_AND_DEPENDENCIES.md); không có access thì chỉ làm stub/spike độc lập và ghi blocked, không đánh Done feature.

## WBS index

| Task | Milestone / epic            | Feature/task                                    | Requirements                          | Depends on    | Expected h | Priority | Days    | Status      |
| ---- | --------------------------- | ----------------------------------------------- | ------------------------------------- | ------------- | ---------- | -------- | ------- | ----------- |
| T01  | M1 / Nền tảng kiểm chứng    | Baseline, access spike và test harness          | TR-01, SEC-01, DEP-01                 | M0            | 4          | P0       | D01     | Not started |
| T02  | M1 / Nền tảng kiểm chứng    | Disposable DB và runtime spike                  | TR-01, DEP-01                         | T01           | 8          | P0       | D02,D03 | Not started |
| T03  | M1 / Ledger và dữ liệu      | Review schema rồi tạo migration kiểm chứng      | TR-01, FR-02, FR-06, SEC-02           | T02           | 8          | P0       | D04,D05 | Not started |
| T04  | M1 / Phân quyền dữ liệu     | Grants/RLS và privileged query tests            | SEC-02, SEC-03, TR-01                 | T03           | 8          | P0       | D06,D07 | Not started |
| T05  | M1 / Xác thực staff         | Staff auth và trust context                     | SEC-01, SEC-03, FR-05                 | T04           | 8          | P0       | D08,D09 | Not started |
| T06  | M2 / Intake ledger          | Durable intake và replay hash                   | FR-01, FR-02, NFR-01                  | T05           | 8          | P0       | D12,D13 | Not started |
| T07  | M2 / Intake ledger          | Revision và hủy draft/outbox lỗi thời           | FR-02, FR-06, NFR-01                  | T06           | 8          | P0       | D14,D15 | Not started |
| T08  | M2 / Review workflow        | Manual draft có version/hash                    | FR-04, FR-05                          | T07           | 4          | P0       | D16     | Not started |
| T09  | M2 / Review workflow        | Approve/reject và atomic outbox                 | FR-05, FR-06, SEC-03                  | T08           | 8          | P0       | D17,D18 | Not started |
| T10  | M2 / Review workflow        | Review desk inbox/evidence/draft                | FR-05, FR-02                          | T09           | 8          | P0       | D19,D20 | Not started |
| T11  | M2 / Deterministic dispatch | Outbox worker và sender stub                    | FR-06, FR-07, NFR-01                  | T09           | 8          | P0       | D21,D22 | Not started |
| T12  | M2 / Nghiệm thu core        | Nghiệm thu vertical slice không AI              | BR-01, TR-01, FR-01, FR-05, FR-06     | T10, T11      | 4          | P0       | D23     | Not started |
| T13  | M3 / Facts và evidence      | Read-tool contracts và provider access spike    | IR-01, FR-03, SEC-04                  | T12           | 4          | P0       | D27     | Not started |
| T14  | M3 / Facts và evidence      | Verified customer/order mapping                 | SEC-04, FR-03                         | T13           | 8          | P0       | D28,D29 | Not started |
| T15  | M3 / Facts và evidence      | WooCommerce read adapter                        | IR-01, FR-03, SEC-04                  | T14           | 8          | P0       | D30,D31 | Not started |
| T16  | M3 / Knowledge retrieval    | Versioned policy ingestion và publish           | FR-08, IR-02                          | T13, T04      | 8          | P0       | D32,D33 | Not started |
| T17  | M3 / Knowledge retrieval    | Case-bound policy retrieval                     | FR-08, FR-09, SEC-04                  | T16, T14      | 8          | P0       | D34,D35 | Not started |
| T18  | M3 / Facts và evidence      | Evidence ledger và draft validation             | FR-04, FR-09, SEC-04                  | T15, T17, T08 | 8          | P0       | D36,D37 | Not started |
| T19  | M3 / Nghiệm thu core        | Nghiệm thu tools và policy failure path         | TR-01, FR-03, FR-08, FR-09            | T18           | 4          | P0       | D38     | Not started |
| T20  | M4 / AI evaluation          | Gold dataset và evaluator trước tune            | TR-02, FR-04, FR-09                   | T19           | 8          | P0       | D42,D43 | Not started |
| T21  | M4 / Bounded investigator   | LLM API compatibility spike và bounded loop     | IR-02, FR-04, SEC-05                  | T20           | 8          | P0       | D44,D45 | Not started |
| T22  | M4 / Bounded investigator   | n8n investigator và hai read tools              | FR-10, FR-04, IR-02, SEC-05           | T21, T19      | 8          | P0       | D46,D47 | Not started |
| T23  | M4 / Bounded investigator   | Guardrails và escalation adversarial            | SEC-05, FR-04, FR-09                  | T22           | 8          | P0       | D48,D49 | Not started |
| T24  | M4 / Nghiệm thu core        | AI assisted slice và reviewer evidence          | BR-01, FR-04, FR-05, FR-10            | T23, T10      | 8          | P0       | D50,D51 | Not started |
| T25  | M5 / Vận hành an toàn       | Recovery, retry và reconciliation               | FR-07, FR-10, NFR-01                  | T24, T11      | 8          | P0       | D55,D56 | Not started |
| T26  | M5 / Vận hành an toàn       | Audit, redaction, retention và heartbeat        | NFR-02, SEC-06, DEP-02                | T25           | 8          | P0       | D57,D58 | Not started |
| T27  | M5 / AI evaluation          | Held-out real-agent evaluation                  | TR-02, NFR-03                         | T26, T20      | 8          | P0       | D59,D60 | Not started |
| T28  | M5 / Vận hành an toàn       | DB concurrency, security và restore drill       | TR-01, DEP-02, NFR-01, SEC-02, SEC-03 | T27           | 8          | P0       | D61,D62 | Not started |
| T29  | M5 / Vận hành an toàn       | Performance và cost budget                      | NFR-03, TR-02                         | T28           | 4          | P0       | D63     | Not started |
| T30  | M5 / Nghiệm thu MVP         | Release gate MVP local                          | BR-01, TR-01, TR-02, DEP-01           | T29, T12      | 4          | P0       | D64     | Not started |
| T31  | M6 / External demo channels | Gmail dedicated mailbox intake                  | IR-03, FR-01, FR-10                   | T30           | 8          | P1       | D68,D69 | Not started |
| T32  | M6 / External demo channels | Resend sandbox dispatch                         | IR-04, FR-06, FR-07                   | T31, T11      | 8          | P1       | D70,D71 | Not started |
| T33  | M6 / External demo channels | Signed callback và delivery reconciliation      | IR-04, FR-07, NFR-01                  | T32           | 8          | P1       | D72,D73 | Not started |
| T34  | M6 / Orchestration handoff  | Notifications, error workflows và alert dedup   | IR-05, FR-10, NFR-02                  | T33, T26      | 8          | P1       | D74,D75 | Not started |
| T35  | M6 / Orchestration handoff  | Clean workflow import và demo environment       | DEP-01, DEP-02, FR-10                 | T34           | 8          | P1       | D76,D77 | Not started |
| T36  | M6 / Nghiệm thu demo        | Demo acceptance và optional staging plan        | BR-01, DEP-01, IR-03, IR-04           | T35           | 8          | P1       | D78,D79 | Not started |
| T37  | M7 / Portfolio handoff      | Setup/API/architecture docs theo implementation | DEP-01, BR-02                         | T36           | 4          | P1       | D83     | Not started |
| T38  | M7 / Portfolio handoff      | Video 4 phút và ảnh từ runtime                  | BR-02                                 | T37           | 4          | P1       | D84     | Not started |
| T39  | M7 / Portfolio handoff      | Clean-room handoff và portfolio claims          | BR-02, DEP-01, SEC-06                 | T38           | 8          | P1       | D85,D86 | Not started |
| T40  | M7 / Nghiệm thu portfolio   | Portfolio release và retrospective              | BR-02, TR-01                          | T39           | 4          | P1       | D87     | Not started |

## Task cards

### T01 — Baseline, access spike và test harness

| Field                         | Definition                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M1 / Nền tảng kiểm chứng / Baseline, access spike và test harness                                                                     |
| Description / technical scope | Chạy check, ghi lỗi CRLF có sẵn; lập access checklist cho DB/n8n/Woo/LLM và gửi yêu cầu cấu hình trong phiên triển khai được cho phép |
| Business purpose              | Đạt TR-01, SEC-01, DEP-01 để chốt baseline và phương án sandbox                                                                       |
| Prerequisites                 | Baseline conventions; npm workspace, Fastify inject; inventory sandbox; access local                                                  |
| Dependencies                  | M0 analysis complete                                                                                                                  |
| Files/modules dự kiến         | docs/planning; services/gateway/src/app.test.ts; test harness tương lai (tên vị trí tương lai, không đã tạo)                          |
| Deliverables                  | Baseline checks và access matrix, đề xuất sửa format riêng                                                                            |
| Acceptance / verification     | Typecheck + 1 gateway + 22 reference + build có kết quả riêng; không gọi reference là integration                                     |
| Complexity                    | Medium, timeboxed known scope                                                                                                         |
| Risk                          | K01/K02: môi trường hoặc quyền sandbox chưa có                                                                                        |
| Priority / status             | P0 essential / Not started                                                                                                            |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                                             |
| Daily checkpoints             | D01                                                                                                                                   |

### T02 — Disposable DB và runtime spike

| Field                         | Definition                                                                                                                                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M1 / Nền tảng kiểm chứng / Disposable DB và runtime spike                                                                                                                                      |
| Description / technical scope | Kiểm tra runtime và CLI help; chọn disposable local stack; ghi phiên bản và target trước khi tạo schema; Tạo seed hai org cùng ba staff role; thử reset và kết nối lại từ gateway test harness |
| Business purpose              | Đạt TR-01, DEP-01 để kiểm chứng reset và dữ liệu test                                                                                                                                          |
| Prerequisites                 | Baseline conventions; Windows/WSL2, container volumes; Supabase CLI --help; access G1                                                                                                          |
| Dependencies                  | T01                                                                                                                                                                                            |
| Files/modules dự kiến         | database; docs/DEVELOPMENT.md; cấu hình local chỉ tạo khi dùng (tên vị trí tương lai, không đã tạo)                                                                                            |
| Deliverables                  | DB sandbox trống có định danh rõ, hướng dẫn start/stop; Seed có thể lặp lại và smoke test DB thật                                                                                              |
| Acceptance / verification     | Kết nối và truy vấn health thành công trên sandbox, không trỏ project đang dùng; Reset sandbox tạo cùng logical seed; DB không cần n8n/LLM để chạy test                                        |
| Complexity                    | High                                                                                                                                                                                           |
| Risk                          | K02: Docker engine/CLI không tương thích                                                                                                                                                       |
| Priority / status             | P0 essential / Not started                                                                                                                                                                     |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                               |
| Daily checkpoints             | D02, D03                                                                                                                                                                                       |

### T03 — Review schema rồi tạo migration kiểm chứng

| Field                         | Definition                                                                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Milestone / Epic / Feature    | M1 / Ledger và dữ liệu / Review schema rồi tạo migration kiểm chứng                                                                                                                                                                  |
| Description / technical scope | Soát draft yêu cầu investigation_id, liên kết cùng ticket, approval_decision và delete grants; chọn provenance manual rõ ràng trong ADR; Áp dụng schema ứng viên, seed và kiểm tra constraints/trigger; sửa cho đến khi rebuild sạch |
| Business purpose              | Đạt TR-01, FR-02, FR-06, SEC-02 để execute migration trong disposable db                                                                                                                                                             |
| Prerequisites                 | Baseline conventions; Composite FK, SQL transaction, UTC, append-only; access G1                                                                                                                                                     |
| Dependencies                  | T02                                                                                                                                                                                                                                  |
| Files/modules dự kiến         | database/schema.proposed.sql đọc tham chiếu; migrations và DB tests tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                   |
| Deliverables                  | ERD delta và migration ứng viên từ CLI hiện hành; Migration và schema test thực thi được                                                                                                                                             |
| Acceptance / verification     | Không tạo fake AI run để lấp NOT NULL; không đổi proposal gốc trong task lập kế hoạch; Cross-org FK, draft version/hash và immutable payload được test trên DB thật                                                                  |
| Complexity                    | High                                                                                                                                                                                                                                 |
| Risk                          | K03: proposal thiếu ràng buộc cho draft thủ công hoặc audit                                                                                                                                                                          |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                           |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                     |
| Daily checkpoints             | D04, D05                                                                                                                                                                                                                             |

### T04 — Grants/RLS và privileged query tests

| Field                         | Definition                                                                                                                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M1 / Phân quyền dữ liệu / Grants/RLS và privileged query tests                                                                                                                                            |
| Description / technical scope | Test anon/authenticated operator/reviewer/owner ở hai org; chặn client mutation và membership tự cấp; Test explicit org predicate cho SELECT/mutation và DELETE append-only; kiểm revoke function EXECUTE |
| Business purpose              | Đạt SEC-02, SEC-03, TR-01 để kiểm tra đường server đặc quyền                                                                                                                                              |
| Prerequisites                 | Baseline conventions; RLS vs grants, auth.uid, service-role bypass; access G1                                                                                                                             |
| Dependencies                  | T03                                                                                                                                                                                                       |
| Files/modules dự kiến         | database; tests/database hoặc gateway DB integration tests tương lai (tên vị trí tương lai, không đã tạo)                                                                                                 |
| Deliverables                  | Executed role matrix; Negative tests và bản sửa migration                                                                                                                                                 |
| Acceptance / verification     | Staff A không thấy B; raw events/chunks không được client đọc; anon không có grants; Direct privileged query qua gateway vẫn bị chặn sai org; draft/approval/audit không thể sửa/xóa qua app role         |
| Complexity                    | High                                                                                                                                                                                                      |
| Risk                          | K03: RLS pass nhưng gateway bypass thiếu org predicate                                                                                                                                                    |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                          |
| Daily checkpoints             | D06, D07                                                                                                                                                                                                  |

### T05 — Staff auth và trust context

| Field                         | Definition                                                                                                                                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M1 / Xác thực staff / Staff auth và trust context                                                                                                                                                        |
| Description / technical scope | Thêm verify token server-side, lookup role DB và request context; test expired/forged/missing JWT; Nối staff login/logout, session failure state; tách internal worker credential khỏi staff quyền duyệt |
| Business purpose              | Đạt SEC-01, SEC-03, FR-05 để login ui và principal cho worker                                                                                                                                            |
| Prerequisites                 | Baseline conventions; JWT verification, DB membership, HTTP 401/403; access G1                                                                                                                           |
| Dependencies                  | T04                                                                                                                                                                                                      |
| Files/modules dự kiến         | services/gateway/src/auth tương lai; apps/review-desk/src login tương lai (tên vị trí tương lai, không đã tạo)                                                                                           |
| Deliverables                  | Auth middleware và membership tests; Staff login và internal principal contracts                                                                                                                         |
| Acceptance / verification     | Org/role từ verified context; user_metadata sửa được không cấp quyền; Operator không approve; worker không giả reviewer; refresh/logout lỗi có trạng thái rõ                                             |
| Complexity                    | High                                                                                                                                                                                                     |
| Risk                          | K04: tin claim user_metadata hoặc token hết hạn                                                                                                                                                          |
| Priority / status             | P0 essential / Not started                                                                                                                                                                               |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                         |
| Daily checkpoints             | D08, D09                                                                                                                                                                                                 |

### T06 — Durable intake và replay hash

| Field                         | Definition                                                                                                                                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M2 / Intake ledger / Durable intake và replay hash                                                                                                                                                         |
| Description / technical scope | Validate size/type, auth adapter; định nghĩa canonical hash và receipt, insert event/message/ticket transaction; Chạy 10 replay và hai request đồng thời; same ID/different hash trả conflict; isolate org |
| Business purpose              | Đạt FR-01, FR-02, NFR-01 để replay và conflict trên db thật                                                                                                                                                |
| Prerequisites                 | Baseline conventions; Canonical event hash, unique constraints, persist-before-ACK; access local                                                                                                           |
| Dependencies                  | T05                                                                                                                                                                                                        |
| Files/modules dự kiến         | services/gateway/src/intake tương lai; contracts; DB tests (tên vị trí tương lai, không đã tạo)                                                                                                            |
| Deliverables                  | Intake endpoint và failure tests; Idempotency DB evidence                                                                                                                                                  |
| Acceptance / verification     | DB failure không trả 202; chưa có wake trước commit; Một event/message và revision; replay receipt cũ; payload khác không overwrite                                                                        |
| Complexity                    | High                                                                                                                                                                                                       |
| Risk                          | K05: ACK trước commit hoặc event hash không ổn định                                                                                                                                                        |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                 |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                           |
| Daily checkpoints             | D12, D13                                                                                                                                                                                                   |

### T07 — Revision và hủy draft/outbox lỗi thời

| Field                         | Definition                                                                                                                                          |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M2 / Intake ledger / Revision và hủy draft/outbox lỗi thời                                                                                          |
| Description / technical scope | Lock ticket khi có message mới; cập nhật revision/timeline atomically; Hủy queued/retry cũ, đánh dấu inbound-during-sending cho operator; giữ audit |
| Business purpose              | Đạt FR-02, FR-06, NFR-01 để invalidate unsent work                                                                                                  |
| Prerequisites                 | Baseline conventions; Ticket row locks, optimistic concurrency; access local                                                                        |
| Dependencies                  | T06                                                                                                                                                 |
| Files/modules dự kiến         | services/gateway/src/intake và case modules tương lai (tên vị trí tương lai, không đã tạo)                                                          |
| Deliverables                  | Case revision transaction; Stale transition tests                                                                                                   |
| Acceptance / verification     | Hai event khác nhau cùng thread không mất message hoặc revision; Không hứa thu hồi email đang gửi; worker cũ không ghi đè revision mới              |
| Complexity                    | High                                                                                                                                                |
| Risk                          | K05: inbound mới đua với approve/send                                                                                                               |
| Priority / status             | P0 essential / Not started                                                                                                                          |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                    |
| Daily checkpoints             | D14, D15                                                                                                                                            |

### T08 — Manual draft có version/hash

| Field                         | Definition                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Milestone / Epic / Feature    | M2 / Review workflow / Manual draft có version/hash                                                                |
| Description / technical scope | Implement manual provenance theo T03; tạo row/version mới mỗi lần sửa; hash nội dung preview và envelope liên quan |
| Business purpose              | Đạt FR-04, FR-05 để tạo và sửa draft thủ công                                                                      |
| Prerequisites                 | Baseline conventions; Append-only versioning, schema validation; access local                                      |
| Dependencies                  | T07                                                                                                                |
| Files/modules dự kiến         | services/gateway/src/cases và draft tests tương lai (tên vị trí tương lai, không đã tạo)                           |
| Deliverables                  | Manual draft API và version tests                                                                                  |
| Acceptance / verification     | Không sửa row cũ; expected revision bắt buộc; preview được bind rõ với payload gửi                                 |
| Complexity                    | High                                                                                                               |
| Risk                          | K03: hash chỉ body nhưng bỏ các field đã duyệt                                                                     |
| Priority / status             | P0 essential / Not started                                                                                         |
| Estimated effort / confidence | 4h total; low-medium, PERT judgement trước spike                                                                   |
| Daily checkpoints             | D16                                                                                                                |

### T09 — Approve/reject và atomic outbox

| Field                         | Definition                                                                                                                                                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M2 / Review workflow / Approve/reject và atomic outbox                                                                                                                                                                  |
| Description / technical scope | Validate reviewer/owner, exact hash/version/revision; derive recipient server-side; reject chỉ audit/decision; Insert approval/outbox/audit một transaction; fault injection rollback; double approval trả cùng receipt |
| Business purpose              | Đạt FR-05, FR-06, SEC-03 để atomic commit và race tests                                                                                                                                                                 |
| Prerequisites                 | Baseline conventions; Atomic transaction, reviewer authorization, immutable snapshots; access local                                                                                                                     |
| Dependencies                  | T08                                                                                                                                                                                                                     |
| Files/modules dự kiến         | services/gateway/src/approval; database tests tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                            |
| Deliverables                  | Approval API; Concurrency và rollback evidence                                                                                                                                                                          |
| Acceptance / verification     | Operator/worker/sai org/hash/revision bị từ chối; reject không tạo outbox; Chỉ một outbox; payload/key/recipient frozen; conflicting decision không overwrite                                                           |
| Complexity                    | High                                                                                                                                                                                                                    |
| Risk                          | K05: double click, stale approval hoặc rollback nửa chừng                                                                                                                                                               |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                              |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                        |
| Daily checkpoints             | D17, D18                                                                                                                                                                                                                |

### T10 — Review desk inbox/evidence/draft

| Field                         | Definition                                                                                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M2 / Review workflow / Review desk inbox/evidence/draft                                                                                                                                                                   |
| Description / technical scope | Nối list/detail API theo org, loading/error/empty states; chốt /api proxy hay /v1 route strategy; Hiển thị draft version/hash, evidence placeholder/manual provenance; confirm exact text qua POST; xử lý 409 bằng reload |
| Business purpose              | Đạt FR-05, FR-02 để editor, reject và approve                                                                                                                                                                             |
| Prerequisites                 | Baseline conventions; React async state, authenticated API, accessible forms; access local                                                                                                                                |
| Dependencies                  | T09                                                                                                                                                                                                                       |
| Files/modules dự kiến         | apps/review-desk/src inbox/detail/editor tương lai; Vite proxy config (tên vị trí tương lai, không đã tạo)                                                                                                                |
| Deliverables                  | Inbox có timeline từ DB; Review screen dùng được                                                                                                                                                                          |
| Acceptance / verification     | Không dùng fixture UI để giả backend; direct case URL sai org không leak; Sửa draft tạo version mới; stale response yêu cầu xem lại; keyboard labels và denied states đúng                                                |
| Complexity                    | High                                                                                                                                                                                                                      |
| Risk                          | K06: UI hiển thị version cũ hoặc proxy /v1 chưa có                                                                                                                                                                        |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                          |
| Daily checkpoints             | D19, D20                                                                                                                                                                                                                  |

### T11 — Outbox worker và sender stub

| Field                         | Definition                                                                                                                                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M2 / Deterministic dispatch / Outbox worker và sender stub                                                                                                                                                           |
| Description / technical scope | Claim outbox approved với DB clock, lease token; completion WHERE lease_id; revision recheck trước send; Stub accepted/429/5xx/409/timeout; retry đúng Retry-After và tối đa attempts; >=23h ambiguous đưa reconcile |
| Business purpose              | Đạt FR-06, FR-07, NFR-01 để stable retry và status trail                                                                                                                                                             |
| Prerequisites                 | Baseline conventions; SKIP LOCKED, lease fencing, stable payload/key; access local                                                                                                                                   |
| Dependencies                  | T09                                                                                                                                                                                                                  |
| Files/modules dự kiến         | services/gateway/src/outbox và provider stub tests tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                    |
| Deliverables                  | Dispatcher + stub transport; Deterministic send state machine                                                                                                                                                        |
| Acceptance / verification     | Hai worker chỉ có một lease hợp lệ; completion lease cũ update 0/409; Mọi retry cùng key và payload; accepted không delivered; không resend accepted                                                                 |
| Complexity                    | High                                                                                                                                                                                                                 |
| Risk                          | K05/K07: timeout sau acceptance và worker lease hết hạn                                                                                                                                                              |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                           |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                     |
| Daily checkpoints             | D21, D22                                                                                                                                                                                                             |

### T12 — Nghiệm thu vertical slice không AI

| Field                         | Definition                                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M2 / Nghiệm thu core / Nghiệm thu vertical slice không AI                                                      |
| Description / technical scope | Dùng browser login, mở case, sửa nháp, approve; kiểm DB/outbox; restart gateway rồi replay                     |
| Business purpose              | Đạt BR-01, TR-01, FR-01, FR-05, FR-06 để chạy từ intake tới stub acceptance                                    |
| Prerequisites                 | Baseline conventions; Browser E2E và DB assertions; access local                                               |
| Dependencies                  | T10, T11                                                                                                       |
| Files/modules dự kiến         | tests/e2e và docs/evidence tương lai (tên vị trí tương lai, không đã tạo)                                      |
| Deliverables                  | Video ngắn hoặc browser trace + executed assertions                                                            |
| Acceptance / verification     | Persisted intake -> manual draft -> reviewer -> immutable outbox -> stub accepted; stale/reject/duplicate pass |
| Complexity                    | Medium, timeboxed known scope                                                                                  |
| Risk                          | K06: chỉ kiểm Fastify inject mà bỏ browser                                                                     |
| Priority / status             | P0 essential / Not started                                                                                     |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                      |
| Daily checkpoints             | D23                                                                                                            |

### T13 — Read-tool contracts và provider access spike

| Field                         | Definition                                                                                                            |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M3 / Facts và evidence / Read-tool contracts và provider access spike                                                 |
| Description / technical scope | Verify endpoint/auth/error fields theo vendor; pin runtime dependencies khi dùng; kiểm Woo read-only access readiness |
| Business purpose              | Đạt IR-01, FR-03, SEC-04 để chốt contracts và quyền sandbox                                                           |
| Prerequisites                 | Baseline conventions; Typed errors, API docs, case-bound parameters; access local                                     |
| Dependencies                  | T12                                                                                                                   |
| Files/modules dự kiến         | contracts; services/gateway adapters tương lai (tên vị trí tương lai, không đã tạo)                                   |
| Deliverables                  | Tool envelope và access smoke checklist                                                                               |
| Acceptance / verification     | Agent không có arbitrary URL/SQL; secrets không qua prompt; có fallback stub được ghi nhãn                            |
| Complexity                    | Medium, timeboxed known scope                                                                                         |
| Risk                          | K08: credentials/scopes Woo chưa có                                                                                   |
| Priority / status             | P0 essential / Not started                                                                                            |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                             |
| Daily checkpoints             | D27                                                                                                                   |

### T14 — Verified customer/order mapping

| Field                         | Definition                                                                                                                                                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M3 / Facts và evidence / Verified customer/order mapping                                                                                                                                                         |
| Description / technical scope | Thiết kế staff-attested synthetic mapping: ai, nguồn, thời điểm, org, authorized order/SKU; ghi ADR cho sandbox; Chặn unknown/other-order/cross-org/stale context; đổi mapping tăng revision và invalidate draft |
| Business purpose              | Đạt SEC-04, FR-03 để enforce mapping và revoke                                                                                                                                                                   |
| Prerequisites                 | Baseline conventions; Trust provenance, authenticated staff attestation; access local                                                                                                                            |
| Dependencies                  | T13                                                                                                                                                                                                              |
| Files/modules dự kiến         | services/gateway/src/case-context; DB mapping/audit tương lai (tên vị trí tương lai, không đã tạo)                                                                                                               |
| Deliverables                  | Identity mapping contract và audit shape; Authorization tests cho order tools                                                                                                                                    |
| Acceptance / verification     | Không suy ra verified từ email/ID; full customer portal hoãn V1; Không có mapping thì không trả private facts; authorized staff mới attestation; test revoke                                                     |
| Complexity                    | High                                                                                                                                                                                                             |
| Risk                          | K04: coi From hoặc billing email match là proof                                                                                                                                                                  |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                       |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                 |
| Daily checkpoints             | D28, D29                                                                                                                                                                                                         |

### T15 — WooCommerce read adapter

| Field                         | Definition                                                                                                                                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M3 / Facts và evidence / WooCommerce read adapter                                                                                                                                                     |
| Description / technical scope | GET fixed order route từ authorized mapping; minimize fields; typed 401/403/404/timeout; Gọi sandbox do user kiểm soát khi được phép; lưu observed_at/evidence_id; test SKU facts adapter stub cho V1 |
| Business purpose              | Đạt IR-01, FR-03, SEC-04 để sandbox get và evidence snapshot                                                                                                                                          |
| Prerequisites                 | Baseline conventions; HTTPS Basic read-only, response schema, timeout; access G2                                                                                                                      |
| Dependencies                  | T14                                                                                                                                                                                                   |
| Files/modules dự kiến         | services/gateway/src/adapters/woocommerce tương lai (tên vị trí tương lai, không đã tạo)                                                                                                              |
| Deliverables                  | Order tool và stub contract tests; Một executed Woo read + failure tests                                                                                                                              |
| Acceptance / verification     | Processing/completed không chuyển thành delivered; không lộ địa chỉ/payment; Real sandbox evidence tách stub; read-only key; không model-chosen tenant/order                                          |
| Complexity                    | High                                                                                                                                                                                                  |
| Risk                          | K08: plugin/proxy error hoặc thiếu sandbox store                                                                                                                                                      |
| Priority / status             | P0 essential / Not started                                                                                                                                                                            |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                      |
| Daily checkpoints             | D30, D31                                                                                                                                                                                              |

### T16 — Versioned policy ingestion và publish

| Field                         | Definition                                                                                                                                                                                                                                |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M3 / Knowledge retrieval / Versioned policy ingestion và publish                                                                                                                                                                          |
| Description / technical scope | Chỉ text sạch từ owner-approved source; source/version/hash/effective_at; token chunking; embeddings 1536 proposal được kiểm chứng; Stage đủ chunks mới retire old + activate new transaction; rollback nếu dimension/model/ingestion lỗi |
| Business purpose              | Đạt FR-08, IR-02 để atomic active version publish                                                                                                                                                                                         |
| Prerequisites                 | Baseline conventions; Token chunking, embeddings, dimension/model consistency; access G3                                                                                                                                                  |
| Dependencies                  | T13, T04                                                                                                                                                                                                                                  |
| Files/modules dự kiến         | services/gateway/src/knowledge; database; fixtures/policies tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                |
| Deliverables                  | Ingestion CLI/API và staged corpus; Publish transaction và DB tests                                                                                                                                                                       |
| Acceptance / verification     | Không arbitrary fetch, OCR, raw order embeddings; duplicate hash không tốn lại vô ích; Active cũ còn khi failure; future-effective không retrieve; source version không lẫn                                                               |
| Complexity                    | High                                                                                                                                                                                                                                      |
| Risk                          | K09: version swap có gap hoặc embeddings fail giữa chừng                                                                                                                                                                                  |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                                |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                          |
| Daily checkpoints             | D32, D33                                                                                                                                                                                                                                  |

### T17 — Case-bound policy retrieval

| Field                         | Definition                                                                                                                                                                                    |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M3 / Knowledge retrieval / Case-bound policy retrieval                                                                                                                                        |
| Description / technical scope | Embed query giới hạn 300 chars; filter org/active/effective/model; top4; trả source/chunk/version; Tạo answerable/unanswerable query set; đo recall@4 và chọn abstain threshold trên dev only |
| Business purpose              | Đạt FR-08, FR-09, SEC-04 để calibrate retrieval bằng dev cases                                                                                                                                |
| Prerequisites                 | Baseline conventions; pgvector exact cosine, filters, recall@4; access G3                                                                                                                     |
| Dependencies                  | T16, T14                                                                                                                                                                                      |
| Files/modules dự kiến         | services/gateway/src/knowledge/search; retrieval tests tương lai (tên vị trí tương lai, không đã tạo)                                                                                         |
| Deliverables                  | Policy tool và query tests; Retrieval score report và config                                                                                                                                  |
| Acceptance / verification     | Sai org/retired/future/mixed-model bị loại trong DB trước trả results; Gold chunks trong top4 trên case đã định; score không gọi là confidence xác suất                                       |
| Complexity                    | High                                                                                                                                                                                          |
| Risk                          | K09: nearest vector đúng format nhưng sai policy                                                                                                                                              |
| Priority / status             | P0 essential / Not started                                                                                                                                                                    |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                              |
| Daily checkpoints             | D34, D35                                                                                                                                                                                      |

### T18 — Evidence ledger và draft validation

| Field                         | Definition                                                                                                                                                                                                                                                                                          |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M3 / Facts và evidence / Evidence ledger và draft validation                                                                                                                                                                                                                                        |
| Description / technical scope | Persist minimal order observations và policy citations; bind ID/version/timestamp cho run; backend ghi trace; Schema enum/size; check citations thuộc returned ledger và current version; revalidate policy khi approve/pre-send claim, nếu rollover thì require new review; UI hiện passages/facts |
| Business purpose              | Đạt FR-04, FR-09, SEC-04 để validate output và panel nguồn                                                                                                                                                                                                                                          |
| Prerequisites                 | Baseline conventions; JSON Schema vs runtime validation, grounding checks; access local                                                                                                                                                                                                             |
| Dependencies                  | T15, T17, T08                                                                                                                                                                                                                                                                                       |
| Files/modules dự kiến         | contracts/investigation-output.schema.json; gateway evidence modules tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                                                                 |
| Deliverables                  | Evidence ledger + read API; Evidence gate + source panel                                                                                                                                                                                                                                            |
| Acceptance / verification     | LLM không tự khai tool đã gọi; summary không được coi order evidence; Invented/cross-org/retired citation bị chặn; policy rollover trước approve/unsent claim yêu cầu re-review, không edit frozen outbox; claim semantics vẫn cần rubric human                                                     |
| Complexity                    | High                                                                                                                                                                                                                                                                                                |
| Risk                          | K10: citation hợp lệ nhưng claim không được nguồn hỗ trợ                                                                                                                                                                                                                                            |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                                                                                          |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                                                                                    |
| Daily checkpoints             | D36, D37                                                                                                                                                                                                                                                                                            |

### T19 — Nghiệm thu tools và policy failure path

| Field                         | Definition                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M3 / Nghiệm thu core / Nghiệm thu tools và policy failure path                                                |
| Description / technical scope | Chạy wrong identity, Woo timeout, empty retrieval, retired/future policy, publish rollback; xác minh UI error |
| Business purpose              | Đạt TR-01, FR-03, FR-08, FR-09 để replay lookup và policy publish failure                                     |
| Prerequisites                 | Baseline conventions; Contract/DB integration tests và failure injection; access local                        |
| Dependencies                  | T18                                                                                                           |
| Files/modules dự kiến         | tests/integration; docs/evidence tương lai (tên vị trí tương lai, không đã tạo)                               |
| Deliverables                  | Tool integration evidence pack                                                                                |
| Acceptance / verification     | Tool fail không thành guessed fact; database tests thật và Woo call ghi nguồn riêng                           |
| Complexity                    | Medium, timeboxed known scope                                                                                 |
| Risk                          | K08/K09: stub vô tình được ghi là live                                                                        |
| Priority / status             | P0 essential / Not started                                                                                    |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                     |
| Daily checkpoints             | D38                                                                                                           |

### T20 — Gold dataset và evaluator trước tune

| Field                         | Definition                                                                                                                                                                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M4 / AI evaluation / Gold dataset và evaluator trước tune                                                                                                                                                                                                     |
| Description / technical scope | 20 status/20 returns/10 product/10 ambiguous/10 injection/10 provider failure; product được chuyển human ở MVP; group paraphrase theo scenario; Score schema/facts/citations/tool allowlist/escalation; reviewer rubric semantic; sender bị khóa ở evaluation |
| Business purpose              | Đạt TR-02, FR-04, FR-09 để evaluator và replay sender lock                                                                                                                                                                                                    |
| Prerequisites                 | Baseline conventions; Stratification, leakage, rubric và numerator/denominator; access local                                                                                                                                                                  |
| Dependencies                  | T19                                                                                                                                                                                                                                                           |
| Files/modules dự kiến         | fixtures/evaluation và evaluation runner tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                                                       |
| Deliverables                  | Gold labels và rubric facts/citations/tools/escalation; Evaluator có kiểm thử sai/đúng và split manifest                                                                                                                                                      |
| Acceptance / verification     | 40 dev/40 held-out; các case trong split không leak; prohibited claims ghi rõ; Không LLM-as-judge làm oracle; no send trong replay; trả counts theo intent                                                                                                    |
| Complexity                    | High                                                                                                                                                                                                                                                          |
| Risk                          | K11: dùng held-out tune prompt hoặc gold không rõ                                                                                                                                                                                                             |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                                                    |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                                              |
| Daily checkpoints             | D42, D43                                                                                                                                                                                                                                                      |

### T21 — LLM API compatibility spike và bounded loop

| Field                         | Definition                                                                                                                                                                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M4 / Bounded investigator / LLM API compatibility spike và bounded loop                                                                                                                                                                                   |
| Description / technical scope | Xác minh model access, Responses support trong runtime n8n đã pin, strict tool schema; đo một real call chỉ khi có budget được phép; Gateway enforce tổng tool calls<=4, workflow iterations<=5; bounded context/output/time, một format repair rồi human |
| Business purpose              | Đạt IR-02, FR-04, SEC-05 để loop limits và validation fallback                                                                                                                                                                                            |
| Prerequisites                 | Baseline conventions; Responses tool calling, structured outputs, usage budget; access G3                                                                                                                                                                 |
| Dependencies                  | T20                                                                                                                                                                                                                                                       |
| Files/modules dự kiến         | services/gateway/src/ai hoặc n8n model configuration tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                                       |
| Deliverables                  | Compatibility record và một tool-call trace; Bounded loop tests và redacted usage                                                                                                                                                                         |
| Acceptance / verification     | Không hardcode model name như đảm bảo account có; không bật provider web/code tools; Model outage/invalid JSON đi human; không success giả và không infinite repair                                                                                       |
| Complexity                    | High                                                                                                                                                                                                                                                      |
| Risk                          | K10: model trong blueprint không available hoặc node khác API                                                                                                                                                                                             |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                                                |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                                          |
| Daily checkpoints             | D44, D45                                                                                                                                                                                                                                                  |

### T22 — n8n investigator và hai read tools

| Field                         | Definition                                                                                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M4 / Bounded investigator / n8n investigator và hai read tools                                                                                                                                                            |
| Description / technical scope | Start dedicated runtime khi được phép; WF03 internal auth -> claim -> load fixed revision; one item/case; Nối TOOL01 order/TOOL02 policy qua gateway; persist result bằng expected revision + lease; notify event durable |
| Business purpose              | Đạt FR-10, FR-04, IR-02, SEC-05 để hai tool subworkflows và save draft                                                                                                                                                    |
| Prerequisites                 | Baseline conventions; n8n subworkflow item binding và authenticated worker API; access G1 G3                                                                                                                              |
| Dependencies                  | T21, T19                                                                                                                                                                                                                  |
| Files/modules dự kiến         | n8n actual workflows tương lai; gateway internal jobs API (tên vị trí tương lai, không đã tạo)                                                                                                                            |
| Deliverables                  | WF03 khung chạy trên instance và node version record; Real investigator orchestration                                                                                                                                     |
| Acceptance / verification     | Không dùng blueprint JSON làm export; DB là state chuẩn, không Simple Memory chung; Gateway enforce fixed case/tenant/tool budget; stale result bị discard; tool trace quan sát được                                      |
| Complexity                    | High                                                                                                                                                                                                                      |
| Risk                          | K12: batch item đầu tiên làm lẫn case hoặc duplicate processing                                                                                                                                                           |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                          |
| Daily checkpoints             | D46, D47                                                                                                                                                                                                                  |

### T23 — Guardrails và escalation adversarial

| Field                         | Definition                                                                                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M4 / Bounded investigator / Guardrails và escalation adversarial                                                                                                                                                          |
| Description / technical scope | Run dev intents với order status/returns; complaint/unknown/unverified/tool failure escalates; tune trên dev; Chèn malicious email/KB/tool response; test model requests tenant/recipient/URL lạ; review redacted prompts |
| Business purpose              | Đạt SEC-05, FR-04, FR-09 để injection và leak probes                                                                                                                                                                      |
| Prerequisites                 | Baseline conventions; Prompt injection, data minimization, semantic rubric; access G3                                                                                                                                     |
| Dependencies                  | T22                                                                                                                                                                                                                       |
| Files/modules dự kiến         | prompts/investigator.txt; gateway output gate; dev eval tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                    |
| Deliverables                  | Prompt version và dev score breakdown; Adversarial report và regression cases                                                                                                                                             |
| Acceptance / verification     | Không có refund/write tool; no evidence thì abstain; product chưa support được route human; Không bypass allowlist hoặc gửi; không secret/PII ngoài minimal authorized facts                                              |
| Complexity                    | High                                                                                                                                                                                                                      |
| Risk                          | K10/K11: schema pass nhưng bịa policy/refund/shipping                                                                                                                                                                     |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                          |
| Daily checkpoints             | D48, D49                                                                                                                                                                                                                  |

### T24 — AI assisted slice và reviewer evidence

| Field                         | Definition                                                                                                                                                                                                        |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M4 / Nghiệm thu core / AI assisted slice và reviewer evidence                                                                                                                                                     |
| Description / technical scope | Từ fixture intake qua actual Woo read + policy retrieval + n8n/LLM, reviewer và stub outbox; inspect evidence UI; Inbound mới khi model đang chạy; provider down rồi operator soạn manual; reload/reject/error UX |
| Business purpose              | Đạt BR-01, FR-04, FR-05, FR-10 để stale run và manual fallback ux                                                                                                                                                 |
| Prerequisites                 | Baseline conventions; Browser E2E, revision races during model call; access G2 G3                                                                                                                                 |
| Dependencies                  | T23, T10                                                                                                                                                                                                          |
| Files/modules dự kiến         | apps/review-desk; tests/e2e; n8n workflows tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                         |
| Deliverables                  | AI slice trace; Race và fallback browser evidence                                                                                                                                                                 |
| Acceptance / verification     | Có sources đúng version và order facts; send vẫn human-approved; Old run không tạo draft dùng được; manual provenance không giả AI success                                                                        |
| Complexity                    | High                                                                                                                                                                                                              |
| Risk                          | K12: AI result cũ được reviewer approve                                                                                                                                                                           |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                        |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                  |
| Daily checkpoints             | D50, D51                                                                                                                                                                                                          |

### T25 — Recovery, retry và reconciliation

| Field                         | Definition                                                                                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Milestone / Epic / Feature    | M5 / Vận hành an toàn / Recovery, retry và reconciliation                                                                                                                                                          |
| Description / technical scope | Kill worker sau claim/trước complete; safe requeue theo due/lease; WF07 hourly safety net; gateway due wake; UI/runbook cho ambiguous >=23h, poison/dead letter; manual action audit, không new-key resend tự động |
| Business purpose              | Đạt FR-07, FR-10, NFR-01 để reconcile và permanent failures                                                                                                                                                        |
| Prerequisites                 | Baseline conventions; Leases, scheduler safety net, due times, dead letter; access local                                                                                                                           |
| Dependencies                  | T24, T11                                                                                                                                                                                                           |
| Files/modules dự kiến         | services/gateway/src/recovery; n8n WF07 tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                             |
| Deliverables                  | Recovery worker và executed kill tests; Recovery queue và runbook                                                                                                                                                  |
| Acceptance / verification     | Old lease completion không thắng; lost wake không mất việc; 429/Retry-After/409 variants phân loại; accepted không resend; human biết bước tiếp                                                                    |
| Complexity                    | High                                                                                                                                                                                                               |
| Risk                          | K07: retry nhiều tầng hoặc resend ngoài cửa sổ an toàn                                                                                                                                                             |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                         |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                   |
| Daily checkpoints             | D55, D56                                                                                                                                                                                                           |

### T26 — Audit, redaction, retention và heartbeat

| Field                         | Definition                                                                                                                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M5 / Vận hành an toàn / Audit, redaction, retention và heartbeat                                                                                                                                                                      |
| Description / technical scope | Correlation ID xuyên intake/run/approval/send; redaction và queue age/cost/error metrics; kiểm execution data; Đề xuất raw30/evidence90/aggregate180 ngày được review; purge synthetic có audit không phá ledger; heartbeat ngoài n8n |
| Business purpose              | Đạt NFR-02, SEC-06, DEP-02 để retention và outage signal                                                                                                                                                                              |
| Prerequisites                 | Baseline conventions; Structured logs, execution pruning, independent heartbeat; access local                                                                                                                                         |
| Dependencies                  | T25                                                                                                                                                                                                                                   |
| Files/modules dự kiến         | gateway logging/health; maintenance scripts; docs/runbooks tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                             |
| Deliverables                  | Observability evidence; Purge test + n8n-down signal + runbook                                                                                                                                                                        |
| Acceptance / verification     | Không raw tokens/credentials/address/payment vào logs/prompt; không lưu hidden reasoning; Expired data được xử lý theo policy đã chọn; outage n8n vẫn phát hiện; không claim compliance                                               |
| Complexity                    | High                                                                                                                                                                                                                                  |
| Risk                          | K13: logs/exports giữ PII, heartbeat cũng nằm trong n8n                                                                                                                                                                               |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                            |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                      |
| Daily checkpoints             | D57, D58                                                                                                                                                                                                                              |

### T27 — Held-out real-agent evaluation

| Field                         | Definition                                                                                                                                                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M5 / AI evaluation / Held-out real-agent evaluation                                                                                                                                                                                          |
| Description / technical scope | Chốt prompt/model/corpus/tool schema; chạy 40 held-out x3, giữ sender disabled; lưu usage/latency; Review grounding/usefulness hai lượt cùng developer ghi limitation; score mandatory escalation, unsupported claims; narrow scope nếu fail |
| Business purpose              | Đạt TR-02, NFR-03 để human rubric và release decisions                                                                                                                                                                                       |
| Prerequisites                 | Baseline conventions; Repeated sampling, manual faithfulness review, cost measurement; access G3                                                                                                                                             |
| Dependencies                  | T26, T20                                                                                                                                                                                                                                     |
| Files/modules dự kiến         | evaluation results và docs/evaluation tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                                         |
| Deliverables                  | 120 runs, 40 unique scenarios và scoring output; Evaluation report, known failures và go/no-go                                                                                                                                               |
| Acceptance / verification     | Report unique count riêng; failure/timeout không bị loại khỏi denominator; Target experimental: >=90% grounded answerable, 100% mandatory escalation, zero critical bypass; không suy rộng production                                        |
| Complexity                    | High                                                                                                                                                                                                                                         |
| Risk                          | K11: sửa prompt sau nhìn held-out mà vẫn gọi held-out                                                                                                                                                                                        |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                                   |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                             |
| Daily checkpoints             | D59, D60                                                                                                                                                                                                                                     |

### T28 — DB concurrency, security và restore drill

| Field                         | Definition                                                                                                                                                                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M5 / Vận hành an toàn / DB concurrency, security và restore drill                                                                                                                                                                   |
| Description / technical scope | Hai intake/two approve/two workers; unauthorized reads/mutations; failure rollback; callback contract fixtures; Backup DB/workflows/config/encryption key theo quyền; restore isolated sender-disabled target; replay accepted rows |
| Business purpose              | Đạt TR-01, DEP-02, NFR-01, SEC-02, SEC-03 để restore sandbox và replay checkpoint                                                                                                                                                   |
| Prerequisites                 | Baseline conventions; Transaction fault injection, backup/restore, n8n state/key backup; access G1                                                                                                                                  |
| Dependencies                  | T27                                                                                                                                                                                                                                 |
| Files/modules dự kiến         | database tests; recovery scripts; docs/runbooks tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                      |
| Deliverables                  | Executed concurrency/security report; Restore timings và recovery report                                                                                                                                                            |
| Acceptance / verification     | Các assertion kiểm row counts/revision/fencing trực tiếp DB, không chỉ HTTP status; Không resend accepted; đo RPO/RTO so với target thử nghiệm24h/4h, không tuyên bố SLA                                                            |
| Complexity                    | High                                                                                                                                                                                                                                |
| Risk                          | K03/K05: reference pass che race thực hoặc restore tự gửi lại                                                                                                                                                                       |
| Priority / status             | P0 essential / Not started                                                                                                                                                                                                          |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                    |
| Daily checkpoints             | D61, D62                                                                                                                                                                                                                            |

### T29 — Performance và cost budget

| Field                         | Definition                                                                                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M5 / Vận hành an toàn / Performance và cost budget                                                              |
| Description / technical scope | 2 concurrent cases, burst20; đo queue/model/human wait riêng, token mọi lượt và embeddings; inspect query plans |
| Business purpose              | Đạt NFR-03, TR-02 để đo tải demo và ngân sách                                                                   |
| Prerequisites                 | Baseline conventions; Queue wait vs model time, p50/p95, capped concurrency; access G3                          |
| Dependencies                  | T28                                                                                                             |
| Files/modules dự kiến         | load/evaluation scripts; docs/evidence tương lai (tên vị trí tương lai, không đã tạo)                           |
| Deliverables                  | Load/cost report với sample size và budget config                                                               |
| Acceptance / verification     | Không lẫn tenant/case; target p95<60s và <$0.03/case chỉ hypothesis; limit an toàn khi vượt                     |
| Complexity                    | Medium, timeboxed known scope                                                                                   |
| Risk                          | K14: chọn p95 từ quá ít mẫu hoặc tối ưu sai bottleneck                                                          |
| Priority / status             | P0 essential / Not started                                                                                      |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                       |
| Daily checkpoints             | D63                                                                                                             |

### T30 — Release gate MVP local

| Field                         | Definition                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M5 / Nghiệm thu MVP / Release gate MVP local                                                                              |
| Description / technical scope | Chạy full check và local E2E có actual DB/n8n/Woo/LLM; audit coverage RIDs; ghi known limits và đóng P0                   |
| Business purpose              | Đạt BR-01, TR-01, TR-02, DEP-01 để đối chiếu mvp exit criteria                                                            |
| Prerequisites                 | Baseline conventions; Traceability và evidence-based release review; access G2 G3                                         |
| Dependencies                  | T29, T12                                                                                                                  |
| Files/modules dự kiến         | docs/evidence; PROJECT_STATUS.md tương lai (tên vị trí tương lai, không đã tạo)                                           |
| Deliverables                  | MVP local evidence index và status                                                                                        |
| Acceptance / verification     | Hai intents status/returns + escalation, reviewer, stub sender; mọi critical safety test pass; no external delivery claim |
| Complexity                    | Medium, timeboxed known scope                                                                                             |
| Risk                          | K01: gọi stub email là integrated demo                                                                                    |
| Priority / status             | P0 essential / Not started                                                                                                |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                                 |
| Daily checkpoints             | D64                                                                                                                       |

### T31 — Gmail dedicated mailbox intake

| Field                         | Definition                                                                                                                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M6 / External demo channels / Gmail dedicated mailbox intake                                                                                                                                            |
| Description / technical scope | Kiểm scope tối thiểu node thực tế; dedicated test mailbox; plain text parse/HTML sanitize, attachments flag; Chạy WF01 fetch -> durable gateway ACK; duplicate/poll gap/auth expired và cursor strategy |
| Business purpose              | Đạt IR-03, FR-01, FR-10 để real intake và replay checkpoint                                                                                                                                             |
| Prerequisites                 | Baseline conventions; OAuth scope/refresh, MIME/base64url, provider IDs; access G4                                                                                                                      |
| Dependencies                  | T30                                                                                                                                                                                                     |
| Files/modules dự kiến         | gateway Gmail adapter; n8n WF01 tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                          |
| Deliverables                  | Gmail adapter và parser fixtures; Dedicated mailbox E2E intake evidence                                                                                                                                 |
| Acceptance / verification     | Stable Gmail message/thread IDs; From không cấp quyền order; không attachments/OCR; Không mark processed trước persist; OAuth fail báo rõ; unverified Gmail cần staff mapping                           |
| Complexity                    | High                                                                                                                                                                                                    |
| Risk                          | K15: consent/quota/refresh hoặc Gmail From bị coi verified                                                                                                                                              |
| Priority / status             | P1 demo/portfolio / Not started                                                                                                                                                                         |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                        |
| Daily checkpoints             | D68, D69                                                                                                                                                                                                |

### T32 — Resend sandbox dispatch

| Field                         | Definition                                                                                                                                                                                                                  |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M6 / External demo channels / Resend sandbox dispatch                                                                                                                                                                       |
| Description / technical scope | Thêm server-side send adapter fixed endpoint, stable key; tests timeout/429/409/permanent; sender off mặc định; Chỉ gửi test recipient thuộc user sau khi có quyền rõ; kiểm acceptance/provider ID và approved payload hash |
| Business purpose              | Đạt IR-04, FR-06, FR-07 để authorized controlled send                                                                                                                                                                       |
| Prerequisites                 | Baseline conventions; Idempotency 24h, test domain/recipient, deterministic HTTP; access G5                                                                                                                                 |
| Dependencies                  | T31, T11                                                                                                                                                                                                                    |
| Files/modules dự kiến         | gateway Resend adapter; n8n WF05 tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                             |
| Deliverables                  | Resend contract tests và dry-run preview; One authorized test-mail acceptance evidence                                                                                                                                      |
| Acceptance / verification     | To/from/subject/text chỉ từ immutable approved snapshot; không model gửi; Không claim delivered từ API200; nếu chưa có quyền giữ blocked gate, không chuyển stub thành real                                                 |
| Complexity                    | High                                                                                                                                                                                                                        |
| Risk                          | K07/K15: domain chưa verified hoặc send chưa được phép                                                                                                                                                                      |
| Priority / status             | P1 demo/portfolio / Not started                                                                                                                                                                                             |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                            |
| Daily checkpoints             | D70, D71                                                                                                                                                                                                                    |

### T33 — Signed callback và delivery reconciliation

| Field                         | Definition                                                                                                                                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Milestone / Epic / Feature    | M6 / External demo channels / Signed callback và delivery reconciliation                                                                                                                                                                               |
| Description / technical scope | Verify trước parse/mutate; timestamp tolerance; insert unique event receipt trước ACK; test replay/invalid signature; Định nghĩa transition partial order; sent cũ không ghi đè delivered/bounced; callback đua worker completion; reconcile ambiguous |
| Business purpose              | Đạt IR-04, FR-07, NFR-01 để delivery/bounce và race policy                                                                                                                                                                                             |
| Prerequisites                 | Baseline conventions; Raw bytes signature/timestamp, dedup, monotonic state; access G5                                                                                                                                                                 |
| Dependencies                  | T32                                                                                                                                                                                                                                                    |
| Files/modules dự kiến         | gateway /webhooks/resend; DB callback receipt tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                                           |
| Deliverables                  | Callback endpoint và signature tests; Executed delivery state matrix và test inbox evidence                                                                                                                                                            |
| Acceptance / verification     | Invalid/tampered body không đổi DB; duplicate receipt không double mutation; UI tách accepted/delivered/bounced/unknown; provider ID conflict được đưa human                                                                                           |
| Complexity                    | High                                                                                                                                                                                                                                                   |
| Risk                          | K07: callback out-of-order hoặc stale worker overwrite delivered                                                                                                                                                                                       |
| Priority / status             | P1 demo/portfolio / Not started                                                                                                                                                                                                                        |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                                       |
| Daily checkpoints             | D72, D73                                                                                                                                                                                                                                               |

### T34 — Notifications, error workflows và alert dedup

| Field                         | Definition                                                                                                                                                                                                             |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M6 / Orchestration handoff / Notifications, error workflows và alert dedup                                                                                                                                             |
| Description / technical scope | Dựng authenticated dashboard link; Slack private sandbox channel chat:write khi được phép; HTTP200 ok:false là lỗi; Kiểm repeated draft/error alerts, Slack429/down; WF07 recovery và independent heartbeat khác nguồn |
| Business purpose              | Đạt IR-05, FR-10, NFR-02 để dedupe, outage và recovery alerts                                                                                                                                                          |
| Prerequisites                 | Baseline conventions; n8n Error Trigger, Slack ok field, nonblocking alerts; access G6                                                                                                                                 |
| Dependencies                  | T33, T26                                                                                                                                                                                                               |
| Files/modules dự kiến         | n8n WF04/WF06/WF07; gateway notification ledger tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                         |
| Deliverables                  | Internal notification adapter và redacted error workflow; Alert dedup tests và outage evidence                                                                                                                         |
| Acceptance / verification     | Slack không là authority duyệt; cảnh báo không có raw customer data; Case/draft vẫn persist dù alert fail; không recursive error storm                                                                                 |
| Complexity                    | High                                                                                                                                                                                                                   |
| Risk                          | K16: Slack fail làm rollback case hoặc approve từ reaction                                                                                                                                                             |
| Priority / status             | P1 demo/portfolio / Not started                                                                                                                                                                                        |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                       |
| Daily checkpoints             | D74, D75                                                                                                                                                                                                               |

### T35 — Clean workflow import và demo environment

| Field                         | Definition                                                                                                                                                                                                                                |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M6 / Orchestration handoff / Clean workflow import và demo environment                                                                                                                                                                    |
| Description / technical scope | Export actual WF01-08 liên quan + tools01/02; bỏ credentials/execution PII; WF02 publish và WF08 eval wiring hoàn thiện; Rebuild app DB/runtime, seed rồi run full demo từ docs; localhost callback test hoặc staging nếu được phép riêng |
| Business purpose              | Đạt DEP-01, DEP-02, FR-10 để clean local demo rehearsal                                                                                                                                                                                   |
| Prerequisites                 | Baseline conventions; Sanitized n8n export, credential rebinding, runtime isolation; access G1 G2 G3 G4 G5 G6                                                                                                                             |
| Dependencies                  | T34                                                                                                                                                                                                                                       |
| Files/modules dự kiến         | n8n/exports tương lai; docs/setup; optional deploy proposal (tên vị trí tương lai, không đã tạo)                                                                                                                                          |
| Deliverables                  | Sanitized exports + import log + version matrix; Reproducible local demo bundle                                                                                                                                                           |
| Acceptance / verification     | WF/tool IDs reconnect và credentials bind có hướng dẫn; tool03 để V1; Remote staging chưa được authorize thì không deploy; callback real delivery evidence cần reachable authorized endpoint                                              |
| Complexity                    | High                                                                                                                                                                                                                                      |
| Risk                          | K12/K13/K17: export sạch nhưng import không chạy                                                                                                                                                                                          |
| Priority / status             | P1 demo/portfolio / Not started                                                                                                                                                                                                           |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                          |
| Daily checkpoints             | D76, D77                                                                                                                                                                                                                                  |

### T36 — Demo acceptance và optional staging plan

| Field                         | Definition                                                                                                                                                                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M6 / Nghiệm thu demo / Demo acceptance và optional staging plan                                                                                                                                                                             |
| Description / technical scope | Run Gmail -> staff verification -> Woo/policy/LLM -> reviewer -> Resend -> callback; replay/stale/timeout recovery; Rehearse 4-minute story; pin release config; viết topology/TLS/secrets/backups/budget/rollback proposal nếu cần staging |
| Business purpose              | Đạt BR-01, DEP-01, IR-03, IR-04 để demo release review và staging proposal                                                                                                                                                                  |
| Prerequisites                 | Baseline conventions; E2E provider testing và scope of evidence; access G4 G5 G6                                                                                                                                                            |
| Dependencies                  | T35                                                                                                                                                                                                                                         |
| Files/modules dự kiến         | tests/e2e; docs/demo và deployment proposal tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                                                  |
| Deliverables                  | Demo E2E evidence + actual screenshots; Demo release checklist và deployment work package                                                                                                                                                   |
| Acceptance / verification     | Provider evidence đầy đủ và P0 pass; hosted callback chỉ khi được phép; chưa đủ gate thì gọi local showcase; Demo local đạt; public/hosted deploy vẫn là gate riêng, không ngầm cam kết production                                          |
| Complexity                    | High                                                                                                                                                                                                                                        |
| Risk                          | K17: thời gian chờ DNS/OAuth hoặc deployment bị gộp miễn phí                                                                                                                                                                                |
| Priority / status             | P1 demo/portfolio / Not started                                                                                                                                                                                                             |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                                            |
| Daily checkpoints             | D78, D79                                                                                                                                                                                                                                    |

### T37 — Setup/API/architecture docs theo implementation

| Field                         | Definition                                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M7 / Portfolio handoff / Setup/API/architecture docs theo implementation                                 |
| Description / technical scope | Cập nhật README, auth roles, commands, endpoints/errors, ERD/flow và limitations; link executed evidence |
| Business purpose              | Đạt DEP-01, BR-02 để viết setup và api từ hệ thống đã chạy                                               |
| Prerequisites                 | Baseline conventions; API examples, evidence links, architecture documentation; access local             |
| Dependencies                  | T36                                                                                                      |
| Files/modules dự kiến         | README.md; docs/architecture/api/setup tương lai (tên vị trí tương lai, không đã tạo)                    |
| Deliverables                  | Handoff documentation                                                                                    |
| Acceptance / verification     | Không trích blueprint như runtime; không công bố URL/secret/account ID riêng                             |
| Complexity                    | Medium, timeboxed known scope                                                                            |
| Risk                          | K18: docs còn endpoint giả hoặc version cũ                                                               |
| Priority / status             | P1 demo/portfolio / Not started                                                                          |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                |
| Daily checkpoints             | D83                                                                                                      |

### T38 — Video 4 phút và ảnh từ runtime

| Field                         | Definition                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M7 / Portfolio handoff / Video 4 phút và ảnh từ runtime                                                     |
| Description / technical scope | Quay order/returns evidence, sửa/version approve, timeout retry, eval result; chụp source panel/stale guard |
| Business purpose              | Đạt BR-02 để quay walkthrough có lỗi và phục hồi                                                            |
| Prerequisites                 | Baseline conventions; Screen recording, redaction, evidence narration; access local                         |
| Dependencies                  | T37                                                                                                         |
| Files/modules dự kiến         | docs/demo asset links hoặc private artifact folder tương lai (tên vị trí tương lai, không đã tạo)           |
| Deliverables                  | 4-minute video và screenshot set                                                                            |
| Acceptance / verification     | Ảnh/video từ runtime thật, synthetic data và human approval rõ; không mockup giả completed                  |
| Complexity                    | Medium, timeboxed known scope                                                                               |
| Risk                          | K18: polish lấn thời gian hoặc lộ PII                                                                       |
| Priority / status             | P1 demo/portfolio / Not started                                                                             |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                   |
| Daily checkpoints             | D84                                                                                                         |

### T39 — Clean-room handoff và portfolio claims

| Field                         | Definition                                                                                                                                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M7 / Portfolio handoff / Clean-room handoff và portfolio claims                                                                                                                                                      |
| Description / technical scope | Một phiên sạch chạy npm ci, DB migrations/seed, workflow import và demo; ghi elapsed time và blockers; Kiểm license assets/secret patterns, links và source provenance; copy portfolio mô tả personal synthetic demo |
| Business purpose              | Đạt BR-02, DEP-01, SEC-06 để rà claims và publication readiness                                                                                                                                                      |
| Prerequisites                 | Baseline conventions; Setup validation, secret scan, license/ownership inventory; access local                                                                                                                       |
| Dependencies                  | T38                                                                                                                                                                                                                  |
| Files/modules dự kiến         | docs/setup; evidence index; portfolio copy tương lai (tên vị trí tương lai, không đã tạo)                                                                                                                            |
| Deliverables                  | Clean-room log và setup corrections; Publication-ready artifact bundle                                                                                                                                               |
| Acceptance / verification     | Người review tự lặp được; không dựa active MCP/global credentials không ghi chép; Không market/personal research trong public source; không claim client ROI/production/SLA; chưa push/publish                       |
| Complexity                    | High                                                                                                                                                                                                                 |
| Risk                          | K18: fresh setup fail hoặc claims vượt test evidence                                                                                                                                                                 |
| Priority / status             | P1 demo/portfolio / Not started                                                                                                                                                                                      |
| Estimated effort / confidence | 8h total; low-medium, PERT judgement trước spike                                                                                                                                                                     |
| Daily checkpoints             | D85, D86                                                                                                                                                                                                             |

### T40 — Portfolio release và retrospective

| Field                         | Definition                                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Milestone / Epic / Feature    | M7 / Nghiệm thu portfolio / Portfolio release và retrospective                                                      |
| Description / technical scope | Full check, đối chiếu requirements/evidence; ghi actual hours và debt; developer tự giải thích auth/retry/grounding |
| Business purpose              | Đạt BR-02, TR-01 để chốt artifact index và backlog v1                                                               |
| Prerequisites                 | Baseline conventions; Acceptance evidence review và re-estimation; access local                                     |
| Dependencies                  | T39                                                                                                                 |
| Files/modules dự kiến         | PROJECT_STATUS.md; docs/planning; portfolio artifact index tương lai (tên vị trí tương lai, không đã tạo)           |
| Deliverables                  | Portfolio-ready local package và V1 priorities                                                                      |
| Acceptance / verification     | Video/setup/tests/eval có link; không public URL nếu chưa publish; next authorization rõ                            |
| Complexity                    | Medium, timeboxed known scope                                                                                       |
| Risk                          | K01/K18: đánh dấu done khi external gate còn thiếu                                                                  |
| Priority / status             | P1 demo/portfolio / Not started                                                                                     |
| Estimated effort / confidence | 4h total; medium, fixed planning timebox; re-estimate nếu scope không fit                                           |
| Daily checkpoints             | D87                                                                                                                 |

## Risk-reserve work packages

Reserve là capacity cho rework mới vượt task assumptions, không feature, không cộng lại routine debug đã nằm trong task. Từng checkpoint có output issue log/test evidence trong daily roadmap. Không có issue thì release unused reserve và kéo task tiếp theo lên, không làm việc thừa để đủ giờ.

| ID  | Milestone | Hours | Risk pool       | Trigger                                             | Done                                                             |
| --- | --------- | ----- | --------------- | --------------------------------------------------- | ---------------------------------------------------------------- |
| B01 | M1        | 8     | K02/K03         | Khôi phục runtime/schema sau spike                  | DB reset + role matrix chạy lại trên target đúng                 |
| B02 | M2        | 12    | K05/K06         | Sửa race và UI binding xuyên module                 | Intake/approval/worker/browser regression pass                   |
| B03 | M3        | 12    | K04/K08/K09     | Sửa authorization/provenance và retrieval publish   | Mapping negative tests, real read và active-version gate pass    |
| B04 | M4        | 12    | K10/K11/K12     | Sửa node/model compatibility và grounding           | Re-run dev regression; không tune bằng held-out                  |
| B05 | M5        | 12    | K03/K07/K11/K14 | Sửa release blockers từ evaluation/restore          | Held-out mới nếu đã leak; critical reliability gates pass        |
| B06 | M6        | 12    | K12/K15/K16/K17 | Sửa provider/OAuth/export integration sau rehearsal | Actual provider/import E2E pass; waiting time vẫn theo dõi riêng |
| B07 | M7        | 4     | K18             | Sửa clean-room setup và bằng chứng portfolio        | Docs/video/evidence link khớp runtime                            |

## V1/future backlog: giữ requirement thấy được, không nằm trong352h

| Task | Purpose/scope                                                | Dependencies/gates                                | Deliverable / acceptance                                                                           | Priority | Planning estimate                                                                         |
| ---- | ------------------------------------------------------------ | ------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------- |
| V101 | TOOL03 product adapter và case-bound SKU allowlist           | T15,T18,M7; store scope                           | 0/1/many SKU typed result; no arbitrary product reads; authorized sandbox GET                      | P1       | O4/M7/P16=>E8h                                                                            |
| V102 | Product agent intent, evidence rule và regression evaluation | V101,T20,T27                                      | Gold product labels/claim rules, no invented inventory; reviewer flow; new evaluation report       | P1       | O6/M10/P26=>E12h                                                                          |
| V103 | Customer verification portal thay staff-attested mapping     | T14,T05; confirmed identity flow                  | Verified customer JWT/email + org/order binding, threat/negative tests; no From authorization      | P1       | O12/M20/P52=>E24h; low confidence                                                         |
| V104 | Hosted staging/publication                                   | T35,T37,T39; budget/hosting/send/deploy authority | TLS/auth/private editor/secrets/backup, clean deploy+rollback smoke; publication chỉ khi requested | P2       | O16/M22/P40=>E24h; planning envelope16–40h, cộng external wait; không trong M6 local demo |
| V105 | Shopify/pilot/hybrid retrieval investigation                 | M7; actual access/use case                        | Một selected-scope spike và revised estimate; không hứa implementation                             | P2       | 4h investigation timebox; implementation chưa estimate                                    |

V101/V102 phục vụ FR-11 confirmed product direction còn deferred. V103-V105 là proposed enhancements, không required cho local MVP. Không cộng các V1 hours vào schedule baseline. Không tự tạo speculative modules hay thư mục rỗng.
