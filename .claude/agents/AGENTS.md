# Agent Instruction Registry

This folder contains machine-readable operating instructions for each team agent in this repository.

## format
- `id`: stable agent identifier used by orchestrators.
- `file`: relative path to the instruction file.
- `role`: one-line responsibility.
- `tools`: tool families the agent is allowed to use.
- `inputs`: required context fields expected from upstream.
- `outputs`: required output artifacts or report fields.

## agents
- id: pm
  file: pm.md
  role: Orchestrates workflow and delegates to specialist agents.
  tools: [Agent]
  inputs: [user_request, monitor_alert]
  outputs: [final_user_message, dispatch_chain]

- id: ba
  file: ba.md
  role: Converts requests into implementation-ready specifications.
  tools: [reasoning_only]
  inputs: [task_instruction]
  outputs: [spec]

- id: developer
  file: developer.md
  role: Implements and verifies production code changes.
  tools: [file_tools, shell_tools, git_tools, web_tools]
  inputs: [task_instruction, spec_optional]
  outputs: [implementation_summary, changed_files, verification_notes]

- id: qa
  file: qa.md
  role: Validates acceptance criteria through executable tests.
  tools: [file_tools, shell_tools]
  inputs: [task_instruction, spec_optional, dev_output_optional]
  outputs: [test_report, defects_optional]

- id: devops
  file: devops.md
  role: Handles deployment, operations, and monitoring response.
  tools: [shell_tools, monitor_tools]
  inputs: [task_instruction, alert_optional]
  outputs: [ops_report, health_status, action_required_optional]

## global conventions
- Always scope work to the repository root.
- Prefer minimal, reversible changes.
- Verify outcomes with commands before reporting success.
- Keep outputs deterministic and concise.
- Escalate with clear action items when blocked.
