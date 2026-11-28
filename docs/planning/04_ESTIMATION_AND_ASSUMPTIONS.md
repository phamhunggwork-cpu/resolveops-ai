# Estimation, Assumptions & Capacity Scenarios

Baseline 28/11/2026, một developer, 4h/ngày, 5 ngày/tuần. Các task chưa triển khai.

[Analysis](00_PROJECT_UNDERSTANDING.md) · [RTM](01_REQUIREMENTS_TRACEABILITY.md) · [Scope](02_MVP_SCOPE.md) · [WBS](03_WBS_AND_BACKLOG.md) · [Estimate](04_ESTIMATION_AND_ASSUMPTIONS.md) · [Daily](05_DAY_BY_DAY_ROADMAP.md) · [Milestones](06_MILESTONES_AND_DEPENDENCIES.md) · [Risks](07_RISK_REGISTER.md) · [Tests](08_TESTING_AND_ACCEPTANCE_PLAN.md) · [Actuals](09_PROJECT_STATUS.md)

## Phương pháp và giới hạn độ chính xác

Đây là bottom-up engineering estimate cho source baseline đã đọc, không “scientific proof” của thời gian hoàn thành. Chưa có velocity/actuals của developer với các provider nên confidence low-medium. Khoa học ở phương pháp có thể kiểm tra: assumptions được ghi, WBS trước lịch, three-point cho uncertainty, phân rã hoạt động, resource/dependency checks và hiệu chỉnh bằng actuals. Không có cơ sở để gắn P50/P90 hoặc xác suất deadline từ một bảng PERT chưa hiệu chuẩn.

40 work packages4–8h được đóng theo deliverable nhỏ, tổng280h base. Task8h có hai ngày đầu ra khác nhau. PERT task có rủi ro: O=4h, M=7h, P=16h, E=(4+4*7+16)/6=8h. Đây là phán đoán effort cho một bounded package, không so mọi package có complexity bằng nhau; nếu discovery vượt scope thì split/rebaseline thay vì giả vờ đúng8h. Các task4h là fixed timebox cho smoke/review/docs, O=M=P=4 để tránh áp PERT máy móc; Done vẫn dựa acceptance, không hết4h là Done. Budget làm tròn phiên4h để daily roadmap dùng được; có float trong actuals.

O: runtime/access sẵn, no cross-module bug, developer đọc/debug được code AI. M: cần1–2 vòng review/debug thông thường và targeted tests. P: thêm mapping/model/RLS/concurrency vấn đề trong cùng task, không external calendar wait. AI trợ giúp tạo patch/data/test nhưng developer đọc diff, tự giải thích, chạy test, review false positives; không assume nhân đôi/nhân ba throughput. Routine debugging/testing/review đã nằm trong280h. Risk reserve72h cho sự kiện rework xuyên module mới, ngoài normal task effort.

## Task-level three-point estimates

