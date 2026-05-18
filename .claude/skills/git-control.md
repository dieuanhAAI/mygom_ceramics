---
name: Git control
description: Safe git workflows for branching, commits, rebases, and PR hygiene.
---

## Skill: Git control (safe workflows)

### Goal

Keep changes reviewable, history clean, and operations safe.

### When to use

- Starting work on a new task
- Cleaning up a branch before opening a PR
- Fixing conflicts or re-aligning with `main`

### Defaults (safe)

- Prefer **new branches** per task.
- Prefer **small commits** with clear intent.
- Avoid rewriting published history unless explicitly required.

### Branch workflow

- **Create branch**

```bash
git status
git checkout -b <topic-branch>
```

- **Stay up to date**

```bash
git fetch origin
git rebase origin/main
```

If rebase is risky (shared branch), use merge:

```bash
git merge origin/main
```

### Commit hygiene

- **Inspect before commit**

```bash
git diff
git diff --staged
```

- **Stage intentionally**

```bash
git add -p
```

- **Write messages that explain “why”**
  - Good: “fix monitor loop to stop on cancellation”
  - Avoid: “updates”, “changes”, “wip”

### Handling conflicts

- Re-run tests after conflict resolution
- Prefer resolving by:
  - keeping the newer API shape
  - updating call sites to match (don’t duplicate behavior)

### Undoing safely

- **Unstage**

```bash
git restore --staged <path>
```

- **Discard local changes (careful)**

```bash
git restore <path>
```

- **Revert a bad commit (safe for published history)**

```bash
git revert <sha>
```

### PR checklist

- Branch is based on latest `main`
- Diffs are small, focused, and well named
- Tests pass locally
- No secrets committed (check `.env`, tokens, credentials)
