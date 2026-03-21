# Step 1 – Baseline Audit and Gap Map

Status: Complete, pending main approval for Step 2
Date: 2026-03-21
Owner: ceo

## Scope
Baseline audit only. No implementation changes to target architecture were made in this step.

## Sources Compared
- `/home/joshr/.openclaw/blueprint-v4.md`
- `/home/joshr/.openclaw/workspace/SYSTEM-MAP.md`
- `/home/joshr/.openclaw/workspace/META-TEAM.md`
- live filesystem under `/home/joshr/.openclaw`
- live config `/home/joshr/.openclaw/openclaw.json`
- active per-agent model files under `/home/joshr/.openclaw/agents/*/agent/models.json`

## Baseline Inventory

### Live agents currently present in config
- `main`
- `system-medic-bootstrap` (legacy/non-target)
- `ceo`
- `knowledge-keeper`
- `system-medic`

### Live workspaces currently present
- `/home/joshr/.openclaw/workspace`
- `/home/joshr/.openclaw/workspace-ceo`
- `/home/joshr/.openclaw/workspace-knowledge-keeper`
- `/home/joshr/.openclaw/workspace-system-medic`
- `/home/joshr/.openclaw/workspace-system-medic-bootstrap`

### Target teams/agents not yet built live
Meta Team agents missing live:
- `meta-team-architect`
- `meta-team-tooling-architect`
- `meta-team-prompt-qa-reviewer`
- `meta-team-agent-builder`
- `meta-team-auditor`
- `meta-team-ops`

SI Team agents missing live:
- `si-team-architect`
- `si-team-inward-inspector`
- `si-team-outward-scout`
- `si-team-safety-reviewer`
- `si-team-implementer-verifier`

### Canonical workspace core files
Present in `/home/joshr/.openclaw/workspace`:
- `AGENTS.md`
- `SOUL.md`
- `USER.md`
- `IDENTITY.md`
- `TOOLS.md`
- `HEARTBEAT.md`
- `MEMORY.md`
- `SYSTEM-MAP.md`
- `META-TEAM.md`

### Memory-related paths observed
Present:
- canonical/global memory root: `/home/joshr/.openclaw/memory`
- canonical workspace memory: `/home/joshr/.openclaw/workspace/memory`
- canonical workspace second brain: `/home/joshr/.openclaw/workspace/second-brain`
- canonical workspace Obsidian path: `/home/joshr/.openclaw/workspace/obsidian-openclaw`
- local agent memory folders already exist in current agent workspaces

## Gap Map

### A. Architecture shape gaps
1. **Meta Team not yet built live**
   - Docs describe a full 6-agent Meta Team.
   - No corresponding live agent dirs/workspaces/config entries exist yet.

2. **SI Team not yet built live**
   - Docs describe a full 5-agent SI Team.
   - No corresponding live agent dirs/workspaces/config entries exist yet.

3. **Current live org does not yet match target final architecture**
   - Live state is still an interim set: `main`, `ceo`, `knowledge-keeper`, `system-medic`, plus legacy `system-medic-bootstrap`.

### B. Config/model policy gaps
4. **`openclaw.json` lacks the target `base_path` key**
   - Blueprint explicitly requires supported key: `"base_path": "/home/joshr/.openclaw"`.
   - Current file does not include it.

5. **Default fallback model id does not match target docs**
   - Current `openclaw.json` default fallback uses `ollama/llama3:latest`.
   - Target docs specify `ollama/llama3:3b`.

6. **Per-agent model files contain non-target extra model entries**
   - Multiple active agent `models.json` files include:
     - `auto`
     - `openrouter/healer-alpha`
     - `llama3:latest`
   - Target policy allows only:
     - primary `openai-codex/gpt-5.4`
     - fallback `openrouter/hunter-alpha`
     - final fallback `ollama/llama3:3b`

