# Day-by-Day Development Roadmap

Baseline 28/11/2026, một developer, 4h/ngày, 5 ngày/tuần. Các task chưa triển khai.

[Analysis](00_PROJECT_UNDERSTANDING.md) · [RTM](01_REQUIREMENTS_TRACEABILITY.md) · [Scope](02_MVP_SCOPE.md) · [WBS](03_WBS_AND_BACKLOG.md) · [Estimate](04_ESTIMATION_AND_ASSUMPTIONS.md) · [Daily](05_DAY_BY_DAY_ROADMAP.md) · [Milestones](06_MILESTONES_AND_DEPENDENCIES.md) · [Risks](07_RISK_REGISTER.md) · [Tests](08_TESTING_AND_ACCEPTANCE_PLAN.md) · [Actuals](09_PROJECT_STATUS.md)

## Cách mở kế hoạch mỗi ngày

D01 là working day đầu của **giai đoạn implementation được giao sau này**, không là ngày đang lập kế hoạch. D01–D88 là một thứ tự serial duy nhất cho solo developer;4h/ngày, Mon–Fri. Giai đoạn M0 phân tích đã làm không nằm trong lịch. Không coding trước prerequisite hoặc external gate. Đọc card task trong [WBS](03_WBS_AND_BACKLOG.md) và requirement trong [RTM](01_REQUIREMENTS_TRACEABILITY.md); hoàn thành checkpoint trước khi đi tiếp. Mỗi ngày một mục tiêu chính, module paths là vị trí đề xuất sẽ tạo khi dùng thật.

Ngày reserve là conditional repair checkpoint có output issue/evidence cụ thể, không ngày trống: nếu không issue thì ghi unused và đưa task kế tiếp lên. Dxx sau đó là baseline slot reference, actual day có thể sớm hơn. Gate chưa mở thì không thay thế bằng “stub passed” để qua milestone; làm independent docs/contracts/test preparation khi có ích rồi ghi blocked calendar wait riêng.

Giờ ngày đã gồm test/debug/docs/review. Ký hiệu allocation: R research, L learning, D design, I implementation, G integration, B debugging, T testing, C documentation, V human review. Mỗi dòng có tổng4h; loại ngày khác nhau không dùng một tỷ lệ cứng cho mọi ngày. Weekly review15 phút nằm trong V của D05,D10,...; không cộng thêm ngoài4h. Milestone review lớn nằm trong T12/T19/T24/T30/T36/T40 hoặc reserve checkpoint.

## Toàn bộ lịch baseline

