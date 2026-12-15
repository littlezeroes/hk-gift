# AGENTS.md — VinClub / VinPay (màn + DLS)

**Đọc trước khi làm bất cứ gì** (cập nhật 27/11/2026, áp cho Codex và mọi agent):
1. `docs/agents/WORKFLOW.md` — repo, nhánh, git checkpoint, kiểm, deploy, trả lời comment. **Không push thẳng `main`.**
2. `docs/agents/DLS-RULES.md` — luật DLS, nội dung, phạm vi màn.
3. `docs/agents/LESSONS.md` — các lỗi đã gây sự cố.
4. `docs/agents/DEPLOY-SKILL.md` (các bước deploy chi tiết), `CLAUDE.md` (mục "Repo sạch"), `docs/dls/ARCHITECTURE.md` (kiến trúc token/component), `docs/dls/handoff-flutter/README.md` (bàn giao Flutter).

Báo chủ repo bằng tiếng Việt, ngắn, nói rõ đã kiểm gì và chưa kiểm gì.

---

## Ghi chú cũ (25/11)
# AGENTS.md — VSP DLS (read this first)

You are continuing the standardisation of the VSP design system (DLS) in this repo. The previous agent (Claude) handed over on 2026-11-25. Full state and next steps: **`docs/dls/HANDOFF.md`**. Rules of the system: **`docs/dls/ARCHITECTURE.md`** (the only architecture document).

Non-negotiables (owner decisions, do not re-ask):
- Screens in scope: ONLY the screens shown in the Design Engine (http://localhost:3312/) — see `docs/dls/SCOPE.md` and `docs/ui/scope-routes.txt`. Never touch, measure or screenshot other screens.
- Scope = the design system only (tokens + DLS components). Do not edit screens under `app/` or adapters under `apps/` unless a task says so. The playbook page `app/(core)/component-gallery/` is part of the DS.
- Look & feel = the shipped core payment UI (`app/(core)/(vsp)/core-wallet|transfer|vas`); token names/structure = Figma Variables (file `KzwbNKTQUkX6xnRSJhx411`). Architecture still strictly per ARCHITECTURE.md.
- Tokens: two tiers (Primitive, Semantic) + component-scoped Exceptions. Components use Semantic or their own Exception tokens only.
- Icons: Hugeicons only. Money: `500.000đ` (letter đ attached; never `₫`, never a space, never VND).
- Glass material effect is outside the token standard (do not tokenise the lens/blur).
- Never invent content or rules: copy from the shipped UI; every component rule has a `source`.
- One component at a time; run the gates after each; a component that fails a gate is reverted, not patched around. Commit locally; push only when the task says so (branch `dls-refactor`, remote `origin`).
- Report to the owner in Vietnamese, short, saying what was verified and what was not.
