# Scaffold Roadmap

> **Build Order:** One principle at a time, starting with **Principle #1**.  
> **Rule:** This roadmap defines **what** we are tackling and **in what order**—not premature "how-to" features. Exact implementation details for each principle are intentionally **undecided** until we reach and design that stage.

---

## How We Will Implement These Principles

1. **Sequential, one principle at a time:** We do not build all five principles at once. Each principle gets designed, implemented, and validated before moving to the next.
2. **Define the behavioral contract before code/UX:** For each principle, we first confirm what breaks when it is violated and what success looks like in real agent-assisted building—then decide *how* to implement it in code and workflow.
3. **Principle #5 is a continuous gate:** Every design choice for Principles #1–#4 must pass the *"2x smarter model"* test and stay lightweight enough not to slow down everyday building.
4. **No locked-in "how-to" assumptions yet:** No CLI commands, UI widgets, or file formats are pre-committed here until each principle's design is explicitly decided.

---

## Planned Sequence (Principles #1 → #5)

### Stage 0 — Official Pivot Baseline *(Complete)*
- **Status:** Done ([ADR-009](docs/adr/ADR-009-understanding-layer-pivot.md), [docs/PRINCIPLES.md](docs/PRINCIPLES.md))
- **Outcome:** Retired hand-coding drills (`TODO(scaffold)`), Mentor/Hardcore modes, and rigid pre-made tracks; anchored the repo on Scaffold's mission as an **understanding layer** and the five non-negotiable principles.

### Stage 1 — Principle #1: Offload the Typing, Never the Accountability *(Current Focus)*
- **Status:** Up next — exact implementation (**how**) not yet decided.
- **What it must achieve:** Let AI handle mechanical typing, syntax, and repetitive edits (**cognitive offloading**) while keeping the human builder accountable for what is built, why trade-offs were chosen, and whether the software actually behaves right (preventing **cognitive surrender**).
- **Non-negotiable boundary:** Never revert to forced manual typing drills or passive rubber-stamping.

### Stage 2 — Principle #2: Surface Missing Intent Before Velocity Hides It
- **Status:** Queued after Principle #1 — exact implementation (**how**) not yet decided.
- **What it must achieve:** Catch ambiguities, unstated assumptions, and unclear scope/failure boundaries *before* fast code generation locks them into the codebase.

### Stage 3 — Principle #3: Keep the Wiring Visible at Human Scale
- **Status:** Queued after Principle #2 — exact implementation (**how**) not yet decided.
- **What it must achieve:** Make data flow, state changes, permissions, and failure paths clear at a human-readable scale so builders hold a real mental model without auditing raw code line-by-line.

### Stage 4 — Principle #4: Teach the Inverted Pyramid Through Real Collisions, Never Jargon
- **Status:** Queued after Principle #3 — exact implementation (**how**) not yet decided.
- **What it must achieve:** Introduce system design, security vulnerabilities, APIs, CI/CD, and DevOps early—when real project work hits them—using plain cause-and-effect explanations rather than textbook jargon.

### Stage 5 — Principle #5: Pass the "2x Smarter Model" Test Without Killing Momentum
- **Status:** Continuous gate across Stages 1–4 + final pass.
- **What it must achieve:** Ensure every mechanism remains valuable as models get dramatically stronger, while staying light enough that builders keep it on during everyday work.
