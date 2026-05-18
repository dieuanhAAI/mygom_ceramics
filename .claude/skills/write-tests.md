---
name: Write tests
description: Write targeted, deterministic tests and run them efficiently.
---

## Skill: Write tests (fast, reliable, targeted)

### Goal

Add tests that are easy to understand, deterministic, and catch regressions.

### When to use

- Bug fix: write a failing test first, then fix
- New feature: add coverage for the main behavior + key edge cases
- Refactor: add characterization tests before changing internals

### Test strategy

- **Unit tests** for pure logic (fastest, most stable)
- **Integration tests** for module boundaries (I/O, event bus, agents)
- **End-to-end tests** sparingly (slowest, flakiest)

### Design guidelines

- **Arrange / Act / Assert** structure
- **One reason to fail** per test
- **Deterministic**: freeze time, seed randomness, avoid real network
- **Minimal fixtures**: create the smallest object that proves the behavior

### Python (typical defaults)

Assume `pytest` unless the project uses a different runner.

```bash
# run all tests
uv run pytest

# run one file
uv run pytest path/to/test_file.py

# run one test
uv run pytest -k test_name_substring
```

### Mocking guidelines

- Prefer dependency injection when possible
- Mock at the boundary (HTTP client, filesystem, subprocess), not deep internals
- Assert on **outputs and side effects**, not implementation details

### Flake avoidance

- No real sleeps; use time mocking or polling with tight bounds
- Avoid depending on test execution order
- Use temporary directories/fixtures for filesystem tests

### Test plan

- New tests fail before the fix (for bug fixes)
- Full suite passes locally (`uv run pytest`)
- If you add new dependencies, update `pyproject.toml` accordingly