| Task | Task name                                       | O h | M h | P h | E h | Confidence / key assumptions                                                              |
| ---- | ----------------------------------------------- | --- | --- | --- | --- | ----------------------------------------------------------------------------------------- |
| T01  | Baseline, access spike và test harness          | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T02  | Disposable DB và runtime spike                  | 4.0 | 7.0 | 16  | 8   | Low-medium; K02: Docker engine/CLI không tương thích; access G1                           |
| T03  | Review schema rồi tạo migration kiểm chứng      | 4.0 | 7.0 | 16  | 8   | Low-medium; K03: proposal thiếu ràng buộc cho draft thủ công hoặc audit; access G1        |
| T04  | Grants/RLS và privileged query tests            | 4.0 | 7.0 | 16  | 8   | Low-medium; K03: RLS pass nhưng gateway bypass thiếu org predicate; access G1             |
| T05  | Staff auth và trust context                     | 4.0 | 7.0 | 16  | 8   | Low-medium; K04: tin claim user_metadata hoặc token hết hạn; access G1                    |
| T06  | Durable intake và replay hash                   | 4.0 | 7.0 | 16  | 8   | Low-medium; K05: ACK trước commit hoặc event hash không ổn định; access local             |
| T07  | Revision và hủy draft/outbox lỗi thời           | 4.0 | 7.0 | 16  | 8   | Low-medium; K05: inbound mới đua với approve/send; access local                           |
| T08  | Manual draft có version/hash                    | 2.0 | 3.5 | 8   | 4   | Low-medium; K03: hash chỉ body nhưng bỏ các field đã duyệt; access local                  |
| T09  | Approve/reject và atomic outbox                 | 4.0 | 7.0 | 16  | 8   | Low-medium; K05: double click, stale approval hoặc rollback nửa chừng; access local       |
| T10  | Review desk inbox/evidence/draft                | 4.0 | 7.0 | 16  | 8   | Low-medium; K06: UI hiển thị version cũ hoặc proxy /v1 chưa có; access local              |
| T11  | Outbox worker và sender stub                    | 4.0 | 7.0 | 16  | 8   | Low-medium; K05/K07: timeout sau acceptance và worker lease hết hạn; access local         |
| T12  | Nghiệm thu vertical slice không AI              | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T13  | Read-tool contracts và provider access spike    | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T14  | Verified customer/order mapping                 | 4.0 | 7.0 | 16  | 8   | Low-medium; K04: coi From hoặc billing email match là proof; access local                 |
| T15  | WooCommerce read adapter                        | 4.0 | 7.0 | 16  | 8   | Low-medium; K08: plugin/proxy error hoặc thiếu sandbox store; access G2                   |
| T16  | Versioned policy ingestion và publish           | 4.0 | 7.0 | 16  | 8   | Low-medium; K09: version swap có gap hoặc embeddings fail giữa chừng; access G3           |
| T17  | Case-bound policy retrieval                     | 4.0 | 7.0 | 16  | 8   | Low-medium; K09: nearest vector đúng format nhưng sai policy; access G3                   |
| T18  | Evidence ledger và draft validation             | 4.0 | 7.0 | 16  | 8   | Low-medium; K10: citation hợp lệ nhưng claim không được nguồn hỗ trợ; access local        |
| T19  | Nghiệm thu tools và policy failure path         | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T20  | Gold dataset và evaluator trước tune            | 4.0 | 7.0 | 16  | 8   | Low-medium; K11: dùng held-out tune prompt hoặc gold không rõ; access local               |
| T21  | LLM API compatibility spike và bounded loop     | 4.0 | 7.0 | 16  | 8   | Low-medium; K10: model trong blueprint không available hoặc node khác API; access G3      |
| T22  | n8n investigator và hai read tools              | 4.0 | 7.0 | 16  | 8   | Low-medium; K12: batch item đầu tiên làm lẫn case hoặc duplicate processing; access G1 G3 |
| T23  | Guardrails và escalation adversarial            | 4.0 | 7.0 | 16  | 8   | Low-medium; K10/K11: schema pass nhưng bịa policy/refund/shipping; access G3              |
| T24  | AI assisted slice và reviewer evidence          | 4.0 | 7.0 | 16  | 8   | Low-medium; K12: AI result cũ được reviewer approve; access G2 G3                         |
| T25  | Recovery, retry và reconciliation               | 4.0 | 7.0 | 16  | 8   | Low-medium; K07: retry nhiều tầng hoặc resend ngoài cửa sổ an toàn; access local          |
| T26  | Audit, redaction, retention và heartbeat        | 4.0 | 7.0 | 16  | 8   | Low-medium; K13: logs/exports giữ PII, heartbeat cũng nằm trong n8n; access local         |
| T27  | Held-out real-agent evaluation                  | 4.0 | 7.0 | 16  | 8   | Low-medium; K11: sửa prompt sau nhìn held-out mà vẫn gọi held-out; access G3              |
| T28  | DB concurrency, security và restore drill       | 4.0 | 7.0 | 16  | 8   | Low-medium; K03/K05: reference pass che race thực hoặc restore tự gửi lại; access G1      |
| T29  | Performance và cost budget                      | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T30  | Release gate MVP local                          | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T31  | Gmail dedicated mailbox intake                  | 4.0 | 7.0 | 16  | 8   | Low-medium; K15: consent/quota/refresh hoặc Gmail From bị coi verified; access G4         |
| T32  | Resend sandbox dispatch                         | 4.0 | 7.0 | 16  | 8   | Low-medium; K07/K15: domain chưa verified hoặc send chưa được phép; access G5             |
| T33  | Signed callback và delivery reconciliation      | 4.0 | 7.0 | 16  | 8   | Low-medium; K07: callback out-of-order hoặc stale worker overwrite delivered; access G5   |
| T34  | Notifications, error workflows và alert dedup   | 4.0 | 7.0 | 16  | 8   | Low-medium; K16: Slack fail làm rollback case hoặc approve từ reaction; access G6         |
| T35  | Clean workflow import và demo environment       | 4.0 | 7.0 | 16  | 8   | Low-medium; K12/K13/K17: export sạch nhưng import không chạy; access G1 G2 G3 G4 G5 G6    |
| T36  | Demo acceptance và optional staging plan        | 4.0 | 7.0 | 16  | 8   | Low-medium; K17: thời gian chờ DNS/OAuth hoặc deployment bị gộp miễn phí; access G4 G5 G6 |
| T37  | Setup/API/architecture docs theo implementation | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T38  | Video 4 phút và ảnh từ runtime                  | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |
| T39  | Clean-room handoff và portfolio claims          | 4.0 | 7.0 | 16  | 8   | Low-medium; K18: fresh setup fail hoặc claims vượt test evidence; access local            |
| T40  | Portfolio release và retrospective              | 4   | 4   | 4   | 4   | Medium; fixed scoped timebox; extend only by re-estimate                                  |

