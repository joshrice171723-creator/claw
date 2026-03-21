# Execution Plan – Target Architecture Rebuild

Status: Draft for main approval
Owner: ceo
Date: 2026-03-21

## Goal
Implement the target CEO-over-teams architecture described in:
- `/home/joshr/.openclaw/blueprint-v4.md`
- `/home/joshr/.openclaw/workspace/SYSTEM-MAP.md`
- `/home/joshr/.openclaw/workspace/META-TEAM.md`

without beginning implementation until this plan is approved by `main`.

## Planning Notes from Current State
- Current live agents in `openclaw.json`: `main`, `ceo`, `knowledge-keeper`, `system-medic`, plus `system-medic-bootstrap`.
- Current allowed defaults are close to target, but model identifiers/config still need alignment with the doc set (notably Ollama id consistency and provider pruning in some per-agent model files).
- CEO, knowledge-keeper, and system-medic exist already; Meta Team and SI Team do not yet exist as live agent/workspace definitions.
- Canonical workspace core files exist in `/home/joshr/.openclaw/workspace`.
- Shared/canonical memory directories already exist and must not be structurally changed.

## Ordered Implementation Plan

### Step 1 — Baseline audit and gap map
Create a precise implementation gap report between the target docs and live filesystem/config/runtime state.

Includes:
- inventory active agents, workspaces, agent dirs, and routing-related config
- verify canonical workspace core files and shared memory paths are present
- identify every divergence that must change versus every component that must be preserved exactly
- record any ambiguity or doc contradiction requiring explicit handling during execution

Deliverables:
- baseline audit notes
- implementation gap checklist

Validation:
- `openclaw status`
- filesystem/config inspection only

### Step 2 — Align core config and live standalone agents with target policy
Update core configuration and existing standalone/live agents to match the target architecture docs while preserving memory architecture.

Includes:
- align `/home/joshr/.openclaw/openclaw.json` with target base-path/model/routing policy
- normalize allowed model policy to exactly: `openai-codex/gpt-5.4` primary, `openrouter/hunter-alpha` fallback, `ollama/llama3:3b` final fallback
- align per-agent model files for `ceo`, `knowledge-keeper`, `system-medic`, and any still-relevant active agents
- remove/disable unsupported extra model entries from active per-agent configs where required by target docs
- ensure direct messaging/routing permissions support the target supervision + specialist exceptions
- treat `system-medic-bootstrap` as non-target legacy state unless it directly blocks the rebuild; if non-blocking, leave it untouched and capture it only as an out-of-scope leftover/risk note

Validation:
- config parse sanity
- `openclaw status`
- targeted file review of changed model/config files

### Step 3 — Establish the local short-lived memory pattern without altering canonical shared memory
Implement the local daily-memory pattern for agents in a way that preserves the existing canonical shared memory stack exactly.

Includes:
- define/standardize agent workspace instructions for local `memory/YYYY-MM-DD.md` usage as short-term working context only
- keep canonical shared memory as the durable source of truth
- ensure no structural changes are made to shared memory, Obsidian, second-brain, or retrieval routes
- align existing live agent instructions where needed (`ceo`, `knowledge-keeper`, `system-medic`, and later created agents)

Validation:
- file review of instructions/workspace docs
- confirm canonical memory paths/routes remain unchanged

### Step 4 — Verify retrieval behavior and specialist-routing expectations
Confirm that the retrieval model in prompts/docs/config matches the target architecture before new teams are built.

Includes:
- verify agents default to lightweight local/canonical lookup first
- verify `knowledge-keeper` is positioned as deep-memory specialist for unclear/old/cross-agent retrieval
- verify `ceo` remains sole cross-team router, with direct-contact exception only for `knowledge-keeper` and `system-medic`
- align/repair docs or prompts where routing/retrieval expectations conflict

Validation:
- prompt/doc review
- targeted message/routing sanity checks if needed

### Step 5 — Build Meta Team specifications and workspaces
Create the Meta Team agent definitions, workspace files, and handoff scaffolding in the required order.

