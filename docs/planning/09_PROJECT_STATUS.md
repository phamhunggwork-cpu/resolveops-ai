# Planning Baseline & Progress Tracking

Baseline 28/11/2026, planning only. Không feature business nào được implement trong task này.

[Analysis](00_PROJECT_UNDERSTANDING.md) · [RTM](01_REQUIREMENTS_TRACEABILITY.md) · [Scope](02_MVP_SCOPE.md) · [WBS](03_WBS_AND_BACKLOG.md) · [Estimate](04_ESTIMATION_AND_ASSUMPTIONS.md) · [Daily](05_DAY_BY_DAY_ROADMAP.md) · [Milestones](06_MILESTONES_AND_DEPENDENCIES.md) · [Risks](07_RISK_REGISTER.md) · [Tests](08_TESTING_AND_ACCEPTANCE_PLAN.md) · [Actuals](09_PROJECT_STATUS.md)

## Baseline snapshot

Ngày baseline 28/11/2026 Asia/Saigon, repo `D:/Workspace/resolveops-ai`. Main chưa commit, không remote, source baseline untracked. Current product stage vẫn **local initialization**. M0 analysis/planning complete; M1–M7/T01–T40/B01–B07/V101+ **Not started**. Không có feature business, migration, API integration hoặc demo mới được implement bởi task này.

10 tài liệu planning liên kết với31 requirements,40 core tasks,7 milestones implementation,7 conditional reserve pools,88 daily slots. Remaining baseline portfolio280h base+72h reserve=352h; MVP local268h/67d, integrated demo328h/82d, portfolio352h/88d ở4h/day, 5 days/week. Đây là remaining plan, không % feature complete và không tính lại effort khởi tạo/M0.

## Verification observed trong phiên planning

| Check                                                          | Result                                                                    | Meaning/limit                                                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Root/Get-Location + file inventory + git status/remote/history | PASS inspection                                                           | Root đúng; no remote/initial commit; không push/commit                                           |
| npm run check baseline                                         | FAIL at Biome                                                             | docs/audit-result.json dùng CRLF; stop trước type/test/build; original report PASS là historical |
| npm run typecheck                                              | PASS                                                                      | 2 workspaces; không proof runtime feature                                                        |
| npm test                                                       | PASS1 gateway test                                                        | Health/absence of intake boundary, không business integration                                    |
| npm run test:reference                                         | PASS (22 tests)                                                           | Offline in-memory oracle only                                                                    |
| npm run build                                                  | PASS (2 workspaces)                                                       | Compile/bundle, không deployment/browser                                                         |
| Planning cross-check                                           | PASS: links, coverage, PERT, activities, dependency order, daily capacity | 10 files / 31 requirements / 40 tasks / 88 day cards; source preservation verified               |
| DB/RLS/n8n/LLM/provider/browser/restore                        | NOT RUN                                                                   | Future gates, không suy ra từ docs/unit tests                                                    |

Không sửa/xóa normalized spec, architecture/blueprint, audit JSON hoặc tài liệu gốc. Chỉ thêm docs/planning và bổ sung root PROJECT_STATUS theo AGENTS. Không kích hoạt examples/MCP, tạo cloud resource, gọi account APIs, gửi message/email, deploy hoặc commit. Không rerun npm audit/live smoke vì không đổi dependencies/runtime; saved outputs giữ nguyên.

## Cách cập nhật mỗi ngày

Root [PROJECT_STATUS](../../PROJECT_STATUS.md) giữ current runtime truth; file này giữ planning baseline và actual-vs-forecast. Không nhân đôi current feature truth: dẫn link root status và evidence index khi cập nhật. Lưu baseline estimates để so sánh, chỉ sửa forecast/remaining-hours sau review; thêm decision khi đổi scope.

```text
Date (Asia/Saigon) / actual workday / baseline day slot:
Task / requirement / milestone:
Status: Not started | In progress | Blocked external | Verification failed | Done
Expected checkpoint / observed deliverable / evidence path:
Actual h: research, learning, design, implementation, integration,
          debugging, testing, documentation, review (one category per hour)
Remaining estimate h (ETC) / reason for variance:
External waiting start/end and owner (calendar duration, not effort):
Reserve pool / issue ID / hours consumed / unused balance:
New risk, debt or source decision:
Next main objective / prerequisites:
```