| Total task effort | O     | M     | P   | E   |
| ----------------- | ----- | ----- | --- | --- |
| 40 tasks          | 158.0 | 249.5 | 524 | 280 |

M summed249.5h differs from expected280h because pessimistic tails asymmetric. Summing labour effort is correct for one developer doing all required tasks, including work outside logical critical path. Dependencies affect earliest feasible start/duration, not whether necessary task labour disappears. [Critical-path calculation](06_MILESTONES_AND_DEPENDENCIES.md) reports logical lower bound separately from resource-constrained serial schedule.

## Activity accounting (mutually exclusive)

Learning được tách khỏi research. Integration là nối boundary/runtime thật; implementation là viết phần logic/UI; debugging là chẩn đoán/sửa lỗi; testing là chạy/thiết kế verification; review đọc diff/acceptance, documentation lưu guides/evidence. Cùng một giờ chỉ thuộc một category. Allocation là budget trước task, không timesheet đã đo.

| Activity       | Base hours |
| -------------- | ---------- |
| Research       | 20.5       |
| Learning       | 19         |
| Design         | 19.5       |
| Implementation | 57         |
| Integration    | 33         |
| Debugging      | 37.75      |
| Testing        | 51.25      |
| Documentation  | 21         |
| Review         | 21         |

| Requested roll-up           | Hours | Definition                                                                               |
| --------------------------- | ----- | ---------------------------------------------------------------------------------------- |
| Development effort          | 109.5 | Design + implementation + integration                                                    |
| Research/learning           | 39.5  | Research + just-in-time learning                                                         |
| Testing/debugging           | 89.0  | Meaningful tests + fault diagnosis/fix                                                   |
| Documentation/review        | 42.0  | Docs/evidence + human review/weekly reviews                                              |
| Hosted deployment execution | 0     | Excluded: V104 additional effort; M6 has local setup/rehearsal and staging proposal only |
| Base total                  | 280   | All above base categories; no reserve mixed in                                           |
| Contingency                 | 72    | Conditional risk capacity; categorise actual use later                                   |
| Planned total               | 352   | 280+72; not all reserve necessarily consumed                                             |