7. **Per-agent model file consistency is uneven**
   - `system-medic` currently lacks Ollama in its model file.
   - `knowledge-keeper` includes the three target providers but still has extra non-target entries and the wrong Ollama id.
   - `ceo` and `main` also contain extra non-target entries and the wrong Ollama id.

8. **Target model-limits policy is documented but not yet visibly encoded as such in live config**
   - Docs require per-agent effort tiers, max context 500000, aggressive cache.
   - Current config partially overlaps via defaults but not yet in the target architecture shape/labeling.

### C. Routing/delegation gaps
9. **Live config agent set does not yet include target Meta/SI routing endpoints**
   - CEO cannot yet delegate to the documented Meta/SI roles because they do not exist live.

10. **Target handoff-file enforcement is documented, not yet built system-wide**
   - The handoff protocol exists in docs but not yet in deployed workspaces for the missing teams.

11. **Docs contain a routing contradiction requiring clarification during later alignment**
   - `blueprint-v4.md` says `knowledge-keeper` and `system-medic` may be contacted directly by any agent as standalone exceptions.
   - `/home/joshr/.openclaw/workspace/SYSTEM-MAP.md` currently says “No direct routing between teams or standalones,” which conflicts with the exception stated later in the same target set.
   - This is a documentation-alignment issue to be corrected in implementation, not a blocker for Step 1.

### D. Memory/heartbeat preservation observations
12. **Memory architecture required by the target appears present and should be preservable without structural change**
   - Canonical memory, second-brain, and Obsidian paths exist.
   - Local workspace memory folders also already exist.
   - This supports the target requirement to preserve structure while standardizing the local short-lived memory usage pattern later.

13. **Historical memory/docs still reference pre-target fallback naming**
   - Existing memory/docs mention `ollama/llama3:latest`.
   - This is expected historical residue, not by itself a blocker, but it means future alignment work must avoid rewriting canonical history unless necessary.

### E. Legacy/non-target observations
14. **`system-medic-bootstrap` exists live as legacy non-target state**
   - It is present in `openclaw.json`, has agent/workspace directories, and should currently be treated as non-target leftover unless it blocks implementation.
   - No evidence in Step 1 that it is currently blocking the rebuild.

15. **There are already unstaged modifications outside this step’s new audit file**
   - Observed modified files include:
     - `/home/joshr/.openclaw/agents/ceo/agent/models.json`
     - `/home/joshr/.openclaw/agents/main/agent/models.json`
     - `/home/joshr/.openclaw/workspace/memory/2026-03-21.md`
     - `/home/joshr/.openclaw/workspace/memory/heartbeat-state.json`
   - These pre-existing dirty-state files should be treated carefully in later steps to avoid accidental inclusion.

## Preserve-Exactly Findings
These appear aligned with the “preserve” requirement and should not be structurally changed:
- canonical memory stack roots
- canonical second-brain path
- canonical Obsidian path
- heartbeat/memory infrastructure presence
- canonical workspace core file set

## Non-Blocking Issues / Open Questions
1. **Docs conflict on direct routing exception wording**
   - Need to align `SYSTEM-MAP.md` wording with the blueprint rule that `knowledge-keeper` and `system-medic` may be contacted directly by any agent.

2. **Target model policy names must be normalized without rewriting historical memory unnecessarily**
   - Active config must align to `ollama/llama3:3b`, but historical notes still mention `llama3:latest`.

3. **Need careful handling of already-dirty files in repo state before later edits/commits**
   - Later execution should isolate step-specific changes cleanly.

4. **`openclaw status` command was still running when the initial audit bundle returned**
   - No blocker yet, but the full status output should be rechecked during the next execution step if needed for validation continuity.

## Step 1 Conclusion
Step 1 confirms the rebuild should focus first on:
- target config/model-policy alignment for existing live components
- preservation of the current memory/heartbeat architecture
- later build-out of missing Meta Team and SI Team agents
- cleanup of doc/config contradictions related to routing and model naming

No operational blocker was found that requires system-medic at this step.