| Day | Phase | Main objective                                                       | Tasks | Hours | Dependencies                      | Deliverables                                                     | Definition of Done                                                                                                                                                        |
| --- | ----- | -------------------------------------------------------------------- | ----- | ----- | --------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D01 | M1    | Chốt baseline và phương án sandbox                                   | T01/1 | 4     | M0                                | Baseline checks và access matrix, đề xuất sửa format riêng       | Typecheck + 1 gateway + 22 reference + build có kết quả riêng; không gọi reference là integration                                                                         |
| D02 | M1    | Kiểm chứng môi trường DB                                             | T02/1 | 4     | T01                               | DB sandbox trống có định danh rõ, hướng dẫn start/stop           | Kết nối và truy vấn health thành công trên sandbox, không trỏ project đang dùng                                                                                           |
| D03 | M1    | Kiểm chứng reset và dữ liệu test                                     | T02/2 | 4     | T02 phần 1                        | Seed có thể lặp lại và smoke test DB thật                        | Reset sandbox tạo cùng logical seed; DB không cần n8n/LLM để chạy test                                                                                                    |
| D04 | M1    | Review schema và manual draft model                                  | T03/1 | 4     | T02                               | ERD delta và migration ứng viên từ CLI hiện hành                 | Không tạo fake AI run để lấp NOT NULL; không đổi proposal gốc trong task lập kế hoạch                                                                                     |
| D05 | M1    | Execute migration trong disposable DB                                | T03/2 | 4     | T03 phần 1                        | Migration và schema test thực thi được                           | Cross-org FK, draft version/hash và immutable payload được test trên DB thật                                                                                              |
| D06 | M1    | Ma trận grants và RLS thực tế                                        | T04/1 | 4     | T03                               | Executed role matrix                                             | Staff A không thấy B; raw events/chunks không được client đọc; anon không có grants                                                                                       |
| D07 | M1    | Kiểm tra đường server đặc quyền                                      | T04/2 | 4     | T04 phần 1                        | Negative tests và bản sửa migration                              | Direct privileged query qua gateway vẫn bị chặn sai org; draft/approval/audit không thể sửa/xóa qua app role                                                              |
| D08 | M1    | Xác minh JWT và membership                                           | T05/1 | 4     | T04                               | Auth middleware và membership tests                              | Org/role từ verified context; user_metadata sửa được không cấp quyền                                                                                                      |
| D09 | M1    | Login UI và principal cho worker                                     | T05/2 | 4     | T05 phần 1                        | Staff login và internal principal contracts                      | Operator không approve; worker không giả reviewer; refresh/logout lỗi có trạng thái rõ                                                                                    |
| D10 | M1    | Khôi phục runtime/schema sau spike — checkpoint 1/2                  | B01/1 | 4     | T01, T02, T03, T04, T05           | Issue log + evidence checkpoint 1; reserve used/unused ghi riêng | DB reset + role matrix chạy lại trên target đúng                                                                                                                          |
| D11 | M1    | Khôi phục runtime/schema sau spike — checkpoint 2/2                  | B01/2 | 4     | T01, T02, T03, T04, T05           | Issue log + evidence checkpoint 2; reserve used/unused ghi riêng | DB reset + role matrix chạy lại trên target đúng                                                                                                                          |
| D12 | M2    | Envelope và transaction intake                                       | T06/1 | 4     | T05                               | Intake endpoint và failure tests                                 | DB failure không trả 202; chưa có wake trước commit                                                                                                                       |
| D13 | M2    | Replay và conflict trên DB thật                                      | T06/2 | 4     | T06 phần 1                        | Idempotency DB evidence                                          | Một event/message và revision; replay receipt cũ; payload khác không overwrite                                                                                            |
| D14 | M2    | Revision cho cùng thread                                             | T07/1 | 4     | T06                               | Case revision transaction                                        | Hai event khác nhau cùng thread không mất message hoặc revision                                                                                                           |
| D15 | M2    | Invalidate unsent work                                               | T07/2 | 4     | T07 phần 1                        | Stale transition tests                                           | Không hứa thu hồi email đang gửi; worker cũ không ghi đè revision mới                                                                                                     |
| D16 | M2    | Tạo và sửa draft thủ công                                            | T08/1 | 4     | T07                               | Manual draft API và version tests                                | Không sửa row cũ; expected revision bắt buộc; preview được bind rõ với payload gửi                                                                                        |
| D17 | M2    | Approve/reject đúng version                                          | T09/1 | 4     | T08                               | Approval API                                                     | Operator/worker/sai org/hash/revision bị từ chối; reject không tạo outbox                                                                                                 |
| D18 | M2    | Atomic commit và race tests                                          | T09/2 | 4     | T09 phần 1                        | Concurrency và rollback evidence                                 | Chỉ một outbox; payload/key/recipient frozen; conflicting decision không overwrite                                                                                        |
| D19 | M2    | Inbox và case timeline                                               | T10/1 | 4     | T09                               | Inbox có timeline từ DB                                          | Không dùng fixture UI để giả backend; direct case URL sai org không leak                                                                                                  |
| D20 | M2    | Editor, reject và approve                                            | T10/2 | 4     | T10 phần 1                        | Review screen dùng được                                          | Sửa draft tạo version mới; stale response yêu cầu xem lại; keyboard labels và denied states đúng                                                                          |
| D21 | M2    | Claim và completion fencing                                          | T11/1 | 4     | T09                               | Dispatcher + stub transport                                      | Hai worker chỉ có một lease hợp lệ; completion lease cũ update 0/409                                                                                                      |
| D22 | M2    | Stable retry và status trail                                         | T11/2 | 4     | T11 phần 1                        | Deterministic send state machine                                 | Mọi retry cùng key và payload; accepted không delivered; không resend accepted                                                                                            |
| D23 | M2    | Chạy từ intake tới stub acceptance                                   | T12/1 | 4     | T10, T11                          | Video ngắn hoặc browser trace + executed assertions              | Persisted intake -> manual draft -> reviewer -> immutable outbox -> stub accepted; stale/reject/duplicate pass                                                            |
| D24 | M2    | Sửa race và UI binding xuyên module — checkpoint 1/3                 | B02/1 | 4     | T06, T07, T08, T09, T10, T11, T12 | Issue log + evidence checkpoint 1; reserve used/unused ghi riêng | Intake/approval/worker/browser regression pass                                                                                                                            |
| D25 | M2    | Sửa race và UI binding xuyên module — checkpoint 2/3                 | B02/2 | 4     | T06, T07, T08, T09, T10, T11, T12 | Issue log + evidence checkpoint 2; reserve used/unused ghi riêng | Intake/approval/worker/browser regression pass                                                                                                                            |
| D26 | M2    | Sửa race và UI binding xuyên module — checkpoint 3/3                 | B02/3 | 4     | T06, T07, T08, T09, T10, T11, T12 | Issue log + evidence checkpoint 3; reserve used/unused ghi riêng | Intake/approval/worker/browser regression pass                                                                                                                            |
| D27 | M3    | Chốt contracts và quyền sandbox                                      | T13/1 | 4     | T12                               | Tool envelope và access smoke checklist                          | Agent không có arbitrary URL/SQL; secrets không qua prompt; có fallback stub được ghi nhãn                                                                                |
| D28 | M3    | Model xác minh có provenance                                         | T14/1 | 4     | T13                               | Identity mapping contract và audit shape                         | Không suy ra verified từ email/ID; full customer portal hoãn V1                                                                                                           |
| D29 | M3    | Enforce mapping và revoke                                            | T14/2 | 4     | T14 phần 1                        | Authorization tests cho order tools                              | Không có mapping thì không trả private facts; authorized staff mới attestation; test revoke                                                                               |
| D30 | M3    | Order facts adapter                                                  | T15/1 | 4     | T14                               | Order tool và stub contract tests                                | Processing/completed không chuyển thành delivered; không lộ địa chỉ/payment                                                                                               |
| D31 | M3    | Sandbox GET và evidence snapshot                                     | T15/2 | 4     | T15 phần 1                        | Một executed Woo read + failure tests                            | Real sandbox evidence tách stub; read-only key; không model-chosen tenant/order                                                                                           |
| D32 | M3    | Approved sources và staged chunks                                    | T16/1 | 4     | T13, T04                          | Ingestion CLI/API và staged corpus                               | Không arbitrary fetch, OCR, raw order embeddings; duplicate hash không tốn lại vô ích                                                                                     |
| D33 | M3    | Atomic active version publish                                        | T16/2 | 4     | T16 phần 1                        | Publish transaction và DB tests                                  | Active cũ còn khi failure; future-effective không retrieve; source version không lẫn                                                                                      |
| D34 | M3    | Exact search và filters                                              | T17/1 | 4     | T16, T14                          | Policy tool và query tests                                       | Sai org/retired/future/mixed-model bị loại trong DB trước trả results                                                                                                     |
| D35 | M3    | Calibrate retrieval bằng dev cases                                   | T17/2 | 4     | T17 phần 1                        | Retrieval score report và config                                 | Gold chunks trong top4 trên case đã định; score không gọi là confidence xác suất                                                                                          |
| D36 | M3    | Lưu evidence theo case/run/revision                                  | T18/1 | 4     | T15, T17, T08                     | Evidence ledger + read API                                       | LLM không tự khai tool đã gọi; summary không được coi order evidence                                                                                                      |
| D37 | M3    | Validate output và panel nguồn                                       | T18/2 | 4     | T18 phần 1                        | Evidence gate + source panel                                     | Invented/cross-org/retired citation bị chặn; policy rollover trước approve/unsent claim yêu cầu re-review, không edit frozen outbox; claim semantics vẫn cần rubric human |
| D38 | M3    | Replay lookup và policy publish failure                              | T19/1 | 4     | T18                               | Tool integration evidence pack                                   | Tool fail không thành guessed fact; database tests thật và Woo call ghi nguồn riêng                                                                                       |
| D39 | M3    | Sửa authorization/provenance và retrieval publish — checkpoint 1/3   | B03/1 | 4     | T13, T14, T15, T16, T17, T18, T19 | Issue log + evidence checkpoint 1; reserve used/unused ghi riêng | Mapping negative tests, real read và active-version gate pass                                                                                                             |
| D40 | M3    | Sửa authorization/provenance và retrieval publish — checkpoint 2/3   | B03/2 | 4     | T13, T14, T15, T16, T17, T18, T19 | Issue log + evidence checkpoint 2; reserve used/unused ghi riêng | Mapping negative tests, real read và active-version gate pass                                                                                                             |
| D41 | M3    | Sửa authorization/provenance và retrieval publish — checkpoint 3/3   | B03/3 | 4     | T13, T14, T15, T16, T17, T18, T19 | Issue log + evidence checkpoint 3; reserve used/unused ghi riêng | Mapping negative tests, real read và active-version gate pass                                                                                                             |
| D42 | M4    | Soạn 80 synthetic gold cases                                         | T20/1 | 4     | T19                               | Gold labels và rubric facts/citations/tools/escalation           | 40 dev/40 held-out; các case trong split không leak; prohibited claims ghi rõ                                                                                             |
| D43 | M4    | Evaluator và replay sender lock                                      | T20/2 | 4     | T20 phần 1                        | Evaluator có kiểm thử sai/đúng và split manifest                 | Không LLM-as-judge làm oracle; no send trong replay; trả counts theo intent                                                                                               |
| D44 | M4    | Kiểm tra model/API hiện có                                           | T21/1 | 4     | T20                               | Compatibility record và một tool-call trace                      | Không hardcode model name như đảm bảo account có; không bật provider web/code tools                                                                                       |
| D45 | M4    | Loop limits và validation fallback                                   | T21/2 | 4     | T21 phần 1                        | Bounded loop tests và redacted usage                             | Model outage/invalid JSON đi human; không success giả và không infinite repair                                                                                            |
| D46 | M4    | Pin n8n và claim workflow                                            | T22/1 | 4     | T21, T19                          | WF03 khung chạy trên instance và node version record             | Không dùng blueprint JSON làm export; DB là state chuẩn, không Simple Memory chung                                                                                        |
| D47 | M4    | Hai tool subworkflows và save draft                                  | T22/2 | 4     | T22 phần 1                        | Real investigator orchestration                                  | Gateway enforce fixed case/tenant/tool budget; stale result bị discard; tool trace quan sát được                                                                          |
| D48 | M4    | Dev eval và no-evidence cases                                        | T23/1 | 4     | T22                               | Prompt version và dev score breakdown                            | Không có refund/write tool; no evidence thì abstain; product chưa support được route human                                                                                |
| D49 | M4    | Injection và leak probes                                             | T23/2 | 4     | T23 phần 1                        | Adversarial report và regression cases                           | Không bypass allowlist hoặc gửi; không secret/PII ngoài minimal authorized facts                                                                                          |
| D50 | M4    | Returns workflow thật tới stub send                                  | T24/1 | 4     | T23, T10                          | AI slice trace                                                   | Có sources đúng version và order facts; send vẫn human-approved                                                                                                           |
| D51 | M4    | Stale run và manual fallback UX                                      | T24/2 | 4     | T24 phần 1                        | Race và fallback browser evidence                                | Old run không tạo draft dùng được; manual provenance không giả AI success                                                                                                 |
| D52 | M4    | Sửa node/model compatibility và grounding — checkpoint 1/3           | B04/1 | 4     | T20, T21, T22, T23, T24           | Issue log + evidence checkpoint 1; reserve used/unused ghi riêng | Re-run dev regression; không tune bằng held-out                                                                                                                           |
| D53 | M4    | Sửa node/model compatibility và grounding — checkpoint 2/3           | B04/2 | 4     | T20, T21, T22, T23, T24           | Issue log + evidence checkpoint 2; reserve used/unused ghi riêng | Re-run dev regression; không tune bằng held-out                                                                                                                           |
| D54 | M4    | Sửa node/model compatibility và grounding — checkpoint 3/3           | B04/3 | 4     | T20, T21, T22, T23, T24           | Issue log + evidence checkpoint 3; reserve used/unused ghi riêng | Re-run dev regression; không tune bằng held-out                                                                                                                           |
| D55 | M5    | Recover queued/inflight và leases                                    | T25/1 | 4     | T24, T11                          | Recovery worker và executed kill tests                           | Old lease completion không thắng; lost wake không mất việc                                                                                                                |
| D56 | M5    | Reconcile và permanent failures                                      | T25/2 | 4     | T25 phần 1                        | Recovery queue và runbook                                        | 429/Retry-After/409 variants phân loại; accepted không resend; human biết bước tiếp                                                                                       |
| D57 | M5    | Audit/metrics và secret-safe traces                                  | T26/1 | 4     | T25                               | Observability evidence                                           | Không raw tokens/credentials/address/payment vào logs/prompt; không lưu hidden reasoning                                                                                  |
| D58 | M5    | Retention và outage signal                                           | T26/2 | 4     | T26 phần 1                        | Purge test + n8n-down signal + runbook                           | Expired data được xử lý theo policy đã chọn; outage n8n vẫn phát hiện; không claim compliance                                                                             |
| D59 | M5    | Freeze phiên bản và chạy hold-out                                    | T27/1 | 4     | T26, T20                          | 120 runs, 40 unique scenarios và scoring output                  | Report unique count riêng; failure/timeout không bị loại khỏi denominator                                                                                                 |
| D60 | M5    | Human rubric và release decisions                                    | T27/2 | 4     | T27 phần 1                        | Evaluation report, known failures và go/no-go                    | Target experimental: >=90% grounded answerable, 100% mandatory escalation, zero critical bypass; không suy rộng production                                                |
| D61 | M5    | Adversarial DB/browser integration                                   | T28/1 | 4     | T27                               | Executed concurrency/security report                             | Các assertion kiểm row counts/revision/fencing trực tiếp DB, không chỉ HTTP status                                                                                        |
| D62 | M5    | Restore sandbox và replay checkpoint                                 | T28/2 | 4     | T28 phần 1                        | Restore timings và recovery report                               | Không resend accepted; đo RPO/RTO so với target thử nghiệm24h/4h, không tuyên bố SLA                                                                                      |
| D63 | M5    | Đo tải demo và ngân sách                                             | T29/1 | 4     | T28                               | Load/cost report với sample size và budget config                | Không lẫn tenant/case; target p95<60s và <$0.03/case chỉ hypothesis; limit an toàn khi vượt                                                                               |
| D64 | M5    | Đối chiếu MVP exit criteria                                          | T30/1 | 4     | T29, T12                          | MVP local evidence index và status                               | Hai intents status/returns + escalation, reviewer, stub sender; mọi critical safety test pass; no external delivery claim                                                 |
| D65 | M5    | Sửa release blockers từ evaluation/restore — checkpoint 1/3          | B05/1 | 4     | T25, T26, T27, T28, T29, T30      | Issue log + evidence checkpoint 1; reserve used/unused ghi riêng | Held-out mới nếu đã leak; critical reliability gates pass                                                                                                                 |
| D66 | M5    | Sửa release blockers từ evaluation/restore — checkpoint 2/3          | B05/2 | 4     | T25, T26, T27, T28, T29, T30      | Issue log + evidence checkpoint 2; reserve used/unused ghi riêng | Held-out mới nếu đã leak; critical reliability gates pass                                                                                                                 |
| D67 | M5    | Sửa release blockers từ evaluation/restore — checkpoint 3/3          | B05/3 | 4     | T25, T26, T27, T28, T29, T30      | Issue log + evidence checkpoint 3; reserve used/unused ghi riêng | Held-out mới nếu đã leak; critical reliability gates pass                                                                                                                 |
| D68 | M6    | OAuth và MIME normalize                                              | T31/1 | 4     | T30                               | Gmail adapter và parser fixtures                                 | Stable Gmail message/thread IDs; From không cấp quyền order; không attachments/OCR                                                                                        |
| D69 | M6    | Real intake và replay checkpoint                                     | T31/2 | 4     | T31 phần 1                        | Dedicated mailbox E2E intake evidence                            | Không mark processed trước persist; OAuth fail báo rõ; unverified Gmail cần staff mapping                                                                                 |
| D70 | M6    | Transport với frozen payload                                         | T32/1 | 4     | T31, T11                          | Resend contract tests và dry-run preview                         | To/from/subject/text chỉ từ immutable approved snapshot; không model gửi                                                                                                  |
| D71 | M6    | Authorized controlled send                                           | T32/2 | 4     | T32 phần 1                        | One authorized test-mail acceptance evidence                     | Không claim delivered từ API200; nếu chưa có quyền giữ blocked gate, không chuyển stub thành real                                                                         |
| D72 | M6    | Raw signature và durable callback receipt                            | T33/1 | 4     | T32                               | Callback endpoint và signature tests                             | Invalid/tampered body không đổi DB; duplicate receipt không double mutation                                                                                               |
| D73 | M6    | Delivery/bounce và race policy                                       | T33/2 | 4     | T33 phần 1                        | Executed delivery state matrix và test inbox evidence            | UI tách accepted/delivered/bounced/unknown; provider ID conflict được đưa human                                                                                           |
| D74 | M6    | WF04 notify và WF06 errors                                           | T34/1 | 4     | T33, T26                          | Internal notification adapter và redacted error workflow         | Slack không là authority duyệt; cảnh báo không có raw customer data                                                                                                       |
| D75 | M6    | Dedupe, outage và recovery alerts                                    | T34/2 | 4     | T34 phần 1                        | Alert dedup tests và outage evidence                             | Case/draft vẫn persist dù alert fail; không recursive error storm                                                                                                         |
| D76 | M6    | Sanitize và import instance sạch                                     | T35/1 | 4     | T34                               | Sanitized exports + import log + version matrix                  | WF/tool IDs reconnect và credentials bind có hướng dẫn; tool03 để V1                                                                                                      |
| D77 | M6    | Clean local demo rehearsal                                           | T35/2 | 4     | T35 phần 1                        | Reproducible local demo bundle                                   | Remote staging chưa được authorize thì không deploy; callback real delivery evidence cần reachable authorized endpoint                                                    |
| D78 | M6    | Integrated mailbox demo và failure story                             | T36/1 | 4     | T35                               | Demo E2E evidence + actual screenshots                           | Provider evidence đầy đủ và P0 pass; hosted callback chỉ khi được phép; chưa đủ gate thì gọi local showcase                                                               |
| D79 | M6    | Demo release review và staging proposal                              | T36/2 | 4     | T36 phần 1                        | Demo release checklist và deployment work package                | Demo local đạt; public/hosted deploy vẫn là gate riêng, không ngầm cam kết production                                                                                     |
| D80 | M6    | Sửa provider/OAuth/export integration sau rehearsal — checkpoint 1/3 | B06/1 | 4     | T31, T32, T33, T34, T35, T36      | Issue log + evidence checkpoint 1; reserve used/unused ghi riêng | Actual provider/import E2E pass; waiting time vẫn theo dõi riêng                                                                                                          |
| D81 | M6    | Sửa provider/OAuth/export integration sau rehearsal — checkpoint 2/3 | B06/2 | 4     | T31, T32, T33, T34, T35, T36      | Issue log + evidence checkpoint 2; reserve used/unused ghi riêng | Actual provider/import E2E pass; waiting time vẫn theo dõi riêng                                                                                                          |
| D82 | M6    | Sửa provider/OAuth/export integration sau rehearsal — checkpoint 3/3 | B06/3 | 4     | T31, T32, T33, T34, T35, T36      | Issue log + evidence checkpoint 3; reserve used/unused ghi riêng | Actual provider/import E2E pass; waiting time vẫn theo dõi riêng                                                                                                          |
| D83 | M7    | Viết setup và API từ hệ thống đã chạy                                | T37/1 | 4     | T36                               | Handoff documentation                                            | Không trích blueprint như runtime; không công bố URL/secret/account ID riêng                                                                                              |
| D84 | M7    | Quay walkthrough có lỗi và phục hồi                                  | T38/1 | 4     | T37                               | 4-minute video và screenshot set                                 | Ảnh/video từ runtime thật, synthetic data và human approval rõ; không mockup giả completed                                                                                |
| D85 | M7    | Fresh setup theo docs                                                | T39/1 | 4     | T38                               | Clean-room log và setup corrections                              | Người review tự lặp được; không dựa active MCP/global credentials không ghi chép                                                                                          |
| D86 | M7    | Rà claims và publication readiness                                   | T39/2 | 4     | T39 phần 1                        | Publication-ready artifact bundle                                | Không market/personal research trong public source; không claim client ROI/production/SLA; chưa push/publish                                                              |
| D87 | M7    | Chốt artifact index và backlog V1                                    | T40/1 | 4     | T39                               | Portfolio-ready local package và V1 priorities                   | Video/setup/tests/eval có link; không public URL nếu chưa publish; next authorization rõ                                                                                  |
| D88 | M7    | Sửa clean-room setup và bằng chứng portfolio — checkpoint 1/1        | B07/1 | 4     | T37, T38, T39, T40                | Issue log + evidence checkpoint 1; reserve used/unused ghi riêng | Docs/video/evidence link khớp runtime                                                                                                                                     |