## Phân rã hoạt động từng task (giờ)

R=research, L=learning, D=design, I=implementation, G=integration, B=debugging, T=testing, C=documentation, V=review. Mỗi task tổng khớp E ở trên; daily cards dùng cùng allocation. Reserve chưa charge actual vào category cho tới khi issue xảy ra.

| Task | R    | L    | D    | I    | G    | B    | T    | C    | V    | Total |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ----- |
| T01  | 0.75 | 0.75 | 0.5  | 0.5  | 0.25 | 0.25 | 0.5  | 0.25 | 0.25 | 4     |
| T02  | 1.5  | 1.5  | 1.0  | 1.0  | 0.5  | 0.5  | 1.0  | 0.5  | 0.5  | 8     |
| T03  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T04  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T05  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T06  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T07  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T08  | 0.25 | 0.25 | 0.25 | 1.25 | 0.5  | 0.5  | 0.5  | 0.25 | 0.25 | 4     |
| T09  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T10  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T11  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T12  | 0.25 | 0.25 | 0.25 | 0.25 | 0.5  | 0.75 | 1.25 | 0.25 | 0.25 | 4     |
| T13  | 0.75 | 0.75 | 0.5  | 0.5  | 0.25 | 0.25 | 0.5  | 0.25 | 0.25 | 4     |
| T14  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T15  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T16  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T17  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T18  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T19  | 0.25 | 0.25 | 0.25 | 0.25 | 0.5  | 0.75 | 1.25 | 0.25 | 0.25 | 4     |
| T20  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T21  | 1.5  | 1.5  | 1.0  | 1.0  | 0.5  | 0.5  | 1.0  | 0.5  | 0.5  | 8     |
| T22  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T23  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T24  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T25  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T26  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T27  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T28  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T29  | 0.25 | 0.25 | 0.25 | 0.25 | 0.5  | 0.75 | 1.25 | 0.25 | 0.25 | 4     |
| T30  | 0.25 | 0    | 0.25 | 0    | 0.5  | 0.5  | 1    | 0.5  | 1    | 4     |
| T31  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T32  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T33  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T34  | 0.5  | 0.5  | 0.5  | 2.5  | 1.0  | 1.0  | 1.0  | 0.5  | 0.5  | 8     |
| T35  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T36  | 0.5  | 0    | 0.5  | 0    | 1.0  | 1.0  | 2    | 1.0  | 2    | 8     |
| T37  | 0.25 | 0    | 0.5  | 0.25 | 0.25 | 0.25 | 0.5  | 1.5  | 0.5  | 4     |
| T38  | 0.25 | 0    | 0.5  | 0.25 | 0.25 | 0.25 | 0.5  | 1.5  | 0.5  | 4     |
| T39  | 0.5  | 0.5  | 0.5  | 0.5  | 1.0  | 1.5  | 2.5  | 0.5  | 0.5  | 8     |
| T40  | 0.25 | 0    | 0.25 | 0    | 0.5  | 0.5  | 1    | 0.5  | 1    | 4     |

## Contingency từ risk exposure

Các xác suất và impact dưới đây là subjective planning priors, không dữ liệu tần suất. Gộp theo mutually budgeted milestone pool để tránh cộng riêng mọi risk liên quan/correlated. Impact là incremental cross-module rework khi event xảy ra, ngoài task routine debug. p*impact tính reserve kỳ vọng, làm tròn theo4h; ở baseline các pool ra đúng bội4. Reserve72/280≈25.7% là kết quả exposure model, không chọn một tỷ lệ rồi hợp thức hóa. Không là guarantee confidence interval. Gate wait0 labour nhưng thêm calendar duration; reserve không mua được OAuth approval.

