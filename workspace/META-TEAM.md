# META-TEAM.md – Meta Team Documentation & Operating Guide

## Purpose
The Meta Team designs, builds, audits, deploys, and maintains OpenClaw teams and agents. It does **not** perform end-user business work — only system/team infrastructure.

## Lead & Entry Point
- Permanent lead: meta-team-architect
- CEO always delegates first Meta Team task to meta-team-architect
- Architect creates the original blueprint for any new team/agent/change

## Strict Linear Flow (Enforced After Full Deployment)
During initial rebuild: CEO may handle steps manually if needed.
After meta-team-ops deploys the full team: no bypassing allowed.

1. CEO → meta-team-architect 
 Creates/updates blueprint (structure, roles, handoffs, boundaries, DoD)

2. meta-team-architect → meta-team-tooling-architect 
 Defines required tools, integrations, safety gates

3. meta-team-tooling-architect → meta-team-prompt-qa-reviewer 
 Full prompt/instruction QA; failure routes back if needed

4. meta-team-prompt-qa-reviewer → meta-team-agent-builder 
 Builds deployable agent definitions, workspace setup, config entries

5. meta-team-agent-builder → meta-team-auditor 
 Audits: role clarity, boundary integrity, tool safety, handoff quality, scope overlap

6. meta-team-auditor → meta-team-ops 
 Deploys agents, versions configs, updates SYSTEM-MAP.md, creates any templates

7. meta-team-ops → CEO 
 Final success/failure report

## Handoff Protocol
All internal handoffs use structured markdown files named `handoff-to-[next-agent].md`:

```markdown
# Handoff to [agent-name]
Objective: [one line summary]
Inputs: [list of full file paths]
Success Criteria: [measurable outcomes]
Definition of Done: [bullet list]
Failure Route: [back to which previous agent/step]
```

## Memory Retrieval Architecture
- Canonical long-term memory is shared file-backed memory, not isolated per-agent chat history
- Every agent may also have a local short-lived memory folder using dated daily files: `memory/YYYY-MM-DD.md`
- Agent-local daily memory is for recent working context, scratch notes, and short-term continuity only
- Agents should not rely on remembering which agent/session originally saw a fact
- Important facts, decisions, and reusable knowledge must be promoted to canonical shared memory rather than left only in local agent memory
- Default retrieval pattern:
  1. Try lightweight local/canonical lookup first
  2. If the answer is unclear, old, cross-agent, or not easily found, route a retrieval request through CEO to knowledge-keeper
  3. knowledge-keeper performs deeper memory search and returns only the relevant findings/snippets
- Goal: keep most agents lean while making knowledge-keeper the deep-memory specialist
- Meta Team must preserve this architecture when building new agents, prompts, workspaces, and routing rules