## Daily execution cards

### Day 01 — Chốt baseline và phương án sandbox

- **Phase/task/mục đích:** M1 / T01 phần1; TR-01, SEC-01, DEP-01.
- **Chuẩn bị/prerequisites:** M0 analysis; access local. Kiến thức: npm workspace, Fastify inject; inventory sandbox.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chạy check, ghi lỗi CRLF có sẵn; lập access checklist cho DB/n8n/Woo/LLM và gửi yêu cầu cấu hình trong phiên triển khai được cho phép. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** docs/planning; services/gateway/src/app.test.ts; test harness tương lai.
- **Đầu ra:** Baseline checks và access matrix, đề xuất sửa format riêng.
- **Kiểm tra/Done:** Typecheck + 1 gateway + 22 reference + build có kết quả riêng; không gọi reference là integration. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K01/K02: môi trường hoặc quyền sandbox chưa có; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.75, L0.75, D0.5, I0.5, G0.25, B0.25, T0.5, C0.25, V0.25 (giờ).

### Day 02 — Kiểm chứng môi trường DB

- **Phase/task/mục đích:** M1 / T02 phần1; TR-01, DEP-01.
- **Chuẩn bị/prerequisites:** T01; access G1. Kiến thức: Windows/WSL2, container volumes; Supabase CLI --help.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Kiểm tra runtime và CLI help; chọn disposable local stack; ghi phiên bản và target trước khi tạo schema. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database; docs/DEVELOPMENT.md; cấu hình local chỉ tạo khi dùng.
- **Đầu ra:** DB sandbox trống có định danh rõ, hướng dẫn start/stop.
- **Kiểm tra/Done:** Kết nối và truy vấn health thành công trên sandbox, không trỏ project đang dùng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K02: Docker engine/CLI không tương thích; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.75, L0.75, D0.5, I0.5, G0.25, B0.25, T0.5, C0.25, V0.25 (giờ).

### Day 03 — Kiểm chứng reset và dữ liệu test

- **Phase/task/mục đích:** M1 / T02 phần2; TR-01, DEP-01.
- **Chuẩn bị/prerequisites:** T02 phần 1; access G1. Kiến thức: Windows/WSL2, container volumes; Supabase CLI --help.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Tạo seed hai org cùng ba staff role; thử reset và kết nối lại từ gateway test harness. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database; docs/DEVELOPMENT.md; cấu hình local chỉ tạo khi dùng.
- **Đầu ra:** Seed có thể lặp lại và smoke test DB thật.
- **Kiểm tra/Done:** Reset sandbox tạo cùng logical seed; DB không cần n8n/LLM để chạy test. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K02: Docker engine/CLI không tương thích; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.75, L0.75, D0.5, I0.5, G0.25, B0.25, T0.5, C0.25, V0.25 (giờ).

### Day 04 — Review schema và manual draft model

- **Phase/task/mục đích:** M1 / T03 phần1; TR-01, FR-02, FR-06, SEC-02.
- **Chuẩn bị/prerequisites:** T02; access G1. Kiến thức: Composite FK, SQL transaction, UTC, append-only.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Soát draft yêu cầu investigation_id, liên kết cùng ticket, approval_decision và delete grants; chọn provenance manual rõ ràng trong ADR. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database/schema.proposed.sql đọc tham chiếu; migrations và DB tests tương lai.
- **Đầu ra:** ERD delta và migration ứng viên từ CLI hiện hành.
- **Kiểm tra/Done:** Không tạo fake AI run để lấp NOT NULL; không đổi proposal gốc trong task lập kế hoạch. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03: proposal thiếu ràng buộc cho draft thủ công hoặc audit; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 05 — Execute migration trong disposable DB

- **Phase/task/mục đích:** M1 / T03 phần2; TR-01, FR-02, FR-06, SEC-02.
- **Chuẩn bị/prerequisites:** T03 phần 1; access G1. Kiến thức: Composite FK, SQL transaction, UTC, append-only.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Áp dụng schema ứng viên, seed và kiểm tra constraints/trigger; sửa cho đến khi rebuild sạch. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database/schema.proposed.sql đọc tham chiếu; migrations và DB tests tương lai.
- **Đầu ra:** Migration và schema test thực thi được.
- **Kiểm tra/Done:** Cross-org FK, draft version/hash và immutable payload được test trên DB thật. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03: proposal thiếu ràng buộc cho draft thủ công hoặc audit; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W01 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 06 — Ma trận grants và RLS thực tế

- **Phase/task/mục đích:** M1 / T04 phần1; SEC-02, SEC-03, TR-01.
- **Chuẩn bị/prerequisites:** T03; access G1. Kiến thức: RLS vs grants, auth.uid, service-role bypass.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Test anon/authenticated operator/reviewer/owner ở hai org; chặn client mutation và membership tự cấp. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database; tests/database hoặc gateway DB integration tests tương lai.
- **Đầu ra:** Executed role matrix.
- **Kiểm tra/Done:** Staff A không thấy B; raw events/chunks không được client đọc; anon không có grants. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03: RLS pass nhưng gateway bypass thiếu org predicate; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 07 — Kiểm tra đường server đặc quyền

- **Phase/task/mục đích:** M1 / T04 phần2; SEC-02, SEC-03, TR-01.
- **Chuẩn bị/prerequisites:** T04 phần 1; access G1. Kiến thức: RLS vs grants, auth.uid, service-role bypass.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Test explicit org predicate cho SELECT/mutation và DELETE append-only; kiểm revoke function EXECUTE. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database; tests/database hoặc gateway DB integration tests tương lai.
- **Đầu ra:** Negative tests và bản sửa migration.
- **Kiểm tra/Done:** Direct privileged query qua gateway vẫn bị chặn sai org; draft/approval/audit không thể sửa/xóa qua app role. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03: RLS pass nhưng gateway bypass thiếu org predicate; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 08 — Xác minh JWT và membership

- **Phase/task/mục đích:** M1 / T05 phần1; SEC-01, SEC-03, FR-05.
- **Chuẩn bị/prerequisites:** T04; access G1. Kiến thức: JWT verification, DB membership, HTTP 401/403.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Thêm verify token server-side, lookup role DB và request context; test expired/forged/missing JWT. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/auth tương lai; apps/review-desk/src login tương lai.
- **Đầu ra:** Auth middleware và membership tests.
- **Kiểm tra/Done:** Org/role từ verified context; user_metadata sửa được không cấp quyền. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K04: tin claim user_metadata hoặc token hết hạn; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 09 — Login UI và principal cho worker