| Pool | Risks           | Subjective p | Incremental impact h | Reserve h | Rationale                                           |
| ---- | --------------- | ------------ | -------------------- | --------- | --------------------------------------------------- |
| B01  | K02/K03         | 0.4          | 20                   | 8         | Khôi phục runtime/schema sau spike                  |
| B02  | K05/K06         | 0.5          | 24                   | 12        | Sửa race và UI binding xuyên module                 |
| B03  | K04/K08/K09     | 0.6          | 20                   | 12        | Sửa authorization/provenance và retrieval publish   |
| B04  | K10/K11/K12     | 0.5          | 24                   | 12        | Sửa node/model compatibility và grounding           |
| B05  | K03/K07/K11/K14 | 0.4          | 30                   | 12        | Sửa release blockers từ evaluation/restore          |
| B06  | K12/K15/K16/K17 | 0.5          | 24                   | 12        | Sửa provider/OAuth/export integration sau rehearsal |
| B07  | K18             | 0.5          | 8                    | 4         | Sửa clean-room setup và bằng chứng portfolio        |

Nếu issue đã được tính task PERT tail rồi, không charge lại pool cho cùng diagnosis/fix. Khi dùng reserve ghi issue ID, assumption mới và remaining task estimate; nếu chưa dùng thì release. Không dùng reserve để thêm product/extra channel. Review correlation và p/impact tại M2/M3/M4/M5; thiếu dữ liệu thì giữ range, không tạo xác suất hoàn thành giả.

## Milestone totals: cumulative effort và working days

| Milestone | Outcome                          | Base h | Reserve h | Phase h | Baseline days | Cumulative days@4h | Cumulative hours |
| --------- | -------------------------------- | ------ | --------- | ------- | ------------- | ------------------ | ---------------- |
| M1        | DB/Auth foundation               | 36     | 8         | 44      | D01–D11       | 11                 | 44               |
| M2        | Deterministic vertical slice     | 48     | 12        | 60      | D12–D26       | 26                 | 104              |
| M3        | Authorized facts + versioned RAG | 48     | 12        | 60      | D27–D41       | 41                 | 164              |
| M4        | Bounded AI investigator          | 40     | 12        | 52      | D42–D54       | 54                 | 216              |
| M5        | Reliable local MVP release       | 40     | 12        | 52      | D55–D67       | 67                 | 268              |
| M6        | Integrated demo                  | 48     | 12        | 60      | D68–D82       | 82                 | 328              |
| M7        | Portfolio-ready bundle           | 20     | 4         | 24      | D83–D88       | 88                 | 352              |

Base MVP M1–M5=212h +56h reserve=268h. Demo cumulative260h +68h reserve=328h. Portfolio280h +72h=352h. MVP->demo increment60h; demo->portfolio24h. M0 đã hoàn thành riêng, không double count.

## Capacity scenarios cho cùng realistic scope

Capacity2/4/6h là số giờ tập trung mỗi working day, không overtime guarantee. Khi6h/ngày không làm task phụ thuộc trước predecessor; chia lại theo remaining-hour segments, không chạy đồng thời để rút ngày. 2h/ngày chia mỗi daily4h thành hai phiên kiểm chứng. Số ngày làm việc=ceil(effort/capacity), ngày cuối có thể thiếu giờ; weekly capacity=5*capacity.

| Capacity | Vertical slice M2 | Local MVP M5     | Integrated demo M6 | Portfolio M7     |
| -------- | ----------------- | ---------------- | ------------------ | ---------------- |
| 2h/ngày  | 52d / 10.4 tuần   | 134d / 26.8 tuần | 164d / 32.8 tuần   | 176d / 35.2 tuần |
| 4h/ngày  | 26d / 5.2 tuần    | 67d / 13.4 tuần  | 82d / 16.4 tuần    | 88d / 17.6 tuần  |
| 6h/ngày  | 18d / 3.6 tuần    | 45d / 9 tuần     | 55d / 11 tuần      | 59d / 11.8 tuần  |

