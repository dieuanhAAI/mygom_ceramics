---
name: PM prompt tuning
description: Playbook for the PM to iteratively improve downstream agent prompts and dispatch instructions.
---

## Skill: PM prompt tuning (auto-tune other agents’ prompts)

### Goal

Enable the PM agent to iteratively improve downstream agent performance by adjusting:

- **dispatch instructions** the PM sends via `dispatch_to_agent`
- **agent system prompts** (e.g. `.claude/agents/*.md`)
- **handoff context** passed between agents

…while keeping changes safe, testable, and reversible.

### When to use

- An agent repeatedly returns low-quality output (too verbose, misses constraints, wrong format)
- QA finds the same class of bug repeatedly (missing tests, poor edge-case handling)
- DevOps/Developer tool usage is inconsistent (wrong commands, unsafe git ops)

### What the PM can control today (in this repo)

- **Dispatch instruction text**: `dispatch_to_agent.instruction` in `PMAgent` loop.
- **Context payload**: `dispatch_to_agent.context` merged into accumulated context.
- **Agent prompts**: each agent’s instruction file (see `.claude/agents/`).

### Principles (guardrails)

- **Change one thing at a time**: isolate cause/effect.
- **Prefer instruction tuning before system prompt edits**: cheaper and lower-risk.
- **Keep diffs small**: prompts regress easily when rewritten wholesale.
- **Define success metrics up front**: concrete acceptance checks, not “feels better”.
- **Never weaken safety policies**: especially for git and secrets handling.

### Tuning loop (repeat until stable)

#### 1) Collect failures and define a target

For the last 3–10 tasks (or a representative sample), summarize:

- **Observed failure**: what went wrong (quote exact output snippets)
- **Expected behavior**: what “good” looks like
- **Constraint violated**: format, tools, safety, completeness, time

Pick **one target metric** (examples):

- Developer uses correct commands and succeeds in one pass
- QA always adds/updates tests for bug fixes
- DevOps escalates only when necessary and includes remediation steps
- Agent outputs match required schema/format

#### 2) Decide where to tune (lowest risk first)

Order of operations:

1. **Improve dispatch instruction** (add crisp output format + test plan requirements)
2. **Improve context handoff** (add missing spec fields, constraints, or prior results)
3. **Update agent system prompt** (only if (1) and (2) can’t fix the issue)

#### 3) Draft a minimal change

Common high-leverage edits:

- **Add explicit output contract** (bullets, required sections, forbidden items)
- **Add “stop conditions”** (don’t ask user, proceed with best assumptions, verify)
- **Tool usage constraints** (e.g., “use `uv run pytest`”, “don’t force-push”)
- **Repo conventions** (paths, commands from `CLAUDE.md`)

Keep additions short and specific; avoid long “style” prose.

#### 4) A/B verify locally

Run the same representative task twice:

- **Baseline**: current prompts/instructions
- **Variant**: apply the small tuning change

Compare against the metric. If improvement is unclear, revert and try a different small change.

#### 5) Roll forward safely

If the variant is better:

- apply change to the narrowest scope that fixes it (instruction → context → system prompt)
- add a short “why” note in the prompt text only if it prevents future regressions
- ensure no other agent got worse on the same task class

### Dispatch instruction template (recommended)

When the PM dispatches, the instruction should include:

- **Objective**: one sentence
- **Constraints**: repo conventions, safety limits, output format
- **Inputs**: include relevant context keys (e.g. `spec`, `dev_output`, alerts)
- **Definition of done**: tests run, artifacts produced, summary required

Example pattern (PM-side, not code):

- Objective: “Fix failing tests in X”
- Constraints: “Use `uv run pytest`, keep diff minimal, no git history rewrites”
- Output: “Return: summary + files changed + test command + result”

### System prompt tuning guidelines (agent-side)

If you must edit agent `system_prompt`:

- Prefer **adding 2–6 lines** that enforce a missing constraint
- Avoid reordering or rewriting existing instructions unless necessary
- Keep “must/never” rules explicit
- Don’t introduce repo-incorrect commands (this repo prefers `uv`)

### Suggested “tuning targets” by agent

- **BA**: enforce spec shape (acceptance criteria, edge cases, non-goals)
- **Developer**: enforce tool selection + tests, avoid asking user to confirm
- **QA**: enforce minimal repro, targeted test selection, crisp bug reports
- **DevOps**: enforce safe remediation steps + escalation criteria

### Rollback plan

If output quality regresses:

- revert the last prompt change
- keep a short note of what failed (so it isn’t retried blindly)
- try tuning dispatch instructions instead of system prompts
