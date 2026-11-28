# ADR-009: Pivot from Hand-Coding Drills & Pre-Made Tracks to the Understanding Layer

* **Status**: Accepted (Supersedes [ADR-008](ADR-008-antigravity-skills-architecture.md))
* **Date**: 2026-11-28
* **Deciders**: Scaffold Core Team

---

## 1. Context and Problem Statement

`v0.2.0` ([ADR-008](ADR-008-antigravity-skills-architecture.md)) packaged Scaffold as a Socratic coding skill built around:
- Curated pre-made tracks (`redis`, `git`, `http`, `sqlite`, `docker`)
- Mandatory manual syntax implementation inside `TODO(scaffold)` stubs (Mentor Mode) or zero-AI-code constraints (Hardcore Mode)
- 3-level syntax/pseudocode hinting and a `PROGRESS.md` milestone checklist (`init-scaffold.mjs`, `verify-gate.mjs`)

Stepping back to examine what actually breaks when people build and learn with modern coding agents revealed fundamental flaws in that approach:
1. **Manual typing is the wrong bottleneck:** AI coder and reviewer agents already handle syntax and mechanical generation; forcing builders to hand-type boilerplate creates friction without building modern engineering judgment.
2. **Cognitive surrender vs. cognitive offloading:** Letting agents run on autopilot creates **Triple Debt** (technical, cognitive, and intent debt) and weakens skill formation, yet forbidding AI code generation altogether misses the value of cognitive offloading.
3. **The Intent Gap:** Thin or ambiguous prompts lead fast agents to silently guess assumptions, scope limits, and error behavior—producing technically valid diffs that automated code review passes even though they miss what the builder actually meant.
4. **Inverted Pyramid & Black-Box Complexity:** Builders hit system design, security, APIs, CI/CD, and DevOps on Day 1, and lose track of how generated pieces wire together at a human-readable scale.

---

## 2. Decision

We are executing a **full pivot** away from hand-coding drills, `TODO(scaffold)` typing-by-hand locks, Hardcore zero-AI-code constraints, and rigid pre-made tracks.

**Scaffold's official mission** is to operate as an **understanding layer** sitting between the human builder and coding agents during everyday real-world building—not a syntax trainer, not a replacement for code-reviewer agents, and not a detached classroom.

Scaffold is governed by **five non-negotiable design principles** (detailed in [docs/PRINCIPLES.md](../PRINCIPLES.md)):

1. **Offload the Typing, Never the Accountability**
2. **Surface Missing Intent Before Velocity Hides It**
3. **Keep the Wiring Visible at Human Scale**
4. **Teach the Inverted Pyramid Through Real Collisions, Never Jargon**
5. **Pass the "2x Smarter Model" Test Without Killing Momentum**

### Implementation Strategy

- **Retire the old mechanics cleanly:** Remove the `tracks/` curriculum files, `PROGRESS.template.md`, `init-scaffold.mjs`, `verify-gate.mjs`, `TODO(scaffold)` rules, and old Socratic rubric/trade-off prompt lists from active head. (All `v0.2.0` track/drill artifacts remain preserved in git history under tag `v0.2.0`, and the earlier Python/Textual CLI remains under `archive/cli-harness` / `v0.1.0-harness`.)
- **Build one principle at a time:** Rather than rushing into rigid "how-to" features across all five principles at once, we align the repository around the mission and principles first, and design and implement them **one by one**, starting with **Principle #1: Offload the Typing, Never the Accountability**.
- **Preserve repo infrastructure:** Retain `skills/scaffold/` as the canonical skill package location, `.agents/rules/` for workspace behavioral rules, `.githooks/` + `.github/workflows/ci.yml` for branch protection and CI, and `scripts/worktree.mjs` for isolated feature development.

---

## 3. Consequences

- Existing `v0.2.0` CLI scripts (`init-scaffold.mjs`, `verify-gate.mjs`) and `TODO(scaffold)` guardrails are removed so agents and contributors are no longer steered into the retired hand-coding drill workflow.
- Documentation, compatibility claims, tests, and agent rules are re-anchored on the new mission and the five non-negotiable principles.
- Each principle's concrete workflow and tooling will be designed, tested, and shipped sequentially, beginning with Principle #1.