Includes:
- create agent dirs and workspaces for:
  - `meta-team-architect`
  - `meta-team-tooling-architect`
  - `meta-team-prompt-qa-reviewer`
  - `meta-team-agent-builder`
  - `meta-team-auditor`
  - `meta-team-ops`
- author role files (`AGENTS.md`, `SOUL.md`, `USER.md`, `IDENTITY.md`, `TOOLS.md`, `HEARTBEAT.md` as appropriate)
- encode the strict linear Meta Team flow and handoff protocol
- preserve CEO’s temporary manual-delegation authority during rebuild until Meta Team is fully deployed

Validation:
- filesystem review of created agent/workspace structure
- config review before registration/deployment

### Step 6 — Deploy and validate Meta Team
Register/enable the Meta Team in live config and verify that the team is functional.

Includes:
- add Meta Team agent definitions to live config as needed
- ensure model policy and effort settings align with target docs
- verify SYSTEM-MAP ownership rule is respected
- perform limited live validation of routing/readiness
- ensure internal validation/review roles remain intact and are not bypassed

Validation:
- `openclaw status`
- live config review
- targeted session/routing checks

### Step 7 — Build SI Team through the restored Meta Team architecture
Create the SI Team agent definitions, workspaces, and handoff flow consistent with the target docs.

Includes:
- create agent dirs and workspaces for:
  - `si-team-architect`
  - `si-team-inward-inspector`
  - `si-team-outward-scout`
  - `si-team-safety-reviewer`
  - `si-team-implementer-verifier`
- encode SI Team flow: architect → inward/outward parallel → safety → implementer-verifier → back to architect → CEO
- align instructions, memory pattern, and model-effort policy for each role

Validation:
- filesystem/config review
- handoff-path review

### Step 8 — Deploy and validate SI Team
Register/enable the SI Team and validate its readiness under CEO routing.

Includes:
- add SI Team to live config as needed
- verify team routing behavior under CEO as sole cross-team router
- verify no direct inter-team routing paths are introduced
- confirm specialist exceptions remain scoped correctly

Validation:
- `openclaw status`
- targeted routing sanity checks
- config review

### Step 9 — Enforce architecture-wide docs, routing, and handoff consistency
Do a cross-system pass to make the docs and live state agree.

Includes:
- reconcile `SYSTEM-MAP.md`, `META-TEAM.md`, workspace role files, and active agent configs
- ensure handoff file naming/protocol is consistent
- ensure only `meta-team-ops` is designated to update `SYSTEM-MAP.md` after deployment
- remove stale contradictions left from the pre-rebuild state

Validation:
- diff review across touched docs/configs
- spot-check delegation instructions

### Step 10 — Final health check and approval package
Run the final verification pass and package the rebuild status for `main`.

Includes:
- use `system-medic` if runtime/session/gateway/config issues appear during validation
- verify the final live set matches the target architecture
- verify memory/heartbeat preservation requirements are satisfied
- verify model policy is enforced everywhere
- summarize changed files, validations, residual risks, and any follow-up items

Validation:
- `openclaw status`
- additional targeted checks as needed
- final system review

## Execution Controls
- No implementation begins before `main` approves this document.
- Steps execute in order.
- Any step-plan revision must be sent to `main` and approved before proceeding.
- After each completed step, report to `main`:
  - completed step
  - what changed
  - touched files
  - validations run
  - issues/open questions
- During delegated execution, active workers will be monitored on a task-appropriate tight cadence until completion or confirmed blocker.
- `system-medic` will be used for runtime, session, gateway, config, environment, or execution issues needing diagnosis/repair.

## Planned Success Condition
The rebuild is complete when:
- live config and active agents match the target CEO-over-teams architecture
- Meta Team is fully built and functional
- SI Team is fully built and functional
- `knowledge-keeper` and `system-medic` are active in their intended standalone roles
- only allowed models/providers are configured as required by the target docs
- canonical shared memory / Obsidian / second-brain / heartbeat architecture remains intact without structural change
- retrieval and routing behavior match the documented expectations
