# Scaffold Mission & Five Non-Negotiable Principles

**Scaffold** is an **understanding layer** sitting between the human builder and coding agents during everyday real-world building—not a syntax trainer, not a replacement for code-reviewer agents, and not a detached classroom.

These five principles act as Scaffold's north star. They define **what** Scaffold exists to protect and **why**, without locking us into premature "how-to" features before each principle is designed and built one by one.

---

## Why Scaffold Pivoted

Earlier versions of Scaffold focused on forcing manual syntax typing (`TODO(scaffold)` stubs), classroom-quizmaster patterns, and rigid pre-made tracks (`redis`, `git`, `http`, `sqlite`, `docker`). That approach solved the wrong problem:

1. **AI coder and reviewer agents already handle syntax and mechanical generation.** Typing boilerplate by hand creates artificial friction rather than real engineering judgment.
2. **Passive delegation creates Cognitive Surrender and Triple Debt.** When an agent runs on autopilot, humans accumulate **technical debt** in code, **cognitive debt** in human understanding, and **intent debt** in missing or stale goals, constraints, and rationale.
3. **The real failure mode is the Intent Gap.** Thin or ambiguous prompts (such as asking an agent to *"add a button that lights up a bulb"* when four bulbs exist) let fast agents silently guess requirements and ship technically valid code that misses what the builder actually wanted. Automated code reviewers often miss this too because the gap is in *intent*, not *syntax*.
4. **The Literacy vs. Delegation Paradox.** Builders do not need years of hand-typing syntax before creating real software, yet they still need enough structural and causal understanding—data flow, state, failure modes, constraints, trade-offs, and under-the-hood mechanics—to spot where intent and reality diverge rather than blindly rubber-stamping output or freezing on a blank canvas.
5. **The Learning Pyramid Is Inverted.** Traditional education puts syntax first and treats system design, security, CI/CD, and DevOps as advanced topics. Builders working with AI hit deployment, environment secrets, APIs, data boundaries, and security risks on **Day 1**.

---

## The Five Non-Negotiable Design Principles

We are implementing these principles **one by one**, starting with **Principle #1**.

### 1. Offload the Typing, Never the Accountability

- **What it means:** Let AI handle mechanical typing, syntax, and repetitive edits (**cognitive offloading**), while the human keeps ownership of what is being built, why trade-offs were chosen, and whether the software actually behaves right (**accountability**).
- **Why we added it:**
  - Forcing manual syntax typing or acting like a strict classroom quizmaster fights how modern software gets written and creates pointless friction.
  - At the opposite extreme, letting an AI agent run on autopilot leads to **cognitive surrender** (Storey, `arXiv:2603.22106`) and weaker skill formation when interaction becomes passive delegation (Anthropic, `arXiv:2601.20245`).
  - Even when a coder agent writes code and a reviewer agent checks it, responsibility for the system still sits with the human builder.
- **What happens if violated:** The builder either wastes time hand-typing mechanical code or rubber-stamps agent output they cannot defend or own.

### 2. Surface Missing Intent Before Velocity Hides It

- **What it means:** Catch ambiguities, unstated assumptions, and unclear boundaries *before* fast code generation locks them into the codebase.
- **Why we added it:**
  - In the four-bulb example (*"add a button that lights up a bulb"* when four bulbs exist), an AI can cleanly wire one bulb while missing what the builder actually wanted. Code-reviewer agents miss this because the code looks fine—the gap is in intent, not syntax.
  - Research on intent debt (`arXiv:2603.22106`, `arXiv:2610.37888`), Prompt Problems (`arXiv:2311.05943`), and intent drift in AI-generated diffs (`arXiv:2607.29516`) shows that speed magnifies ambiguity: the faster an agent generates code, the faster it can build the wrong thing with high confidence.
- **What happens if violated:** The agent silently guesses missing requirements, error behavior, or scope limits, and the builder only discovers the mismatch after the codebase has already grown around a wrong assumption.

### 3. Keep the Wiring Visible at Human Scale

- **What it means:** Make how parts of the system connect—data flow, state changes, permissions, and failure paths—clear at a human-readable scale, instead of forcing builders to audit raw code line-by-line or losing track of how the pieces fit together.
- **Why we added it:**
  - When only one bulb lights up out of four, the builder needs to see the wiring—whether the connection only reaches one bulb, gets blocked along the way, or ignores the others—without getting lost in hundreds of lines of syntax.
  - Builders face a literacy vs. delegation paradox: they do not need to write syntax from scratch, yet they still need enough structural and causal understanding to spot where intent and reality diverge.
  - Cognitive debt (`arXiv:2603.22106`), Peter Naur's theory-building view of programming, Carsten Schulte's Block Model, and spatial/visual state inspection research (Spytial, PACMPL 2026) all point to the same truth: understanding depends on holding a mental model of relationships and state, not just staring at raw lines of text.
