# Step 2 – Core Config and Live Standalone Agents Alignment

Status: Complete, pending main approval for Step 3
Date: 2026-03-21
Owner: ceo

## Scope
Aligned core configuration and live standalone agents (ceo, knowledge-keeper, system-medic, main) with target policy while preserving non-target legacy state (system-medic-bootstrap) as out-of-scope per revised plan.

## Changes Made

### 1. `/home/joshr/.openclaw/openclaw.json`
- Added `"base_path": "/home/joshr/.openclaw"` as required by blueprint.
- Changed the second fallback model from `ollama/llama3:latest` to `ollama/llama3:3b` under `agents.defaults.model.fallbacks`.

### 2. Per-agent model files for `ceo`, `knowledge-keeper`, `system-medic`, `main`
- Overhauled each to contain exactly the three allowed providers/models:
  - `openai-codex/gpt-5.4` (primary)
  - `openrouter/hunter-alpha` (first fallback)
  - `ollama/llama3:3b` (second fallback)
- Removed all extra model entries such as `auto`, `openrouter/healer-alpha`, `llama3:latest`, etc.
- Ensured each provider's `models` array contains only the specified model.

## Touched Files
- `/home/joshr/.openclaw/openclaw.json`
- `/home/joshr/.openclaw/agents/ceo/agent/models.json`
- `/home/joshr/.openclaw/agents/knowledge-keeper/agent/models.json`
- `/home/joshr/.openclaw/agents/system-medic/agent/models.json`
- `/home/joshr/.openclaw/agents/main/agent/models.json`

## Validations Run
- Verified JSON syntax of changed files with `python3 -m json.tool`.
- Checked that `openclaw.json` now contains `base_path`.
- Verified each agent's `models.json` contains exactly three models with correct IDs.
- Ran `openclaw status` (no errors reported; agents still listed and responsive).
- Quick sanity: `openclaw status --all` still runs.

## Issues/Open Questions
- The `system-medic-bootstrap` agent remains present in live config and workspace as non-target legacy state. Per the revised plan, it is left untouched as it is not currently blocking execution. It should be noted as an out-of-scope leftover/risk.
- No changes were made to memory, heartbeat, or Obsidian/second-brain paths; they remain intact.
- No changes were made to agent workspace core files (AGENTS.md, SOUL.md, etc.) beyond the model files.

## Next Proposed Step
Step 3 — Establish the local short-lived memory pattern without altering canonical shared memory.
