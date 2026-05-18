---
name: Debugging
description: Systematic triage to reproduce, isolate root cause, and prevent regressions.
---

## Skill: Debugging (systematic triage)

### Goal

Find root cause quickly, confirm with evidence, and fix with a regression test.

### When to use

- Failing tests / CI checks
- Runtime errors, crashes, or hangs
- Performance regressions

### Triage loop

- **Reproduce** locally with the smallest command.
- **Reduce scope**:
  - run a single test or minimal script
  - bisect config flags / inputs
- **Observe**:
  - log the critical variables at the boundary
  - capture stack traces and error messages verbatim
- **Hypothesize** one likely cause, then validate with a tiny experiment.
- **Fix** the cause (not the symptom), then add a regression test.

### Useful commands

```bash
# ensure environment is sane
uv venv .venv && uv pip install -e .

# validate agent config files exist
ls .claude/agents/

# run tests quickly
uv run pytest -q
```

### Common failure modes (Python)

- import path / packaging issues (`pyproject.toml`, editable installs)
- async cancellation / task leaks
- nondeterminism (time, random, concurrency)
- missing optional system deps in CI

### “Stop the bleed” fixes

- revert or guard the breaking change
- feature flag risky behavior
- improve error messages at boundaries so future triage is faster
