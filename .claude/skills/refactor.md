---
name: Refactor
description: Perform safe, incremental refactors with tests and small diffs.
---

## Skill: Refactor (safe, incremental)

### Goal

Improve structure without breaking behavior, keeping diffs small and reversible.

### When to use

- Simplifying a module before adding features
- Removing duplication across agents/tools
- Improving type safety and interfaces

### Guardrails

- Add/ensure tests first (characterization if needed).
- Keep each change mechanically small:
  - rename only
  - move only
  - extract function only
  - behavior change only
- Run tests after each step.

### Common refactor steps

- **Extract boundaries**: pure functions, thin adapters around I/O.
- **Introduce types** (dataclasses / protocols) for message shapes.
- **Consolidate duplication** into shared utilities.
- **Delete dead code** only after confirming it’s unused (search + tests).

### Safety checklist

- Public APIs unchanged (or clearly versioned)
- All call sites updated
- No circular imports introduced
- Tests cover the critical path

### Test plan

- run targeted tests during refactor
- run full suite at the end
