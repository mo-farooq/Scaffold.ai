# Scaffold Compatibility Matrix

Scaffold has one canonical skill package: `skills/scaffold/` (with workspace rules in `.agents/rules/`). Following [ADR-009](adr/ADR-009-understanding-layer-pivot.md), Scaffold has pivoted away from the retired `v0.2.0` track/drill workflow (`TODO(scaffold)` hand-typing, `PROGRESS.md` checklists, `init-scaffold.mjs`, `verify-gate.mjs`) toward an **understanding layer** built around the [Five Non-Negotiable Principles](PRINCIPLES.md).

Because we are implementing the five principles sequentially—starting with **Principle #1: Offload the Typing, Never the Accountability**—surface validation is reset to pending while the new workflow is built.

| Surface | Package / Rule Target | Status |
| :--- | :--- | :--- |
| skills.sh | GitHub repository via `npx skills add mo-farooq/scaffold` (`skills/scaffold/`) | Pivot baseline updated; Principle #1 workflow pending |
| Codex | Project-scoped `.agents/skills/scaffold/` and `.agents/rules/` | Pivot baseline updated; Principle #1 validation pending |
| Claude Code | Host skill directory via `skills.sh` or local installation | Pivot baseline updated; Principle #1 validation pending |
| Cursor | Host skill directory via `skills.sh` | Pivot baseline updated; Principle #1 validation pending |
| Google Antigravity | Host skill directory via `skills.sh` or `.agents/skills/scaffold/` | Pivot baseline updated; Principle #1 validation pending |
| OpenCode | Host skill directory via `skills.sh` | Pivot baseline updated; Principle #1 validation pending |

## Validation Standard

A surface will be labeled **fully supported** only after end-to-end validation in a clean repository confirms that the active principles hold in practice:

1. AI handles mechanical typing and boilerplate (**Principle #1: Offload the Typing**) without forcing manual syntax drills.
2. The human builder retains ownership of intent, trade-offs, and behavioral verification (**Principle #1: Never the Accountability**).
3. Ambiguities and unstated assumptions are surfaced before fast generation locks them into the codebase (**Principle #2**), with causal wiring visible at human scale (**Principle #3**).
4. Day-1 engineering collisions are explained in plain cause-and-effect terms (**Principle #4**) without nagging friction on routine edits (**Principle #5**).

## Compatibility Boundary

Scaffold's skill instructions and workspace rules are behavioral contracts for the host agent, not an operating-system sandbox. Deterministic verification and tooling added as each principle is implemented will be explicitly separated from model-dependent guidance.