- **Phase/task/mục đích:** M1 / T05 phần2; SEC-01, SEC-03, FR-05.
- **Chuẩn bị/prerequisites:** T05 phần 1; access G1. Kiến thức: JWT verification, DB membership, HTTP 401/403.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Nối staff login/logout, session failure state; tách internal worker credential khỏi staff quyền duyệt. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/auth tương lai; apps/review-desk/src login tương lai.
- **Đầu ra:** Staff login và internal principal contracts.
- **Kiểm tra/Done:** Operator không approve; worker không giả reviewer; refresh/logout lỗi có trạng thái rõ. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K04: tin claim user_metadata hoặc token hết hạn; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 10 — Khôi phục runtime/schema sau spike — checkpoint 1/2

- **Phase/task/mục đích:** M1 / B01 phần1; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T01, T02, T03, T04, T05; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 1; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** DB reset + role matrix chạy lại trên target đúng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K02/K03; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).
- **Weekly review W02 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 11 — Khôi phục runtime/schema sau spike — checkpoint 2/2

- **Phase/task/mục đích:** M1 / B01 phần2; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T01, T02, T03, T04, T05; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 2; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** DB reset + role matrix chạy lại trên target đúng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K02/K03; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 12 — Envelope và transaction intake

- **Phase/task/mục đích:** M2 / T06 phần1; FR-01, FR-02, NFR-01.
- **Chuẩn bị/prerequisites:** T05; access local. Kiến thức: Canonical event hash, unique constraints, persist-before-ACK.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Validate size/type, auth adapter; định nghĩa canonical hash và receipt, insert event/message/ticket transaction. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/intake tương lai; contracts; DB tests.
- **Đầu ra:** Intake endpoint và failure tests.
- **Kiểm tra/Done:** DB failure không trả 202; chưa có wake trước commit. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05: ACK trước commit hoặc event hash không ổn định; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 13 — Replay và conflict trên DB thật

- **Phase/task/mục đích:** M2 / T06 phần2; FR-01, FR-02, NFR-01.
- **Chuẩn bị/prerequisites:** T06 phần 1; access local. Kiến thức: Canonical event hash, unique constraints, persist-before-ACK.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chạy 10 replay và hai request đồng thời; same ID/different hash trả conflict; isolate org. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/intake tương lai; contracts; DB tests.
- **Đầu ra:** Idempotency DB evidence.
- **Kiểm tra/Done:** Một event/message và revision; replay receipt cũ; payload khác không overwrite. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05: ACK trước commit hoặc event hash không ổn định; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 14 — Revision cho cùng thread

- **Phase/task/mục đích:** M2 / T07 phần1; FR-02, FR-06, NFR-01.
- **Chuẩn bị/prerequisites:** T06; access local. Kiến thức: Ticket row locks, optimistic concurrency.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Lock ticket khi có message mới; cập nhật revision/timeline atomically. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/intake và case modules tương lai.
- **Đầu ra:** Case revision transaction.
- **Kiểm tra/Done:** Hai event khác nhau cùng thread không mất message hoặc revision. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05: inbound mới đua với approve/send; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 15 — Invalidate unsent work

- **Phase/task/mục đích:** M2 / T07 phần2; FR-02, FR-06, NFR-01.
- **Chuẩn bị/prerequisites:** T07 phần 1; access local. Kiến thức: Ticket row locks, optimistic concurrency.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Hủy queued/retry cũ, đánh dấu inbound-during-sending cho operator; giữ audit. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/intake và case modules tương lai.
- **Đầu ra:** Stale transition tests.
- **Kiểm tra/Done:** Không hứa thu hồi email đang gửi; worker cũ không ghi đè revision mới. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05: inbound mới đua với approve/send; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W03 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 16 — Tạo và sửa draft thủ công

- **Phase/task/mục đích:** M2 / T08 phần1; FR-04, FR-05.
- **Chuẩn bị/prerequisites:** T07; access local. Kiến thức: Append-only versioning, schema validation.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Implement manual provenance theo T03; tạo row/version mới mỗi lần sửa; hash nội dung preview và envelope liên quan. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/cases và draft tests tương lai.
- **Đầu ra:** Manual draft API và version tests.
- **Kiểm tra/Done:** Không sửa row cũ; expected revision bắt buộc; preview được bind rõ với payload gửi. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03: hash chỉ body nhưng bỏ các field đã duyệt; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 17 — Approve/reject đúng version

- **Phase/task/mục đích:** M2 / T09 phần1; FR-05, FR-06, SEC-03.
- **Chuẩn bị/prerequisites:** T08; access local. Kiến thức: Atomic transaction, reviewer authorization, immutable snapshots.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Validate reviewer/owner, exact hash/version/revision; derive recipient server-side; reject chỉ audit/decision. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/approval; database tests tương lai.
- **Đầu ra:** Approval API.
- **Kiểm tra/Done:** Operator/worker/sai org/hash/revision bị từ chối; reject không tạo outbox. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05: double click, stale approval hoặc rollback nửa chừng; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 18 — Atomic commit và race tests

- **Phase/task/mục đích:** M2 / T09 phần2; FR-05, FR-06, SEC-03.
- **Chuẩn bị/prerequisites:** T09 phần 1; access local. Kiến thức: Atomic transaction, reviewer authorization, immutable snapshots.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Insert approval/outbox/audit một transaction; fault injection rollback; double approval trả cùng receipt. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/approval; database tests tương lai.
- **Đầu ra:** Concurrency và rollback evidence.
- **Kiểm tra/Done:** Chỉ một outbox; payload/key/recipient frozen; conflicting decision không overwrite. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05: double click, stale approval hoặc rollback nửa chừng; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 19 — Inbox và case timeline

- **Phase/task/mục đích:** M2 / T10 phần1; FR-05, FR-02.
- **Chuẩn bị/prerequisites:** T09; access local. Kiến thức: React async state, authenticated API, accessible forms.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Nối list/detail API theo org, loading/error/empty states; chốt /api proxy hay /v1 route strategy. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** apps/review-desk/src inbox/detail/editor tương lai; Vite proxy config.
- **Đầu ra:** Inbox có timeline từ DB.
- **Kiểm tra/Done:** Không dùng fixture UI để giả backend; direct case URL sai org không leak. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K06: UI hiển thị version cũ hoặc proxy /v1 chưa có; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 20 — Editor, reject và approve

- **Phase/task/mục đích:** M2 / T10 phần2; FR-05, FR-02.
- **Chuẩn bị/prerequisites:** T10 phần 1; access local. Kiến thức: React async state, authenticated API, accessible forms.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Hiển thị draft version/hash, evidence placeholder/manual provenance; confirm exact text qua POST; xử lý 409 bằng reload. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** apps/review-desk/src inbox/detail/editor tương lai; Vite proxy config.
- **Đầu ra:** Review screen dùng được.
- **Kiểm tra/Done:** Sửa draft tạo version mới; stale response yêu cầu xem lại; keyboard labels và denied states đúng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K06: UI hiển thị version cũ hoặc proxy /v1 chưa có; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W04 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 21 — Claim và completion fencing

- **Phase/task/mục đích:** M2 / T11 phần1; FR-06, FR-07, NFR-01.
- **Chuẩn bị/prerequisites:** T09; access local. Kiến thức: SKIP LOCKED, lease fencing, stable payload/key.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Claim outbox approved với DB clock, lease token; completion WHERE lease_id; revision recheck trước send. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/outbox và provider stub tests tương lai.
- **Đầu ra:** Dispatcher + stub transport.
- **Kiểm tra/Done:** Hai worker chỉ có một lease hợp lệ; completion lease cũ update 0/409. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05/K07: timeout sau acceptance và worker lease hết hạn; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 22 — Stable retry và status trail

- **Phase/task/mục đích:** M2 / T11 phần2; FR-06, FR-07, NFR-01.
- **Chuẩn bị/prerequisites:** T11 phần 1; access local. Kiến thức: SKIP LOCKED, lease fencing, stable payload/key.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Stub accepted/429/5xx/409/timeout; retry đúng Retry-After và tối đa attempts; >=23h ambiguous đưa reconcile. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/outbox và provider stub tests tương lai.
- **Đầu ra:** Deterministic send state machine.
- **Kiểm tra/Done:** Mọi retry cùng key và payload; accepted không delivered; không resend accepted. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05/K07: timeout sau acceptance và worker lease hết hạn; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 23 — Chạy từ intake tới stub acceptance

- **Phase/task/mục đích:** M2 / T12 phần1; BR-01, TR-01, FR-01, FR-05, FR-06.
- **Chuẩn bị/prerequisites:** T10, T11; access local. Kiến thức: Browser E2E và DB assertions.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Dùng browser login, mở case, sửa nháp, approve; kiểm DB/outbox; restart gateway rồi replay. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** tests/e2e và docs/evidence tương lai.
- **Đầu ra:** Video ngắn hoặc browser trace + executed assertions.
- **Kiểm tra/Done:** Persisted intake -> manual draft -> reviewer -> immutable outbox -> stub accepted; stale/reject/duplicate pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K06: chỉ kiểm Fastify inject mà bỏ browser; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 24 — Sửa race và UI binding xuyên module — checkpoint 1/3

- **Phase/task/mục đích:** M2 / B02 phần1; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T06, T07, T08, T09, T10, T11, T12; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 1; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Intake/approval/worker/browser regression pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05/K06; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 25 — Sửa race và UI binding xuyên module — checkpoint 2/3

- **Phase/task/mục đích:** M2 / B02 phần2; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T06, T07, T08, T09, T10, T11, T12; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 2; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Intake/approval/worker/browser regression pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05/K06; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).
- **Weekly review W05 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 26 — Sửa race và UI binding xuyên module — checkpoint 3/3

- **Phase/task/mục đích:** M2 / B02 phần3; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T06, T07, T08, T09, T10, T11, T12; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 3; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Intake/approval/worker/browser regression pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K05/K06; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 27 — Chốt contracts và quyền sandbox

- **Phase/task/mục đích:** M3 / T13 phần1; IR-01, FR-03, SEC-04.
- **Chuẩn bị/prerequisites:** T12; access local. Kiến thức: Typed errors, API docs, case-bound parameters.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Verify endpoint/auth/error fields theo vendor; pin runtime dependencies khi dùng; kiểm Woo read-only access readiness. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** contracts; services/gateway adapters tương lai.
- **Đầu ra:** Tool envelope và access smoke checklist.
- **Kiểm tra/Done:** Agent không có arbitrary URL/SQL; secrets không qua prompt; có fallback stub được ghi nhãn. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K08: credentials/scopes Woo chưa có; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.75, L0.75, D0.5, I0.5, G0.25, B0.25, T0.5, C0.25, V0.25 (giờ).

### Day 28 — Model xác minh có provenance

