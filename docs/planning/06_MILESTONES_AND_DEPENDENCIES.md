# Milestones, Dependencies & Critical Path

Baseline 28/11/2026, một developer, 4h/ngày, 5 ngày/tuần. Các task chưa triển khai.

[Analysis](00_PROJECT_UNDERSTANDING.md) · [RTM](01_REQUIREMENTS_TRACEABILITY.md) · [Scope](02_MVP_SCOPE.md) · [WBS](03_WBS_AND_BACKLOG.md) · [Estimate](04_ESTIMATION_AND_ASSUMPTIONS.md) · [Daily](05_DAY_BY_DAY_ROADMAP.md) · [Milestones](06_MILESTONES_AND_DEPENDENCIES.md) · [Risks](07_RISK_REGISTER.md) · [Tests](08_TESTING_AND_ACCEPTANCE_PLAN.md) · [Actuals](09_PROJECT_STATUS.md)

| Milestone | Objective                                           | Scope                                        | Dependencies               | Deliverables                                                         | Completion criteria                                                                                                  | Duration incl reserve               |
| --------- | --------------------------------------------------- | -------------------------------------------- | -------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| M0        | Hiểu source, phân biệt scope/runtime, lập baseline  | Current analysis only                        | Root/spec/source available | 10 linked planning documents                                         | RTM/task/hour/dependency/coverage review; baseline limitations documented                                            | Đã làm; không tính remaining effort |
| M1        | Có verified staff context và disposable DB thực     | T01–T05; auth/schema/grants tests            | M0; G1                     | Executed migrations/seed + role/auth matrix                          | Reset/rebuild; anon/wrong-org/operator/forged-token tests pass                                                       | 44h /11d                            |
| M2        | Durable deterministic vertical slice trước AI       | T06–T12; manual review/outbox/stub           | M1                         | Browser/DB flow + idempotency/fencing evidence                       | Persist->manual draft->exact approval->stub acceptance; replay/stale/race/rollback pass                              | 60h /15d; cumulative104h/26d        |
| M3        | Authorized facts và current policy retrieval        | T13–T19; two read tools/evidence             | M2; G2/G3                  | Sandbox Woo read, policy ingestion/search, source panel              | Identity deny; active/effective/model/version filters; failure abstain; no fake real-read evidence                   | 60h /15d; cumulative164h/41d        |
| M4        | One bounded n8n investigator tạo draft              | T20–T24; gold/eval harness/model/tools       | M3; G1/G2/G3               | 80 gold split; actual WF03/tool traces; AI browser slice             | <=4 calls/<=5iterations; schema/evidence guard; stale run reject; manual fallback                                    | 52h /13d; cumulative216h/54d        |
| M5        | Local MVP có safety/reliability/evaluation evidence | T25–T30; recovery/observability/eval/restore | M4                         | MVP evidence index, real-model scores, restore/security/load reports | All P0 local MVP AC; zero critical bypass; experimental targets met or scope formally narrowed; sender stub explicit | 52h /13d; cumulative268h/67d        |
| M6        | Demo provider E2E và reproducible workflows         | T31–T36; Gmail/Resend/callback/Slack/import  | M5; G4/G5/G6               | Actual test mailbox/provider/callback traces + clean workflow import | Gmail->facts/policy/LLM->reviewer->Resend->signed callback; failure story; no unattended send                        | 60h /15d; cumulative328h/82d        |
| M7        | Portfolio artifact bundle sẵn để review/publish sau | T37–T40; docs/video/clean room               | M6                         | API/setup/architecture/eval/video/evidence/limitations               | Fresh setup+demo pass; assets sanitized/owned; claims match evidence; no public release assumed                      | 24h /6d; cumulative352h/88d         |

## Technical dependency map

```mermaid
flowchart TD
  M0[Analysis complete] --> M1[DB Auth RLS]
  M1 --> IN[Intake and revisions T06-07]
  IN --> AP[Manual draft and atomic approval T08-09]
  AP --> UI[Review UI T10]
  AP --> OB[Stub dispatcher T11]
  UI --> M2[Deterministic acceptance T12]
  OB --> M2
  M2 --> CT[Contracts T13]
  CT --> ID[Verified mapping T14]
  ID --> WC[Woo facts T15]
  CT --> KB[Policy publish T16]
  KB --> RT[Retrieval T17]
  ID --> RT
  WC --> EV[Evidence gate T18-19]
  RT --> EV
  EV --> AI[Gold and bounded model/n8n T20-24]
  AI --> REL[Recovery eval security restore T25-29]
  REL --> MVP[Local MVP T30]
  MVP --> GM[Gmail T31]
  GM --> RS[Resend T32]
  RS --> CB[Signed callbacks T33]
  CB --> NT[Slack and error flows T34]
  NT --> DEMO[Clean import and demo T35-36]
  DEMO --> PF[Docs video clean-room T37-40]
```

Graph thể hiện technical prerequisites. Hai nhánh UI/stub và identity/Woo/KB có thể độc lập về logic sau predecessor; solo developer vẫn làm serial theo daily plan. AI chỉ hỗ trợ trong cùng task; không tính parallel developer capacity. Provider provisioning có thể chờ ngoài giờ trong khi làm task độc lập, nhưng không assume approval xảy ra đúng ngày.

## Exact task DAG để review dependency

