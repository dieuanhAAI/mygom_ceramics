---
name: Skills Index
description: Index of available skills and conventions for this repository.
---

## .claude/skills

This folder contains reusable “skill” playbooks for common engineering tasks in this repo.

### Essential skills

- `dockerize.md`: add Dockerfile + compose and make it easy to run.
- `git-control.md`: safe git workflows for branching, commits, PR hygiene.
- `write-tests.md`: add/extend tests, run targeted suites, avoid flake.

### Optional skills

- `debugging.md`: systematic triage of failures and regressions.
- `refactor.md`: safer refactors with small diffs + guardrails.
- `pm-prompt-tuning.md`: PM playbook to iteratively tune other agents’ prompts.

### Conventions used in these skills

- Prefer `uv` and `.venv` (see `CLAUDE.md`).
- Prefer small, reviewable changes with a clear test plan.
- Avoid destructive git operations unless explicitly requested.