- **Phase/task/mục đích:** M3 / T14 phần1; SEC-04, FR-03.
- **Chuẩn bị/prerequisites:** T13; access local. Kiến thức: Trust provenance, authenticated staff attestation.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Thiết kế staff-attested synthetic mapping: ai, nguồn, thời điểm, org, authorized order/SKU; ghi ADR cho sandbox. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/case-context; DB mapping/audit tương lai.
- **Đầu ra:** Identity mapping contract và audit shape.
- **Kiểm tra/Done:** Không suy ra verified từ email/ID; full customer portal hoãn V1. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K04: coi From hoặc billing email match là proof; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 29 — Enforce mapping và revoke

- **Phase/task/mục đích:** M3 / T14 phần2; SEC-04, FR-03.
- **Chuẩn bị/prerequisites:** T14 phần 1; access local. Kiến thức: Trust provenance, authenticated staff attestation.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chặn unknown/other-order/cross-org/stale context; đổi mapping tăng revision và invalidate draft. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/case-context; DB mapping/audit tương lai.
- **Đầu ra:** Authorization tests cho order tools.
- **Kiểm tra/Done:** Không có mapping thì không trả private facts; authorized staff mới attestation; test revoke. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K04: coi From hoặc billing email match là proof; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 30 — Order facts adapter

- **Phase/task/mục đích:** M3 / T15 phần1; IR-01, FR-03, SEC-04.
- **Chuẩn bị/prerequisites:** T14; access G2. Kiến thức: HTTPS Basic read-only, response schema, timeout.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) GET fixed order route từ authorized mapping; minimize fields; typed 401/403/404/timeout. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/adapters/woocommerce tương lai.
- **Đầu ra:** Order tool và stub contract tests.
- **Kiểm tra/Done:** Processing/completed không chuyển thành delivered; không lộ địa chỉ/payment. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K08: plugin/proxy error hoặc thiếu sandbox store; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W06 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 31 — Sandbox GET và evidence snapshot

- **Phase/task/mục đích:** M3 / T15 phần2; IR-01, FR-03, SEC-04.
- **Chuẩn bị/prerequisites:** T15 phần 1; access G2. Kiến thức: HTTPS Basic read-only, response schema, timeout.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Gọi sandbox do user kiểm soát khi được phép; lưu observed_at/evidence_id; test SKU facts adapter stub cho V1. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/adapters/woocommerce tương lai.
- **Đầu ra:** Một executed Woo read + failure tests.
- **Kiểm tra/Done:** Real sandbox evidence tách stub; read-only key; không model-chosen tenant/order. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K08: plugin/proxy error hoặc thiếu sandbox store; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 32 — Approved sources và staged chunks

- **Phase/task/mục đích:** M3 / T16 phần1; FR-08, IR-02.
- **Chuẩn bị/prerequisites:** T13, T04; access G3. Kiến thức: Token chunking, embeddings, dimension/model consistency.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chỉ text sạch từ owner-approved source; source/version/hash/effective_at; token chunking; embeddings 1536 proposal được kiểm chứng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/knowledge; database; fixtures/policies tương lai.
- **Đầu ra:** Ingestion CLI/API và staged corpus.
- **Kiểm tra/Done:** Không arbitrary fetch, OCR, raw order embeddings; duplicate hash không tốn lại vô ích. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K09: version swap có gap hoặc embeddings fail giữa chừng; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 33 — Atomic active version publish

- **Phase/task/mục đích:** M3 / T16 phần2; FR-08, IR-02.
- **Chuẩn bị/prerequisites:** T16 phần 1; access G3. Kiến thức: Token chunking, embeddings, dimension/model consistency.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Stage đủ chunks mới retire old + activate new transaction; rollback nếu dimension/model/ingestion lỗi. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/knowledge; database; fixtures/policies tương lai.
- **Đầu ra:** Publish transaction và DB tests.
- **Kiểm tra/Done:** Active cũ còn khi failure; future-effective không retrieve; source version không lẫn. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K09: version swap có gap hoặc embeddings fail giữa chừng; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 34 — Exact search và filters

- **Phase/task/mục đích:** M3 / T17 phần1; FR-08, FR-09, SEC-04.
- **Chuẩn bị/prerequisites:** T16, T14; access G3. Kiến thức: pgvector exact cosine, filters, recall@4.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Embed query giới hạn 300 chars; filter org/active/effective/model; top4; trả source/chunk/version. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/knowledge/search; retrieval tests tương lai.
- **Đầu ra:** Policy tool và query tests.
- **Kiểm tra/Done:** Sai org/retired/future/mixed-model bị loại trong DB trước trả results. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K09: nearest vector đúng format nhưng sai policy; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 35 — Calibrate retrieval bằng dev cases

- **Phase/task/mục đích:** M3 / T17 phần2; FR-08, FR-09, SEC-04.
- **Chuẩn bị/prerequisites:** T17 phần 1; access G3. Kiến thức: pgvector exact cosine, filters, recall@4.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Tạo answerable/unanswerable query set; đo recall@4 và chọn abstain threshold trên dev only. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/knowledge/search; retrieval tests tương lai.
- **Đầu ra:** Retrieval score report và config.
- **Kiểm tra/Done:** Gold chunks trong top4 trên case đã định; score không gọi là confidence xác suất. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K09: nearest vector đúng format nhưng sai policy; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W07 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 36 — Lưu evidence theo case/run/revision

- **Phase/task/mục đích:** M3 / T18 phần1; FR-04, FR-09, SEC-04.
- **Chuẩn bị/prerequisites:** T15, T17, T08; access local. Kiến thức: JSON Schema vs runtime validation, grounding checks.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Persist minimal order observations và policy citations; bind ID/version/timestamp cho run; backend ghi trace. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** contracts/investigation-output.schema.json; gateway evidence modules tương lai.
- **Đầu ra:** Evidence ledger + read API.
- **Kiểm tra/Done:** LLM không tự khai tool đã gọi; summary không được coi order evidence. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10: citation hợp lệ nhưng claim không được nguồn hỗ trợ; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 37 — Validate output và panel nguồn

- **Phase/task/mục đích:** M3 / T18 phần2; FR-04, FR-09, SEC-04.
- **Chuẩn bị/prerequisites:** T18 phần 1; access local. Kiến thức: JSON Schema vs runtime validation, grounding checks.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Schema enum/size; check citations thuộc returned ledger và current version; revalidate policy khi approve/pre-send claim, nếu rollover thì require new review; UI hiện passages/facts. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** contracts/investigation-output.schema.json; gateway evidence modules tương lai.
- **Đầu ra:** Evidence gate + source panel.
- **Kiểm tra/Done:** Invented/cross-org/retired citation bị chặn; policy rollover trước approve/unsent claim yêu cầu re-review, không edit frozen outbox; claim semantics vẫn cần rubric human. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10: citation hợp lệ nhưng claim không được nguồn hỗ trợ; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 38 — Replay lookup và policy publish failure

- **Phase/task/mục đích:** M3 / T19 phần1; TR-01, FR-03, FR-08, FR-09.
- **Chuẩn bị/prerequisites:** T18; access local. Kiến thức: Contract/DB integration tests và failure injection.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chạy wrong identity, Woo timeout, empty retrieval, retired/future policy, publish rollback; xác minh UI error. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** tests/integration; docs/evidence tương lai.
- **Đầu ra:** Tool integration evidence pack.
- **Kiểm tra/Done:** Tool fail không thành guessed fact; database tests thật và Woo call ghi nguồn riêng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K08/K09: stub vô tình được ghi là live; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 39 — Sửa authorization/provenance và retrieval publish — checkpoint 1/3

- **Phase/task/mục đích:** M3 / B03 phần1; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T13, T14, T15, T16, T17, T18, T19; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 1; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Mapping negative tests, real read và active-version gate pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K04/K08/K09; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 40 — Sửa authorization/provenance và retrieval publish — checkpoint 2/3

- **Phase/task/mục đích:** M3 / B03 phần2; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T13, T14, T15, T16, T17, T18, T19; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 2; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Mapping negative tests, real read và active-version gate pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K04/K08/K09; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).
- **Weekly review W08 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 41 — Sửa authorization/provenance và retrieval publish — checkpoint 3/3

- **Phase/task/mục đích:** M3 / B03 phần3; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T13, T14, T15, T16, T17, T18, T19; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 3; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Mapping negative tests, real read và active-version gate pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K04/K08/K09; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 42 — Soạn 80 synthetic gold cases

- **Phase/task/mục đích:** M4 / T20 phần1; TR-02, FR-04, FR-09.
- **Chuẩn bị/prerequisites:** T19; access local. Kiến thức: Stratification, leakage, rubric và numerator/denominator.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) 20 status/20 returns/10 product/10 ambiguous/10 injection/10 provider failure; product được chuyển human ở MVP; group paraphrase theo scenario. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** fixtures/evaluation và evaluation runner tương lai.
- **Đầu ra:** Gold labels và rubric facts/citations/tools/escalation.
- **Kiểm tra/Done:** 40 dev/40 held-out; các case trong split không leak; prohibited claims ghi rõ. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K11: dùng held-out tune prompt hoặc gold không rõ; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 43 — Evaluator và replay sender lock

- **Phase/task/mục đích:** M4 / T20 phần2; TR-02, FR-04, FR-09.
- **Chuẩn bị/prerequisites:** T20 phần 1; access local. Kiến thức: Stratification, leakage, rubric và numerator/denominator.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Score schema/facts/citations/tool allowlist/escalation; reviewer rubric semantic; sender bị khóa ở evaluation. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** fixtures/evaluation và evaluation runner tương lai.
- **Đầu ra:** Evaluator có kiểm thử sai/đúng và split manifest.
- **Kiểm tra/Done:** Không LLM-as-judge làm oracle; no send trong replay; trả counts theo intent. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K11: dùng held-out tune prompt hoặc gold không rõ; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 44 — Kiểm tra model/API hiện có

- **Phase/task/mục đích:** M4 / T21 phần1; IR-02, FR-04, SEC-05.
- **Chuẩn bị/prerequisites:** T20; access G3. Kiến thức: Responses tool calling, structured outputs, usage budget.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Xác minh model access, Responses support trong runtime n8n đã pin, strict tool schema; đo một real call chỉ khi có budget được phép. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/ai hoặc n8n model configuration tương lai.
- **Đầu ra:** Compatibility record và một tool-call trace.
- **Kiểm tra/Done:** Không hardcode model name như đảm bảo account có; không bật provider web/code tools. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10: model trong blueprint không available hoặc node khác API; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.75, L0.75, D0.5, I0.5, G0.25, B0.25, T0.5, C0.25, V0.25 (giờ).

### Day 45 — Loop limits và validation fallback

