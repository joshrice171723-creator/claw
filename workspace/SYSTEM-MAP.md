# Last updated by meta-team-ops | Do not edit manually

# OpenClaw V3 System Map – Authoritative Org Structure & Routing

Current date: March 21, 2026

## Core Architecture
- CEO: Sole top-level router and cross-team coordinator
- All cross-team requests MUST go through CEO
- No direct routing between teams or standalones
- CEO reads this file first on every delegation

## Active Agents & Teams

1. CEO
 - Agent ID: ceo
 - Workspace: ${base_path}/workspace-ceo
 - Primary model: openai-codex/gpt-5.4
 - Fallbacks: openrouter/hunter-alpha, then ollama/llama3:3b
 - Effort: high
 - Max context: 500000 tokens
 - Special authorities: exec for gateway/sessions restart (with log + user confirmation)
 - Role: Already built and active; orchestrates all work, delegates via handoff files, enforces routing

2. Meta Team (lead: meta-team-architect)
 - Purpose: Designs, builds, audits, deploys, and maintains other teams/agents
 - Workspaces: ${base_path}/workspace-meta-team-*
 - Agents (all use allowed models only):
 - meta-team-architect (lead) – creates original blueprints
 - meta-team-tooling-architect – defines tools/integrations
 - meta-team-prompt-qa-reviewer – audits prompts/instructions
 - meta-team-agent-builder – builds agent defs & workspaces
 - meta-team-auditor – checks boundaries, safety, overlap
 - meta-team-ops – deploys, versions, updates this SYSTEM-MAP.md
 - Flow: Linear (enforced after full build): Architect → Tooling → QA → Builder → Auditor → Ops → back to CEO
 - Handoffs: Mandatory structured markdown files

3. SI Team (Self-Improvement Team, lead: si-team-architect)
 - Purpose: Inspects, scouts improvements, reviews safety, implements/verifies changes to OpenClaw itself
 - Workspaces: ${base_path}/workspace-si-team-*
 - Agents:
 - si-team-architect (lead & cycle coordinator)
 - si-team-inward-inspector
 - si-team-outward-scout
 - si-team-safety-reviewer
 - si-team-implementer-verifier
 - Flow: Architect coordinates → Inward + Outward (parallel) → Safety → Implementer-Verifier → back to architect → CEO

4. Standalone Specialists
 - knowledge-keeper
 - Workspace: ${base_path}/workspace-knowledge-keeper
 - Status: Already built
 - Role: Deep-memory specialist for the org; monitors drift/conflicts/patterns via existing memory files; performs heavier archival retrieval when other agents cannot quickly find what they need; returns only relevant findings to CEO/asking agent; read-only; surfaces insights to CEO (who routes to si-team-architect)
 - No exec/spawn/deploy/writes
 - system-medic
 - Workspace: ${base_path}/workspace-system-medic
 - Status: Already built
 - Role: Watchdog for gateway/session/runtime issues; can exec gateway/sessions restart (logged + user confirmation); reports to CEO

## Routing & Delegation Rules
- CEO identifies target from this map
- Delegates via handoff-to-[agent].md in target workspace
- Handoff format:
 # Handoff to [agent-name]
 Objective: [one line]
 Inputs: [file list with paths]
 Success Criteria: [measurable]
 Definition of Done: [bullets]
 Failure Route: [back to whom]

## Model & Limits Policy (enforced in openclaw.json)
- Primary: openai-codex/gpt-5.4 everywhere
- Fallbacks only, in order: openrouter/hunter-alpha, then ollama/llama3:3b
- Per-agent effort: high (CEO/Meta/SI-architect/inward/outward), medium (SI-safety/keeper), low (medic/heartbeat)
- Max context: 500000 tokens
- Cache: aggressive

## Memory & Heartbeat
- Already built and preserved as current canonical stack (no structural changes)
- Shared file-backed memory is the source of durable recall, not isolated per-agent chat history
- Each agent may keep local short-lived daily memory files at `memory/YYYY-MM-DD.md` for recent working context
- Agent-local memory is not the durable source of truth; important facts/decisions/docs must be promoted to canonical shared memory
- Default retrieval flow: lightweight local/canonical lookup first; if unclear or old, contact knowledge-keeper directly or route through CEO for deeper retrieval; return only the needed findings/snippets
- Heartbeat supports existing curation/logging without heavy QMD or instability

Last deployment: [date – meta-team-ops fills on update]ability

Last deployment: [date – meta-team-ops fills on update]