Weekly review sau mỗi5 days: completed tasks/deliverables/AC pass gaps, blocker/wait/new risks/carry-over, actual-vs-estimate và ETC cho5 days sau. Nếu developer chỉ2h/day hoặc6h/day, resplit sequential hour segments theo capacity table, không retain88days label như actual finish. Không dùng % file tồn tại để tính completion.

## Next actions khi implementation được giao

1. **D01/T01 (4h):** đọc baseline+RTM, rerun check và ghi format defect; đề xuất normalization riêng cho audit JSON trong implementation scope; lập access matrix G1–G6 và chọn disposable DB plan. Chuẩn bị auth/transaction/DB test harness; không bắt đầu bằng model prompt hoặc VPS.
2. **D02–D03/T02:** verify runtime/CLI help, target đúng disposable sandbox, kết nối/reset/seed2 org / 3 roles. Nếu chưa access thì record blocked wait, làm schema review/test design độc lập; không chạy proposal trên existing project.
3. **D04–D07/T03–T04:** resolve manual draft provenance/same-ticket linkage/append-only mutation và chạy migration/grants/RLS thật. Không expose business endpoint trước trust context tests.
4. **M2 checkpoint D26:** có durable intake->manual draft->review->immutable outbox->stub acceptance và negative/race tests; đây là nơi đầu tiên re-estimate dựa delivery evidence, không vì đã tới lịch.

Không cần user trả lời mọi unknown để hoàn tất tài liệu planning. Credentials/budget/sending/hosting authority chỉ cần trước dependent implementation task và theo scope đã được cho phép lúc đó.

## Final roadmap review checklist

- Requirement coverage:31 IDs đều có task; FR-11 deferred V101/V102 explicit;40 core tasks đều phục vụ RID.
- Technical prerequisites: DAG acyclic, predecessor IDs trước successor; daily sequence giữ task checkpoints; no implicit parallel human resources.
- Capacity:88slots x4h=352h;70workdays=280h;18conditional reserve days=72h; weekly reviews nằm trong V.
- Milestones: local MVP67d, demo82d, portfolio88d cumulative; each exit có executed evidence gate, không placeholder completion.
- Quality: research/learning/debug/testing/docs/review nằm trong hours; actual DB/browser/AI/provider tests được phân tầng; safety gates không deferred để làm đẹp deadline.
- External scope: actual sends/Slack callbacks/hosting gated; V104 hosted deployment ngoài352h, không0h disguised deployment.
- Uncertainty: no confirmed start date/developer velocity/provider readiness; no P90/production-readiness/ROI claims.

## Validation follow-up

Final machine/manual verification sẽ ghi bên dưới trước handoff; không đổi baseline task statuses thành completed vì planning validator pass.

### Final validation result — 28/11/2026

- PASS one-off planning validation: 10 Markdown files; all local links resolve; 31 unique requirement IDs each have task links; all 40 core tasks have valid requirements, predecessor order and daily coverage; 88 day-table rows and 88 execution cards; each day4h.
- PASS arithmetic: 280h task effort +72h conditional reserve =352h; task PERT and activity totals reconcile; 19h base learning matches the knowledge table; phase budgets44/60/60/52/52/60/24h; milestone cumulative104/164/216/268/328/352h.
- PASS preservation: SHA-256 comparison against50-file source baseline shows only root PROJECT_STATUS.md changed; all other original files remain byte-identical. Ten planning documents are new. No product code or original blueprint edited.
- PASS scoped Biome check/format for authored planning documents and root status. Final full npm run check: repository checker PASS60source files; Biome FAIL solely on existing docs/audit-result.json CRLF. Original audit evidence preserved.
- PASS separate typecheck, gateway test1/1, offline reference22/22 and both builds earlier in this session; no runtime source/dependency changes afterward. No DB/RLS/browser/n8n/real-agent/provider/restore execution claimed.
- No commit, push, deployment, account mutation, actual send or paid-resource creation. Planning baseline only; implementation task statuses stay Not started.