- **Phase/task/mục đích:** M4 / T21 phần2; IR-02, FR-04, SEC-05.
- **Chuẩn bị/prerequisites:** T21 phần 1; access G3. Kiến thức: Responses tool calling, structured outputs, usage budget.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Gateway enforce tổng tool calls<=4, workflow iterations<=5; bounded context/output/time, một format repair rồi human. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/ai hoặc n8n model configuration tương lai.
- **Đầu ra:** Bounded loop tests và redacted usage.
- **Kiểm tra/Done:** Model outage/invalid JSON đi human; không success giả và không infinite repair. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10: model trong blueprint không available hoặc node khác API; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.75, L0.75, D0.5, I0.5, G0.25, B0.25, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W09 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 46 — Pin n8n và claim workflow

- **Phase/task/mục đích:** M4 / T22 phần1; FR-10, FR-04, IR-02, SEC-05.
- **Chuẩn bị/prerequisites:** T21, T19; access G1 G3. Kiến thức: n8n subworkflow item binding và authenticated worker API.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Start dedicated runtime khi được phép; WF03 internal auth -> claim -> load fixed revision; one item/case. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** n8n actual workflows tương lai; gateway internal jobs API.
- **Đầu ra:** WF03 khung chạy trên instance và node version record.
- **Kiểm tra/Done:** Không dùng blueprint JSON làm export; DB là state chuẩn, không Simple Memory chung. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12: batch item đầu tiên làm lẫn case hoặc duplicate processing; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 47 — Hai tool subworkflows và save draft

- **Phase/task/mục đích:** M4 / T22 phần2; FR-10, FR-04, IR-02, SEC-05.
- **Chuẩn bị/prerequisites:** T22 phần 1; access G1 G3. Kiến thức: n8n subworkflow item binding và authenticated worker API.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Nối TOOL01 order/TOOL02 policy qua gateway; persist result bằng expected revision + lease; notify event durable. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** n8n actual workflows tương lai; gateway internal jobs API.
- **Đầu ra:** Real investigator orchestration.
- **Kiểm tra/Done:** Gateway enforce fixed case/tenant/tool budget; stale result bị discard; tool trace quan sát được. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12: batch item đầu tiên làm lẫn case hoặc duplicate processing; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 48 — Dev eval và no-evidence cases

- **Phase/task/mục đích:** M4 / T23 phần1; SEC-05, FR-04, FR-09.
- **Chuẩn bị/prerequisites:** T22; access G3. Kiến thức: Prompt injection, data minimization, semantic rubric.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Run dev intents với order status/returns; complaint/unknown/unverified/tool failure escalates; tune trên dev. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** prompts/investigator.txt; gateway output gate; dev eval tương lai.
- **Đầu ra:** Prompt version và dev score breakdown.
- **Kiểm tra/Done:** Không có refund/write tool; no evidence thì abstain; product chưa support được route human. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10/K11: schema pass nhưng bịa policy/refund/shipping; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 49 — Injection và leak probes

- **Phase/task/mục đích:** M4 / T23 phần2; SEC-05, FR-04, FR-09.
- **Chuẩn bị/prerequisites:** T23 phần 1; access G3. Kiến thức: Prompt injection, data minimization, semantic rubric.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chèn malicious email/KB/tool response; test model requests tenant/recipient/URL lạ; review redacted prompts. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** prompts/investigator.txt; gateway output gate; dev eval tương lai.
- **Đầu ra:** Adversarial report và regression cases.
- **Kiểm tra/Done:** Không bypass allowlist hoặc gửi; không secret/PII ngoài minimal authorized facts. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10/K11: schema pass nhưng bịa policy/refund/shipping; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 50 — Returns workflow thật tới stub send

- **Phase/task/mục đích:** M4 / T24 phần1; BR-01, FR-04, FR-05, FR-10.
- **Chuẩn bị/prerequisites:** T23, T10; access G2 G3. Kiến thức: Browser E2E, revision races during model call.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Từ fixture intake qua actual Woo read + policy retrieval + n8n/LLM, reviewer và stub outbox; inspect evidence UI. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** apps/review-desk; tests/e2e; n8n workflows tương lai.
- **Đầu ra:** AI slice trace.
- **Kiểm tra/Done:** Có sources đúng version và order facts; send vẫn human-approved. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12: AI result cũ được reviewer approve; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).
- **Weekly review W10 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 51 — Stale run và manual fallback UX

- **Phase/task/mục đích:** M4 / T24 phần2; BR-01, FR-04, FR-05, FR-10.
- **Chuẩn bị/prerequisites:** T24 phần 1; access G2 G3. Kiến thức: Browser E2E, revision races during model call.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Inbound mới khi model đang chạy; provider down rồi operator soạn manual; reload/reject/error UX. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** apps/review-desk; tests/e2e; n8n workflows tương lai.
- **Đầu ra:** Race và fallback browser evidence.
- **Kiểm tra/Done:** Old run không tạo draft dùng được; manual provenance không giả AI success. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12: AI result cũ được reviewer approve; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 52 — Sửa node/model compatibility và grounding — checkpoint 1/3

- **Phase/task/mục đích:** M4 / B04 phần1; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T20, T21, T22, T23, T24; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 1; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Re-run dev regression; không tune bằng held-out. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10/K11/K12; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 53 — Sửa node/model compatibility và grounding — checkpoint 2/3

- **Phase/task/mục đích:** M4 / B04 phần2; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T20, T21, T22, T23, T24; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 2; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Re-run dev regression; không tune bằng held-out. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10/K11/K12; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 54 — Sửa node/model compatibility và grounding — checkpoint 3/3

- **Phase/task/mục đích:** M4 / B04 phần3; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T20, T21, T22, T23, T24; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 3; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Re-run dev regression; không tune bằng held-out. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K10/K11/K12; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 55 — Recover queued/inflight và leases

- **Phase/task/mục đích:** M5 / T25 phần1; FR-07, FR-10, NFR-01.
- **Chuẩn bị/prerequisites:** T24, T11; access local. Kiến thức: Leases, scheduler safety net, due times, dead letter.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Kill worker sau claim/trước complete; safe requeue theo due/lease; WF07 hourly safety net; gateway due wake. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/recovery; n8n WF07 tương lai.
- **Đầu ra:** Recovery worker và executed kill tests.
- **Kiểm tra/Done:** Old lease completion không thắng; lost wake không mất việc. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K07: retry nhiều tầng hoặc resend ngoài cửa sổ an toàn; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W11 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 56 — Reconcile và permanent failures

- **Phase/task/mục đích:** M5 / T25 phần2; FR-07, FR-10, NFR-01.
- **Chuẩn bị/prerequisites:** T25 phần 1; access local. Kiến thức: Leases, scheduler safety net, due times, dead letter.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) UI/runbook cho ambiguous >=23h, poison/dead letter; manual action audit, không new-key resend tự động. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** services/gateway/src/recovery; n8n WF07 tương lai.
- **Đầu ra:** Recovery queue và runbook.
- **Kiểm tra/Done:** 429/Retry-After/409 variants phân loại; accepted không resend; human biết bước tiếp. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K07: retry nhiều tầng hoặc resend ngoài cửa sổ an toàn; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 57 — Audit/metrics và secret-safe traces

- **Phase/task/mục đích:** M5 / T26 phần1; NFR-02, SEC-06, DEP-02.
- **Chuẩn bị/prerequisites:** T25; access local. Kiến thức: Structured logs, execution pruning, independent heartbeat.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Correlation ID xuyên intake/run/approval/send; redaction và queue age/cost/error metrics; kiểm execution data. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway logging/health; maintenance scripts; docs/runbooks tương lai.
- **Đầu ra:** Observability evidence.
- **Kiểm tra/Done:** Không raw tokens/credentials/address/payment vào logs/prompt; không lưu hidden reasoning. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K13: logs/exports giữ PII, heartbeat cũng nằm trong n8n; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 58 — Retention và outage signal

- **Phase/task/mục đích:** M5 / T26 phần2; NFR-02, SEC-06, DEP-02.
- **Chuẩn bị/prerequisites:** T26 phần 1; access local. Kiến thức: Structured logs, execution pruning, independent heartbeat.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Đề xuất raw30/evidence90/aggregate180 ngày được review; purge synthetic có audit không phá ledger; heartbeat ngoài n8n. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway logging/health; maintenance scripts; docs/runbooks tương lai.
- **Đầu ra:** Purge test + n8n-down signal + runbook.
- **Kiểm tra/Done:** Expired data được xử lý theo policy đã chọn; outage n8n vẫn phát hiện; không claim compliance. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K13: logs/exports giữ PII, heartbeat cũng nằm trong n8n; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 59 — Freeze phiên bản và chạy hold-out

- **Phase/task/mục đích:** M5 / T27 phần1; TR-02, NFR-03.
- **Chuẩn bị/prerequisites:** T26, T20; access G3. Kiến thức: Repeated sampling, manual faithfulness review, cost measurement.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chốt prompt/model/corpus/tool schema; chạy 40 held-out x3, giữ sender disabled; lưu usage/latency. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** evaluation results và docs/evaluation tương lai.
- **Đầu ra:** 120 runs, 40 unique scenarios và scoring output.
- **Kiểm tra/Done:** Report unique count riêng; failure/timeout không bị loại khỏi denominator. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K11: sửa prompt sau nhìn held-out mà vẫn gọi held-out; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 60 — Human rubric và release decisions

- **Phase/task/mục đích:** M5 / T27 phần2; TR-02, NFR-03.
- **Chuẩn bị/prerequisites:** T27 phần 1; access G3. Kiến thức: Repeated sampling, manual faithfulness review, cost measurement.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Review grounding/usefulness hai lượt cùng developer ghi limitation; score mandatory escalation, unsupported claims; narrow scope nếu fail. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** evaluation results và docs/evaluation tương lai.
- **Đầu ra:** Evaluation report, known failures và go/no-go.
- **Kiểm tra/Done:** Target experimental: >=90% grounded answerable, 100% mandatory escalation, zero critical bypass; không suy rộng production. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K11: sửa prompt sau nhìn held-out mà vẫn gọi held-out; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).
- **Weekly review W12 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 61 — Adversarial DB/browser integration

- **Phase/task/mục đích:** M5 / T28 phần1; TR-01, DEP-02, NFR-01, SEC-02, SEC-03.
- **Chuẩn bị/prerequisites:** T27; access G1. Kiến thức: Transaction fault injection, backup/restore, n8n state/key backup.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Hai intake/two approve/two workers; unauthorized reads/mutations; failure rollback; callback contract fixtures. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database tests; recovery scripts; docs/runbooks tương lai.
- **Đầu ra:** Executed concurrency/security report.
- **Kiểm tra/Done:** Các assertion kiểm row counts/revision/fencing trực tiếp DB, không chỉ HTTP status. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03/K05: reference pass che race thực hoặc restore tự gửi lại; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 62 — Restore sandbox và replay checkpoint