| Task | Must finish before starting | Expected work h |
| ---- | --------------------------- | --------------- |
| T01  | M0                          | 4               |
| T02  | T01                         | 8               |
| T03  | T02                         | 8               |
| T04  | T03                         | 8               |
| T05  | T04                         | 8               |
| T06  | T05                         | 8               |
| T07  | T06                         | 8               |
| T08  | T07                         | 4               |
| T09  | T08                         | 8               |
| T10  | T09                         | 8               |
| T11  | T09                         | 8               |
| T12  | T10, T11                    | 4               |
| T13  | T12                         | 4               |
| T14  | T13                         | 8               |
| T15  | T14                         | 8               |
| T16  | T13, T04                    | 8               |
| T17  | T16, T14                    | 8               |
| T18  | T15, T17, T08               | 8               |
| T19  | T18                         | 4               |
| T20  | T19                         | 8               |
| T21  | T20                         | 8               |
| T22  | T21, T19                    | 8               |
| T23  | T22                         | 8               |
| T24  | T23, T10                    | 8               |
| T25  | T24, T11                    | 8               |
| T26  | T25                         | 8               |
| T27  | T26, T20                    | 8               |
| T28  | T27                         | 8               |
| T29  | T28                         | 4               |
| T30  | T29, T12                    | 4               |
| T31  | T30                         | 8               |
| T32  | T31, T11                    | 8               |
| T33  | T32                         | 8               |
| T34  | T33, T26                    | 8               |
| T35  | T34                         | 8               |
| T36  | T35                         | 8               |
| T37  | T36                         | 4               |
| T38  | T37                         | 4               |
| T39  | T38                         | 8               |
| T40  | T39                         | 4               |

Logical critical path (longest path trên40 work tasks, không resource leveling hoặc reserve) tới T40: **256h**.

`T01 -> T02 -> T03 -> T04 -> T05 -> T06 -> T07 -> T08 -> T09 -> T10 -> T12 -> T13 -> T14 -> T15 -> T18 -> T19 -> T20 -> T21 -> T22 -> T23 -> T24 -> T25 -> T26 -> T27 -> T28 -> T29 -> T30 -> T31 -> T32 -> T33 -> T34 -> T35 -> T36 -> T37 -> T38 -> T39 -> T40`

280h base total lớn hơn logical lower bound vì các nhánh không nằm trên longest path vẫn cần một developer làm. Resource-constrained critical sequence của baseline là **T01 -> T02 -> ... -> T40**, chèn B01–B07 cuối từng milestone. Vì chỉ một resource, toàn bộ280h required work chiếm capacity; cộng72h conditional reserve thành352h/88d. Không lấy logical path 256h làm project effort hoặc deadline solo. Gate wait có thể làm chậm cả sequence, chưa định lượng ngày vì chưa account readiness.

## External gates và thời điểm kiểm tra

| Gate | Cần gì                                                                                              | Kiểm tra sớm / task phụ thuộc     | Khi chưa có                                                              | Authority                                                                                                              |
| ---- | --------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| G1   | Disposable local DB/Auth/vector và dedicated n8n runtime; Windows runtime phù hợp                   | T01 checklist; T02–05,T22,T28,T35 | Làm schema/contracts/test design, nhưng không claim SQL/RLS/n8n executed | Later implementation task phải authorize environment; planning hiện tại không tạo resource                             |
| G2   | User-controlled Woo sandbox/read-only credential và synthetic orders                                | T01/T13; T15,T24,T30              | Stub contract tests được làm; real-read acceptance bị block              | Không dùng production store để lấp chỗ trống                                                                           |
| G3   | LLM/embedding project access, permitted model và test spend cap                                     | T01/T13; T16-17,T21-24,T27,T29    | Eval harness/gold/dev schema có thể chuẩn bị; không real-model claim     | User chọn budget/access, không tự tạo paid resource                                                                    |
| G4   | Dedicated Gmail mailbox, OAuth client/consent/token scopes                                          | T01 checklist; chốt trước T31     | Fixture intake vẫn dùng; integrated demo chưa đạt                        | Later explicit mailbox sandbox access                                                                                  |
| G5   | Sending domain/test recipient/key, raw callback signing secret, authorized reachable callback route | Chuẩn bị trước T32; T32–33,T35–36 | Stub/contract tests và runbook; không actual send/callback E2E           | Mỗi send cần reviewer exact draft approval và user sandbox sending authorization; public ingress/deploy cũng cần scope |
| G6   | Private Slack channel/chat:write và permission gửi test notification                                | Chuẩn bị trước T34                | Local notification sink, ghi deferred; integrated Slack chưa đạt         | Explicit test channel notification authorization                                                                       |

Không hỏi permission để hoàn tất tài liệu hiện tại: user đã yêu cầu lưu kế hoạch. Các gate trên là prerequisites của công việc tương lai theo AGENTS, không yêu cầu user cấp tất cả ngay. Authorization hiện có trong phiên triển khai vẫn có hiệu lực theo scope, không hỏi lại vô lý.

## Replan khi gate hoặc milestone không đạt

Không chuyển phase chỉ vì đã đến Dxx. Tạo evidence gap, owner, remaining-hour estimate và external wait start/end; chọn task logic độc lập nếu có. Không để agent gửi, giảm tenant check hoặc bỏ transaction để giữ ngày. Không dùng unused reserve cho feature. Sau milestone: review integration outputs/RTM/security debt, record failures, update ETC; source spec/ADR chỉ đổi khi implementation decision thực sự được giao.

Hosted staging/public deploy không trong352h baseline. V104 estimate E24h với envelope16–40h sau topology/budget/access spike, cộng external wait. M6 chỉ local/demo setup và staging proposal. Nếu demo yêu cầu public hosting thay vì local + authorized temporary callback ingress, cộng V104 và re-map schedule; không gọi hosting là0h đã bao gồm.