- **What happens if violated:** The system becomes a black box of generated files where the builder cannot tell where a connection broke or why something behaves differently than expected.

### 4. Teach the Inverted Pyramid Through Real Collisions, Never Jargon

- **What it means:** Introduce system design, security vulnerabilities, CI/CD, and DevOps early—when real projects actually hit them—using plain cause-and-effect explanations rather than heavy textbook jargon or years of prerequisites.
- **Why we added it:**
  - Traditional learning puts syntax first and treats system design, security, and DevOps as late or advanced topics. Someone building with AI hits deployment, environment secrets, APIs, data boundaries, and security risks on Day 1.
  - Research by Kathi Fisler, Shriram Krishnamurthi, and Michael Littman (CACM 2026) and AI-first introductory computing work (Leo Porter and Daniel Zingaro) argues for shifting early computing toward software-engineering thinking, specification, and real system behavior.
  - At the same time, dumping dense jargon before a builder sees a real cause-and-effect consequence only creates confusion.
- **What happens if violated:** Builders either ship insecure, fragile software without knowing what risks they introduced, or get buried in abstract terminology before seeing why a concept matters in their own project.

### 5. Pass the "2x Smarter Model" Test Without Killing Momentum

- **What it means:** Every design choice must remain valuable even as AI models become dramatically stronger, while staying light enough that it does not slow down everyday building.
- **Why we added it:**
  - Models already rarely make basic syntax errors, and next year's models will be even sharper at code generation and automated review. Any skill built around "catching AI syntax mistakes" or "working around today's weak models" will age poorly.
  - Meanwhile, research on cognitive offloading and the speedup illusion (`arXiv:2605.23177`) and maintainability trends (GitClear 2026) shows that frictionless speed can hide growing complexity or overreliance—yet if a tool nags on every tiny edit, people turn it off.
- **What happens if violated:** Either the tool becomes obsolete as models improve, or it feels like heavy homework on small edits and gets abandoned in everyday use.

---

## How These Five Work Together

- **#1 and #2** govern **ownership and intent** before and during generation.
- **#3 and #4** govern **comprehension and real-world engineering depth** as the system takes shape.
- **#5** keeps the whole system **future-proof and usable** in real day-to-day work.

---

## Research Foundations

- **Margaret-Anne Storey (2026)** — *From Technical Debt to Cognitive and Intent Debt* (`arXiv:2603.22106`): Introduces the Triple Debt Model (technical debt in code, cognitive debt in human understanding, and intent debt in missing/stale goals, constraints, and rationale) and contrasts cognitive offloading with cognitive surrender.
- **Judy Hanwen Shen & Alex Tamkin / Anthropic (2026)** — *How AI Impacts Skill Formation* (`arXiv:2601.20245`): Studies how AI use affects skill acquisition (conceptual understanding, code reading, debugging) and shows that passive delegation can undermine learning unless interaction patterns stay cognitively engaged.
- **Cognitive Offloading and the Speedup Illusion** (`arXiv:2605.23177`): Highlights how perceived effort drops and speedup illusions can distort self-assessment and overreliance.
- **Cognitive Debt in the GenAI Era – Listening to Practitioners' Voices** (`arXiv:2610.37888`): Examines practitioner experiences around verification debt and intent debt.
- **Chandra Maddila, Nachi Nagappan, Peter C. Rigby et al. / Meta (2026)** — *From Code Review to Code Critique: Intent, Drift, and Spotlight for AI-Generated Diffs at Scale* (`arXiv:2607.29516`): Tracks intent drift between developer intent and AI-generated diffs alongside a "Forest" vs. "Trees" view.
- **Kathi Fisler, Shriram Krishnamurthi & Michael Littman (CACM, 2026)** — *Teaching Novice Computing and Programming in the Agentic AI Era*: Uses the "flaky compiler" metaphor and argues for shifting early computing toward specification and responsibility in software engineering.
- **Additional Foundations & Researchers:** *Prompt Problems* (`arXiv:2311.05943` by Denny, Leinonen, Prather et al.), *Spytial* (PACMPL 2026 by Prasad, Krishnamurthi et al.) for visual value/state inspection, Peter Naur's *Programming as Theory Building*, Carsten Schulte's *Block Model*, GitClear's 2026 maintainability findings, and Leo Porter and Daniel Zingaro.