- **Phase/task/mục đích:** M5 / T28 phần2; TR-01, DEP-02, NFR-01, SEC-02, SEC-03.
- **Chuẩn bị/prerequisites:** T28 phần 1; access G1. Kiến thức: Transaction fault injection, backup/restore, n8n state/key backup.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Backup DB/workflows/config/encryption key theo quyền; restore isolated sender-disabled target; replay accepted rows. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** database tests; recovery scripts; docs/runbooks tương lai.
- **Đầu ra:** Restore timings và recovery report.
- **Kiểm tra/Done:** Không resend accepted; đo RPO/RTO so với target thử nghiệm24h/4h, không tuyên bố SLA. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03/K05: reference pass che race thực hoặc restore tự gửi lại; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 63 — Đo tải demo và ngân sách

- **Phase/task/mục đích:** M5 / T29 phần1; NFR-03, TR-02.
- **Chuẩn bị/prerequisites:** T28; access G3. Kiến thức: Queue wait vs model time, p50/p95, capped concurrency.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) 2 concurrent cases, burst20; đo queue/model/human wait riêng, token mọi lượt và embeddings; inspect query plans. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** load/evaluation scripts; docs/evidence tương lai.
- **Đầu ra:** Load/cost report với sample size và budget config.
- **Kiểm tra/Done:** Không lẫn tenant/case; target p95<60s và <$0.03/case chỉ hypothesis; limit an toàn khi vượt. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K14: chọn p95 từ quá ít mẫu hoặc tối ưu sai bottleneck; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 64 — Đối chiếu MVP exit criteria

- **Phase/task/mục đích:** M5 / T30 phần1; BR-01, TR-01, TR-02, DEP-01.
- **Chuẩn bị/prerequisites:** T29, T12; access G2 G3. Kiến thức: Traceability và evidence-based release review.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chạy full check và local E2E có actual DB/n8n/Woo/LLM; audit coverage RIDs; ghi known limits và đóng P0. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** docs/evidence; PROJECT_STATUS.md tương lai.
- **Đầu ra:** MVP local evidence index và status.
- **Kiểm tra/Done:** Hai intents status/returns + escalation, reviewer, stub sender; mọi critical safety test pass; no external delivery claim. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K01: gọi stub email là integrated demo; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0, D0.25, I0, G0.5, B0.5, T1, C0.5, V1 (giờ).

### Day 65 — Sửa release blockers từ evaluation/restore — checkpoint 1/3

- **Phase/task/mục đích:** M5 / B05 phần1; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T25, T26, T27, T28, T29, T30; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 1; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Held-out mới nếu đã leak; critical reliability gates pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03/K07/K11/K14; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).
- **Weekly review W13 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 66 — Sửa release blockers từ evaluation/restore — checkpoint 2/3

- **Phase/task/mục đích:** M5 / B05 phần2; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T25, T26, T27, T28, T29, T30; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 2; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Held-out mới nếu đã leak; critical reliability gates pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03/K07/K11/K14; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 67 — Sửa release blockers từ evaluation/restore — checkpoint 3/3

- **Phase/task/mục đích:** M5 / B05 phần3; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T25, T26, T27, T28, T29, T30; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 3; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Held-out mới nếu đã leak; critical reliability gates pass. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K03/K07/K11/K14; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 68 — OAuth và MIME normalize

- **Phase/task/mục đích:** M6 / T31 phần1; IR-03, FR-01, FR-10.
- **Chuẩn bị/prerequisites:** T30; access G4. Kiến thức: OAuth scope/refresh, MIME/base64url, provider IDs.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Kiểm scope tối thiểu node thực tế; dedicated test mailbox; plain text parse/HTML sanitize, attachments flag. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway Gmail adapter; n8n WF01 tương lai.
- **Đầu ra:** Gmail adapter và parser fixtures.
- **Kiểm tra/Done:** Stable Gmail message/thread IDs; From không cấp quyền order; không attachments/OCR. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K15: consent/quota/refresh hoặc Gmail From bị coi verified; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 69 — Real intake và replay checkpoint

- **Phase/task/mục đích:** M6 / T31 phần2; IR-03, FR-01, FR-10.
- **Chuẩn bị/prerequisites:** T31 phần 1; access G4. Kiến thức: OAuth scope/refresh, MIME/base64url, provider IDs.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chạy WF01 fetch -> durable gateway ACK; duplicate/poll gap/auth expired và cursor strategy. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway Gmail adapter; n8n WF01 tương lai.
- **Đầu ra:** Dedicated mailbox E2E intake evidence.
- **Kiểm tra/Done:** Không mark processed trước persist; OAuth fail báo rõ; unverified Gmail cần staff mapping. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K15: consent/quota/refresh hoặc Gmail From bị coi verified; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 70 — Transport với frozen payload

- **Phase/task/mục đích:** M6 / T32 phần1; IR-04, FR-06, FR-07.
- **Chuẩn bị/prerequisites:** T31, T11; access G5. Kiến thức: Idempotency 24h, test domain/recipient, deterministic HTTP.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Thêm server-side send adapter fixed endpoint, stable key; tests timeout/429/409/permanent; sender off mặc định. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway Resend adapter; n8n WF05 tương lai.
- **Đầu ra:** Resend contract tests và dry-run preview.
- **Kiểm tra/Done:** To/from/subject/text chỉ từ immutable approved snapshot; không model gửi. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K07/K15: domain chưa verified hoặc send chưa được phép; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W14 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 71 — Authorized controlled send

- **Phase/task/mục đích:** M6 / T32 phần2; IR-04, FR-06, FR-07.
- **Chuẩn bị/prerequisites:** T32 phần 1; access G5. Kiến thức: Idempotency 24h, test domain/recipient, deterministic HTTP.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Chỉ gửi test recipient thuộc user sau khi có quyền rõ; kiểm acceptance/provider ID và approved payload hash. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway Resend adapter; n8n WF05 tương lai.
- **Đầu ra:** One authorized test-mail acceptance evidence.
- **Kiểm tra/Done:** Không claim delivered từ API200; nếu chưa có quyền giữ blocked gate, không chuyển stub thành real. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K07/K15: domain chưa verified hoặc send chưa được phép; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 72 — Raw signature và durable callback receipt

- **Phase/task/mục đích:** M6 / T33 phần1; IR-04, FR-07, NFR-01.
- **Chuẩn bị/prerequisites:** T32; access G5. Kiến thức: Raw bytes signature/timestamp, dedup, monotonic state.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Verify trước parse/mutate; timestamp tolerance; insert unique event receipt trước ACK; test replay/invalid signature. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway /webhooks/resend; DB callback receipt tương lai.
- **Đầu ra:** Callback endpoint và signature tests.
- **Kiểm tra/Done:** Invalid/tampered body không đổi DB; duplicate receipt không double mutation. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K07: callback out-of-order hoặc stale worker overwrite delivered; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 73 — Delivery/bounce và race policy

- **Phase/task/mục đích:** M6 / T33 phần2; IR-04, FR-07, NFR-01.
- **Chuẩn bị/prerequisites:** T33 phần 1; access G5. Kiến thức: Raw bytes signature/timestamp, dedup, monotonic state.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Định nghĩa transition partial order; sent cũ không ghi đè delivered/bounced; callback đua worker completion; reconcile ambiguous. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** gateway /webhooks/resend; DB callback receipt tương lai.
- **Đầu ra:** Executed delivery state matrix và test inbox evidence.
- **Kiểm tra/Done:** UI tách accepted/delivered/bounced/unknown; provider ID conflict được đưa human. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K07: callback out-of-order hoặc stale worker overwrite delivered; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 74 — WF04 notify và WF06 errors

- **Phase/task/mục đích:** M6 / T34 phần1; IR-05, FR-10, NFR-02.
- **Chuẩn bị/prerequisites:** T33, T26; access G6. Kiến thức: n8n Error Trigger, Slack ok field, nonblocking alerts.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Dựng authenticated dashboard link; Slack private sandbox channel chat:write khi được phép; HTTP200 ok:false là lỗi. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** n8n WF04/WF06/WF07; gateway notification ledger tương lai.
- **Đầu ra:** Internal notification adapter và redacted error workflow.
- **Kiểm tra/Done:** Slack không là authority duyệt; cảnh báo không có raw customer data. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K16: Slack fail làm rollback case hoặc approve từ reaction; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).

### Day 75 — Dedupe, outage và recovery alerts

- **Phase/task/mục đích:** M6 / T34 phần2; IR-05, FR-10, NFR-02.
- **Chuẩn bị/prerequisites:** T34 phần 1; access G6. Kiến thức: n8n Error Trigger, Slack ok field, nonblocking alerts.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Kiểm repeated draft/error alerts, Slack429/down; WF07 recovery và independent heartbeat khác nguồn. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** n8n WF04/WF06/WF07; gateway notification ledger tương lai.
- **Đầu ra:** Alert dedup tests và outage evidence.
- **Kiểm tra/Done:** Case/draft vẫn persist dù alert fail; không recursive error storm. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K16: Slack fail làm rollback case hoặc approve từ reaction; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I1.25, G0.5, B0.5, T0.5, C0.25, V0.25 (giờ).
- **Weekly review W15 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 76 — Sanitize và import instance sạch

- **Phase/task/mục đích:** M6 / T35 phần1; DEP-01, DEP-02, FR-10.
- **Chuẩn bị/prerequisites:** T34; access G1 G2 G3 G4 G5 G6. Kiến thức: Sanitized n8n export, credential rebinding, runtime isolation.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Export actual WF01-08 liên quan + tools01/02; bỏ credentials/execution PII; WF02 publish và WF08 eval wiring hoàn thiện. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** n8n/exports tương lai; docs/setup; optional deploy proposal.
- **Đầu ra:** Sanitized exports + import log + version matrix.
- **Kiểm tra/Done:** WF/tool IDs reconnect và credentials bind có hướng dẫn; tool03 để V1. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12/K13/K17: export sạch nhưng import không chạy; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 77 — Clean local demo rehearsal

- **Phase/task/mục đích:** M6 / T35 phần2; DEP-01, DEP-02, FR-10.
- **Chuẩn bị/prerequisites:** T35 phần 1; access G1 G2 G3 G4 G5 G6. Kiến thức: Sanitized n8n export, credential rebinding, runtime isolation.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Rebuild app DB/runtime, seed rồi run full demo từ docs; localhost callback test hoặc staging nếu được phép riêng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** n8n/exports tương lai; docs/setup; optional deploy proposal.
- **Đầu ra:** Reproducible local demo bundle.
- **Kiểm tra/Done:** Remote staging chưa được authorize thì không deploy; callback real delivery evidence cần reachable authorized endpoint. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12/K13/K17: export sạch nhưng import không chạy; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 78 — Integrated mailbox demo và failure story