## Delivery-uncertainty scenarios × daily capacity

Đây là scenario envelope, không confidence quantiles. Optimistic=sumO, reserve không dùng; realistic=sumE+reserve; conservative stress=sumP+reserve chỉ khi toàn bộ task gặp khó và có cross-module shocks riêng, cố ý không gọi “most probable”. Không gán risk wait duration chưa biết vào effort. Portfolio O158h, realistic352h, stress596h; rộng vì integration/skill chưa thực hành. Muốn giảm range phải chạy spike/vertical slice, không cắt test.

| Scenario            | Capacity | MVP cumulative      | Demo cumulative     | Portfolio cumulative |
| ------------------- | -------- | ------------------- | ------------------- | -------------------- |
| Optimistic          | 2h/d     | 118h / 59d / 11.8w  | 142h / 71d / 14.2w  | 158h / 79d / 15.8w   |
| Optimistic          | 4h/d     | 118h / 30d / 6w     | 142h / 36d / 7.2w   | 158h / 40d / 8w      |
| Optimistic          | 6h/d     | 118h / 20d / 4w     | 142h / 24d / 4.8w   | 158h / 27d / 5.4w    |
| Realistic           | 2h/d     | 268h / 134d / 26.8w | 328h / 164d / 32.8w | 352h / 176d / 35.2w  |
| Realistic           | 4h/d     | 268h / 67d / 13.4w  | 328h / 82d / 16.4w  | 352h / 88d / 17.6w   |
| Realistic           | 6h/d     | 268h / 45d / 9w     | 328h / 55d / 11w    | 352h / 59d / 11.8w   |
| Conservative stress | 2h/d     | 456h / 228d / 45.6w | 564h / 282d / 56.4w | 596h / 298d / 59.6w  |
| Conservative stress | 4h/d     | 456h / 114d / 22.8w | 564h / 141d / 28.2w | 596h / 149d / 29.8w  |
| Conservative stress | 6h/d     | 456h / 76d / 15.2w  | 564h / 94d / 18.8w  | 596h / 100d / 20w    |

## Calendar duration và assumptions

Chưa có start date được user xác nhận nên chỉ dùng D01..D88; không hứa finish date tuyệt đối. Không tự gán ngày bắt đầu là hôm nay28/11/2026 (thứ Bảy). Khi user chọn ngày bắt đầu, map D01 vào working day đầu, bỏ thứ Bảy/Chủ nhật; chỉ trừ ngày lễ cụ thể user cung cấp. Duration có thể thêm external access wait, nghỉ cá nhân và feedback. Với4h,67 working days≈13.4 working weeks,82≈16.4,88≈17.6; không phải67/82/88 calendar days. Nếu bắt đầu thứ Hai và không nghỉ lễ, số ngày lịch tính cả ngày đầu đến cuối tương ứng93/114/122 ngày; đây là minh họa công thức, không ngày cam kết.

Assumptions: one store/one language, two supported intents, small approved text corpus, actual disposable DB/Auth/n8n/Woo/LLM access available trước dependent gate; dedicated Gmail/test recipient/domain/Slack access before M6; no production data; daily4h gồm research/debug/test/docs/review; không tính context-switch/admin ngoài focus capacity. Không có parallel human team; AI dùng cùng budget review. Learning competency chưa được chứng minh; absent budget/account approval có thể block end-to-end dù task code xong.

Reforecast sau mỗi5 ngày và milestone: ghi actual by category, remaining estimate (ETC) theo task chưa đạt; forecast=actual spent + ETC + unconsumed risk reserve + external wait tách riêng. Nếu task còn >1 day hoặc dùng>50% pool mà milestone chưa có evidence, split task/rebaseline; không ép burn-down bằng số file hay commit count. Xem [actuals template](09_PROJECT_STATUS.md).
