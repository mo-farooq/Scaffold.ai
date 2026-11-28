# 🏗️ Scaffold — The Understanding Layer Between You and Your Coding Agents

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Target Agent Ecosystem](https://img.shields.io/badge/Agents-Antigravity%20%7C%20Claude%20Code%20%7C%20Cursor%20%7C%20Codex-6c5ce7?style=for-the-badge)](https://github.com/mo-farooq/Scaffold.ai)

> **Offload the typing, never the accountability.**

**Scaffold** is an **understanding layer** sitting between the human builder and coding agents during everyday real-world building.

It is **not** a syntax trainer, **not** a replacement for code-reviewer agents, and **not** a detached classroom with rigid pre-made tracks.

---

## 🔄 Official Pivot

Earlier versions of Scaffold (`v0.2.0` skill tracks/`TODO(scaffold)` drills and `v0.1.0-harness` Python CLI) focused on forcing manual syntax typing and pre-built systems curricula. We have retired that approach in [ADR-009](docs/adr/ADR-009-understanding-layer-pivot.md) to address what actually breaks when people build software with coding agents today:

- **Cognitive Surrender & Triple Debt:** AI coder and reviewer agents already handle syntax and mechanical generation. Passive autopilot creates *technical debt* in code, *cognitive debt* in human understanding, and *intent debt* in missing goals, constraints, and rationale.
- **The Intent Gap:** Thin or ambiguous prompts (e.g., asking to *"add a button that lights up a bulb"* when four bulbs exist) cause fast agents to silently guess assumptions and ship technically valid code that misses what you actually meant.
- **The Literacy vs. Delegation Paradox & Inverted Pyramid:** Builders don't need years of hand-typing syntax before creating real software, yet they hit system design, security, APIs, CI/CD, and DevOps on **Day 1**—and still need causal, human-scale visibility into how the pieces connect.

---

## 🧭 Five Non-Negotiable Principles

Everything we build in Scaffold is judged against five non-negotiable principles (see [docs/PRINCIPLES.md](docs/PRINCIPLES.md) for the full breakdown and research backing):

1. **Offload the Typing, Never the Accountability** *(Current Focus — Building First)*  
   Let AI handle mechanical typing, syntax, and repetitive edits (cognitive offloading), while the human keeps ownership of what is being built, why trade-offs were chosen, and whether the software actually behaves right (accountability).
2. **Surface Missing Intent Before Velocity Hides It**  
   Catch ambiguities, unstated assumptions, and unclear boundaries *before* fast code generation locks them into the codebase.
3. **Keep the Wiring Visible at Human Scale**  
   Make how parts of the system connect—data flow, state changes, permissions, and failure paths—clear at a human-readable scale instead of forcing line-by-line syntax audits.
4. **Teach the Inverted Pyramid Through Real Collisions, Never Jargon**  
   Introduce system design, security vulnerabilities, CI/CD, and DevOps early—when real projects actually hit them—using plain cause-and-effect explanations.
5. **Pass the "2x Smarter Model" Test Without Killing Momentum**  
   Remain valuable even as AI models become dramatically stronger, while staying light enough that it does not slow down everyday building.

**Build order:** We are designing and implementing these principles **one by one**, starting with **Principle #1**.

---

## 📚 Research Foundations

Scaffold's pivot is grounded in recent software engineering, AI skill-formation, and computing education research:

- **Margaret-Anne Storey (2026)** — *From Technical Debt to Cognitive and Intent Debt* (`arXiv:2603.22106`)
- **Judy Hanwen Shen & Alex Tamkin / Anthropic (2026)** — *How AI Impacts Skill Formation* (`arXiv:2601.20245`)
- **Cognitive Offloading and the Speedup Illusion** (`arXiv:2605.23177`)
- **Cognitive Debt in the GenAI Era – Listening to Practitioners' Voices** (`arXiv:2610.37888`)
- **Chandra Maddila, Nachi Nagappan, Peter C. Rigby et al. / Meta (2026)** — *From Code Review to Code Critique: Intent, Drift, and Spotlight for AI-Generated Diffs at Scale* (`arXiv:2607.29516`)
- **Kathi Fisler, Shriram Krishnamurthi & Michael Littman (CACM, 2026)** — *Teaching Novice Computing and Programming in the Agentic AI Era*
- **Additional Foundations:** *Prompt Problems* (`arXiv:2311.05943`), *Spytial* (PACMPL 2026), Peter Naur (*Programming as Theory Building*), Carsten Schulte (*Block Model*), GitClear (2026), Leo Porter & Daniel Zingaro.

---

## 🌿 Worktree & Branch Management

Scaffold includes built-in git worktree management to keep feature development isolated in `.worktrees/`:

```bash
# List all active worktrees and status
npm run worktree:list

# Create an isolated worktree and branch
npm run worktree:add my-feature

# Remove a worktree safely after merging
npm run worktree:remove my-feature
```

## 🛡️ Branch Protection & CI

- **GitHub Branch Protection:** Direct pushes and force pushes to `main` are disabled on GitHub. All merges go through Pull Requests.
- **Continuous Integration:** GitHub Actions (`.github/workflows/ci.yml`) runs syntax and contract tests on Node 18, 20, and 22 across PRs.
- **Local Pre-Commit & Pre-Push Hooks:** Git hooks in `.githooks/` block direct commits/pushes to `main` locally and run `npm run check` before commits (`npm run prepare` to configure).

## 📂 Project Resources

- [Roadmap (Principle #1 → #5 sequence)](ROADMAP.md)
- [Mission & Five Non-Negotiable Principles](docs/PRINCIPLES.md)
- [ADR-009: Pivot to the Understanding Layer](docs/adr/ADR-009-understanding-layer-pivot.md)
- [Skill manifest](skills/scaffold/SKILL.md)
- [Understanding-layer guardrails](skills/scaffold/assets/rules/scaffold-guardrails.md)
- [Compatibility matrix](docs/compatibility.md)

## 📦 Archived Previous Approaches

- **`v0.2.0` (Track & `TODO(scaffold)` skill):** Preserved at git tag [`v0.2.0`](https://github.com/mo-farooq/Scaffold.ai/releases/tag/v0.2.0).
- **`v0.1.0-harness` (Python/Textual CLI harness):** Preserved on branch [`archive/cli-harness`](https://github.com/mo-farooq/Scaffold.ai/tree/archive/cli-harness) and tag [`v0.1.0-harness`](https://github.com/mo-farooq/Scaffold.ai/releases/tag/v0.1.0-harness).

## 📄 License

MIT © [Mohammad Farooq](https://github.com/mo-farooq)