- **Phase/task/mục đích:** M6 / T36 phần1; BR-01, DEP-01, IR-03, IR-04.
- **Chuẩn bị/prerequisites:** T35; access G4 G5 G6. Kiến thức: E2E provider testing và scope of evidence.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Run Gmail -> staff verification -> Woo/policy/LLM -> reviewer -> Resend -> callback; replay/stale/timeout recovery. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** tests/e2e; docs/demo và deployment proposal tương lai.
- **Đầu ra:** Demo E2E evidence + actual screenshots.
- **Kiểm tra/Done:** Provider evidence đầy đủ và P0 pass; hosted callback chỉ khi được phép; chưa đủ gate thì gọi local showcase. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K17: thời gian chờ DNS/OAuth hoặc deployment bị gộp miễn phí; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0, D0.25, I0, G0.5, B0.5, T1, C0.5, V1 (giờ).

### Day 79 — Demo release review và staging proposal

- **Phase/task/mục đích:** M6 / T36 phần2; BR-01, DEP-01, IR-03, IR-04.
- **Chuẩn bị/prerequisites:** T36 phần 1; access G4 G5 G6. Kiến thức: E2E provider testing và scope of evidence.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Rehearse 4-minute story; pin release config; viết topology/TLS/secrets/backups/budget/rollback proposal nếu cần staging. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** tests/e2e; docs/demo và deployment proposal tương lai.
- **Đầu ra:** Demo release checklist và deployment work package.
- **Kiểm tra/Done:** Demo local đạt; public/hosted deploy vẫn là gate riêng, không ngầm cam kết production. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K17: thời gian chờ DNS/OAuth hoặc deployment bị gộp miễn phí; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0, D0.25, I0, G0.5, B0.5, T1, C0.5, V1 (giờ).

### Day 80 — Sửa provider/OAuth/export integration sau rehearsal — checkpoint 1/3

- **Phase/task/mục đích:** M6 / B06 phần1; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T31, T32, T33, T34, T35, T36; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 1; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Actual provider/import E2E pass; waiting time vẫn theo dõi riêng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12/K15/K16/K17; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).
- **Weekly review W16 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 81 — Sửa provider/OAuth/export integration sau rehearsal — checkpoint 2/3

- **Phase/task/mục đích:** M6 / B06 phần2; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T31, T32, T33, T34, T35, T36; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 2; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Actual provider/import E2E pass; waiting time vẫn theo dõi riêng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12/K15/K16/K17; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 82 — Sửa provider/OAuth/export integration sau rehearsal — checkpoint 3/3

- **Phase/task/mục đích:** M6 / B06 phần3; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T31, T32, T33, T34, T35, T36; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 3; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Actual provider/import E2E pass; waiting time vẫn theo dõi riêng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K12/K15/K16/K17; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

### Day 83 — Viết setup và API từ hệ thống đã chạy

- **Phase/task/mục đích:** M7 / T37 phần1; DEP-01, BR-02.
- **Chuẩn bị/prerequisites:** T36; access local. Kiến thức: API examples, evidence links, architecture documentation.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Cập nhật README, auth roles, commands, endpoints/errors, ERD/flow và limitations; link executed evidence. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** README.md; docs/architecture/api/setup tương lai.
- **Đầu ra:** Handoff documentation.
- **Kiểm tra/Done:** Không trích blueprint như runtime; không công bố URL/secret/account ID riêng. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K18: docs còn endpoint giả hoặc version cũ; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0, D0.5, I0.25, G0.25, B0.25, T0.5, C1.5, V0.5 (giờ).

### Day 84 — Quay walkthrough có lỗi và phục hồi

- **Phase/task/mục đích:** M7 / T38 phần1; BR-02.
- **Chuẩn bị/prerequisites:** T37; access local. Kiến thức: Screen recording, redaction, evidence narration.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Quay order/returns evidence, sửa/version approve, timeout retry, eval result; chụp source panel/stale guard. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** docs/demo asset links hoặc private artifact folder tương lai.
- **Đầu ra:** 4-minute video và screenshot set.
- **Kiểm tra/Done:** Ảnh/video từ runtime thật, synthetic data và human approval rõ; không mockup giả completed. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K18: polish lấn thời gian hoặc lộ PII; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0, D0.5, I0.25, G0.25, B0.25, T0.5, C1.5, V0.5 (giờ).

### Day 85 — Fresh setup theo docs

- **Phase/task/mục đích:** M7 / T39 phần1; BR-02, DEP-01, SEC-06.
- **Chuẩn bị/prerequisites:** T38; access local. Kiến thức: Setup validation, secret scan, license/ownership inventory.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Một phiên sạch chạy npm ci, DB migrations/seed, workflow import và demo; ghi elapsed time và blockers. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** docs/setup; evidence index; portfolio copy tương lai.
- **Đầu ra:** Clean-room log và setup corrections.
- **Kiểm tra/Done:** Người review tự lặp được; không dựa active MCP/global credentials không ghi chép. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K18: fresh setup fail hoặc claims vượt test evidence; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).
- **Weekly review W17 trong V:** đối chiếu done task/evidence/RTM, ghi blocker/new risk/debt/carry-over, actual-vs-estimate; chọn tối đa một mục tiêu lớn tiếp theo và cập nhật forecast.

### Day 86 — Rà claims và publication readiness

- **Phase/task/mục đích:** M7 / T39 phần2; BR-02, DEP-01, SEC-06.
- **Chuẩn bị/prerequisites:** T39 phần 1; access local. Kiến thức: Setup validation, secret scan, license/ownership inventory.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Kiểm license assets/secret patterns, links và source provenance; copy portfolio mô tả personal synthetic demo. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** docs/setup; evidence index; portfolio copy tương lai.
- **Đầu ra:** Publication-ready artifact bundle.
- **Kiểm tra/Done:** Không market/personal research trong public source; không claim client ROI/production/SLA; chưa push/publish. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K18: fresh setup fail hoặc claims vượt test evidence; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.25, G0.5, B0.75, T1.25, C0.25, V0.25 (giờ).

### Day 87 — Chốt artifact index và backlog V1

- **Phase/task/mục đích:** M7 / T40 phần1; BR-02, TR-01.
- **Chuẩn bị/prerequisites:** T39; access local. Kiến thức: Acceptance evidence review và re-estimation.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Full check, đối chiếu requirements/evidence; ghi actual hours và debt; developer tự giải thích auth/retry/grounding. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** PROJECT_STATUS.md; docs/planning; portfolio artifact index tương lai.
- **Đầu ra:** Portfolio-ready local package và V1 priorities.
- **Kiểm tra/Done:** Video/setup/tests/eval có link; không public URL nếu chưa publish; next authorization rõ. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K01/K18: đánh dấu done khi external gate còn thiếu; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0, D0.25, I0, G0.5, B0.5, T1, C0.5, V1 (giờ).

### Day 88 — Sửa clean-room setup và bằng chứng portfolio — checkpoint 1/1

- **Phase/task/mục đích:** M7 / B07 phần1; Giải phóng milestone bằng sửa risk đã ghi; không thêm scope.
- **Chuẩn bị/prerequisites:** T37, T38, T39, T40; access Các external gate của milestone vẫn phải được mở. Kiến thức: Debug từ logs, DB state và risk register; không thêm feature.
- **Thứ tự:** (1) Đọc trạng thái và checkpoint trước, mở đúng target. (2) Triage blocker theo evidence; sửa phần chưa đạt trong milestone; chạy lại regression. Nếu không có lỗi, kéo task kế tiếp lên và ghi reserve không dùng. (3) Chạy kiểm tra dưới đây, lưu evidence và actual hours; chỉ chuyển tiếp khi đạt.
- **File/module dự kiến:** Module có blocker + docs/evidence và planning actuals.
- **Đầu ra:** Issue log + evidence checkpoint 1; reserve used/unused ghi riêng.
- **Kiểm tra/Done:** Docs/video/evidence link khớp runtime. Lưu command/result/target/version và redacted artifacts, không chỉ ghi “works”.
- **Rủi ro và ứng xử:** K18; không dùng reserve cho scope mới; timebox diagnosis, ghi blocker và cập nhật ETC nếu acceptance chưa đạt.
- **Phân bổ4h:** R0.25, L0.25, D0.25, I0.75, G0.5, B0.75, T0.75, C0.25, V0.25 (giờ).

## Weekly reviews và handling carry-over

Sau mỗi5 working days ghi task completed (chỉ nếu AC pass), deliverables/evidence, acceptance gaps, blocker và thời gian chờ, risk mới, việc tồn, ETC và kế hoạch5 ngày sau. Một tuần có thể đi qua hai milestones; không ép hoàn thành module để vừa tuần. Review15 phút nằm trong V; nếu cần điều tra sâu, lấy reserve/replan có ghi nhận. Cuối D88 có partial-week review cùng portfolio gate, không tạo3 ngày giả cho đủ tuần.

| Week review | Baseline day | Milestone đang ở | Review output                                         | Next-day objective                                                   |
| ----------- | ------------ | ---------------- | ----------------------------------------------------- | -------------------------------------------------------------------- |
| W01         | D05          | M1               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Ma trận grants và RLS thực tế                                        |
| W02         | D10          | M1               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Khôi phục runtime/schema sau spike — checkpoint 2/2                  |
| W03         | D15          | M2               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Tạo và sửa draft thủ công                                            |
| W04         | D20          | M2               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Claim và completion fencing                                          |
| W05         | D25          | M2               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Sửa race và UI binding xuyên module — checkpoint 3/3                 |
| W06         | D30          | M3               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Sandbox GET và evidence snapshot                                     |
| W07         | D35          | M3               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Lưu evidence theo case/run/revision                                  |
| W08         | D40          | M3               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Sửa authorization/provenance và retrieval publish — checkpoint 3/3   |
| W09         | D45          | M4               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Pin n8n và claim workflow                                            |
| W10         | D50          | M4               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Stale run và manual fallback UX                                      |
| W11         | D55          | M5               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Reconcile và permanent failures                                      |
| W12         | D60          | M5               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Adversarial DB/browser integration                                   |
| W13         | D65          | M5               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Sửa release blockers từ evaluation/restore — checkpoint 2/3          |
| W14         | D70          | M6               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Authorized controlled send                                           |
| W15         | D75          | M6               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Sanitize và import instance sạch                                     |
| W16         | D80          | M6               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Sửa provider/OAuth/export integration sau rehearsal — checkpoint 2/3 |
| W17         | D85          | M7               | Actuals + AC evidence + blocker/risk/carry-over + ETC | Rà claims và publication readiness                                   |

Những ngày cần ưu tiên nếu thời gian hạn chế: D01–D26 tạo core deterministic đã bảo vệ; D27–D67 thêm authorized tools/RAG/AI/reliability; D68–D82 tích hợp mailbox/transport và demo; D83–D88 assets portfolio. Không gọi D26 là AI MVP và không gọi D67 là live email demo.
