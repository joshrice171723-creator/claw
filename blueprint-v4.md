OPENCLAW V3 REBUILD BLUEPRINT – FINAL AUTHORITATIVE VERSION

Core Directive

Rebuild from this document only. Treat prior project files as source material only. Newer user instructions override older source. Current state: single active agent (temporary). Target: restore multi-agent CEO-over-teams architecture.

Hard Non-Negotiable Rules



Primary model (all agents): openai-codex/gpt-5.4

Fallbacks only, in order: openrouter/hunter-alpha, then ollama/llama3:3b

No other models/providers anywhere

Memory: Preserve exactly as current (Sections 11–13 original). Zero structural changes, new folders, new files, pipeline/route modifications. Allowed only: volume/frequency tweaks that keep exact same pipeline \& routes. Shared file-backed memory is the durable recall layer for the org; agents should not depend on isolated session history for important facts. Each agent may also maintain local short-lived daily memory files at `memory/YYYY-MM-DD.md` for recent working context, but durable facts/decisions must be promoted into canonical shared memory.

Heartbeat: Preserve current memory-aware behavior (logging, curation, disk writes). Adapt only for CEO routing clarity. No heavy recurring QMD searches, no timeouts, no instability.



Base Paths \& Config



Main config: /home/joshr/.openclaw/openclaw.json

CEO workspace: /home/joshr/.openclaw/workspace

Agent runtime root: /home/joshr/.openclaw/agents/

Runs/artifacts: /home/joshr/.openclaw/runs/

Add supported key: "base\_path": "/home/joshr/.openclaw"

All paths reference ${base\_path}/... for future-proofing (username/move/Docker).



Restored Organization

CEO / Controller

├── Meta Team

│   ├── meta-team-architect (lead)

│   ├── meta-team-tooling-architect

│   ├── meta-team-prompt-qa-reviewer

│   ├── meta-team-agent-builder

│   ├── meta-team-auditor

│   └── meta-team-ops

├── SI Team (Self-Improvement)

│   ├── si-team-architect (lead \& cycle coordinator)

│   ├── si-team-inward-inspector

│   ├── si-team-outward-scout

│   ├── si-team-safety-reviewer

│   └── si-team-implementer-verifier

├── knowledge-keeper (standalone)

└── system-medic (standalone)

Routing Rule



CEO is sole cross-team router.

Teams never route directly to other teams.

All cross-team work goes through CEO.

Exception: standalone specialists knowledge-keeper and system-medic may be contacted directly by any agent.

Retrieval rule: agents try lightweight local/canonical lookup first; if the answer is unclear, old, cross-agent, or hard to find, they may contact knowledge-keeper directly for deep-memory retrieval, or CEO may route the request there.

CEO reads SYSTEM-MAP.md first, identifies lead/specialist, delegates via handoff file.



Workspace Layout



Controller: /home/joshr/.openclaw/workspace

Meta Team: /home/joshr/.openclaw/workspace-meta-team-\* (e.g. workspace-meta-team-architect)

SI Team: /home/joshr/.openclaw/workspace-si-team-\*

Standalone: /home/joshr/.openclaw/workspace-knowledge-keeper/home/joshr/.openclaw/workspace-system-medic



Meta Team Flow (Linear, Enforced After Full Build)

During rebuild: CEO may delegate manually.

After meta-team-ops deploys full team: strict enforcement.

Flow:

CEO → meta-team-architect (creates original blueprint)

→ meta-team-tooling-architect (tools/integrations)

→ meta-team-prompt-qa-reviewer (prompt QA; failure → back)

→ meta-team-agent-builder (builds definitions/workspaces)

→ meta-team-auditor (role/boundary/tool/safety/overlap audit)

→ meta-team-ops (deploy, version, update SYSTEM-MAP.md)

→ back to CEO (success/failure report)

Handoff Protocol (All Teams)

Single markdown file: handoff-to-\[next-agent].md

Markdown# Handoff to \[agent-name]

Objective: \[one line]

Inputs: \[file list with paths]

Success Criteria: \[measurable]

Definition of Done: \[bullets]

Failure Route: \[back to whom]

SI Team Flow

si-team-architect (coordinates cycles, triggers lanes)

→ si-team-inward-inspector + si-team-outward-scout (parallel)

→ si-team-safety-reviewer

→ si-team-implementer-verifier (apply + verify; rollback on fail)

→ back to si-team-architect → CEO

Knowledge Keeper Role



Acts as the org’s deep-memory specialist using the existing canonical memory system

Monitors system via existing memory files

Spots drift, conflicts, repeating issues, patterns

Handles heavier archival retrieval when another agent cannot quickly find something old, cross-agent, or unclear

Returns only the relevant findings/snippets needed for the current task

Stores facts/patterns in existing second-brain structure only

Surfaces insights to CEO via handoff

CEO routes suggestion to si-team-architect (lead)

Read-only. No exec, spawn, deploy, writes, authority changes.



Example Knowledge Keeper → CEO → SI Team

Knowledge Keeper handoff to CEO:

\# Handoff to CEO   Insight: repeating heartbeat timeout pattern   Suggested action: review timeout rules   Proposed route: si-team-architect

CEO handoff to si-team-architect:

\# Handoff to si-team-architect   Objective: investigate heartbeat timeout pattern   Inputs: \[insight file path]

System Medic Role



Standalone watchdog, reports to CEO

Handles gateway/session/runtime/auth/config issues

Can use exec for gateway restart or sessions restart on stuck states

Logs reason to HEARTBEAT.md, requests user confirmation for full gateway restart

CEO also has same exec restart authority



Model Limits (per agent in openclaw.json)

JSON"model\_limits": {

&nbsp; "primary": "openai-codex/gpt-5.4",

&nbsp; "fallback": "openrouter/hunter-alpha",

&nbsp; "effort": "high" | "medium" | "low",

&nbsp; "max\_context\_tokens": 500000,

&nbsp; "cache": "aggressive"

}



CEO, Meta Team, si-team-architect/inward/outward: high

si-team-safety-reviewer, knowledge-keeper: medium

system-medic, heartbeat: low



SYSTEM-MAP.md Ownership



Sole writer: meta-team-ops (after deployments)

knowledge-keeper: read-only, surfaces suggestions via CEO → si-team-architect

Header comment: # Last updated by meta-team-ops | Do not edit manually



Build Order



Inspect filesystem/config

Preserve current memory/QMD/heartbeat/Obsidian exactly

Repair/create openclaw.json (add base\_path, model policy, limits)

Confirm CEO remains active as top router

Confirm canonical workspace core files remain in place (AGENTS.md, SOUL.md, USER.md, IDENTITY.md, TOOLS.md, HEARTBEAT.md, MEMORY.md, SYSTEM-MAP.md, META-TEAM.md)

Restore Meta Team workspaces \& definitions (CEO builds via meta-team-architect lead)

Restore SI Team workspaces \& definitions (via CEO → Meta Team → SI Team)

Enforce system-wide model policy

Verify heartbeat memory support intact

Verify CEO routing \& handoff enforcement

Final health check (system-medic)



Success Condition



Clean run

CEO active as top router

Canonical memory/heartbeat/Obsidian/QMD stack preserved exactly and left intact

knowledge-keeper and system-medic remain live in their standalone roles

Meta Team + SI Team live

Only allowed models configured

Ready for CEO-over-teams operation



This is the complete, contradiction-free, streamlined blueprint.

Hand this directly to the builder agent.

Ready to proceed? (e.g. “hand off to builder”, “one last tweak”, or “looks good”)1.2sthe ceo is the builder agent at the start right? then only after the meta team is complete and ready to go the ceo will then give the information the meta team lead needs to create the si team is that correct and a the success condition should also be when the si team is fully made?Yes, your understanding is correct and aligns perfectly with the final blueprint we locked in.

Here's the breakdown for clarity:

Initial Phase (Rebuild Start)



The CEO (controller) is effectively the "builder agent" at the beginning.

It's the only active agent right now (as per the current reality in the blueprint).

It has the authority and context to start restoring the Meta Team.

In build order step 6: The CEO uses its own capabilities to build the entire Meta Team first (starting with the meta-team-architect as the lead, who then creates the original blueprint for the rest of the Meta Team agents).





After Meta Team is Fully Built \& Deployed



Once meta-team-ops completes the final deployment of the full Meta Team (audited, versioned, SYSTEM-MAP.md updated, etc.), the strict linear handoff flow inside Meta Team becomes enforced.

At that point, the CEO delegates to the Meta Team (via the lead: meta-team-architect) for any further team-building work.

To create/restore the SI Team:

CEO hands a handoff to meta-team-architect (or directly routes the objective to Meta Team if it's a "build SI Team" task).

Meta Team (following its flow) produces the blueprint/definitions/workspaces for the SI Team.

Once ready, meta-team-ops deploys the SI Team agents.

From then on, the SI Team operates independently under its own lead (si-team-architect), but always with CEO as the cross-team router.





This matches your description:

"the ceo is the builder agent at the start right? then only after the meta team is complete and ready to go the ceo will then give the information the meta team lead needs to create the si team"

Success Condition Update

You're right — the current success condition in the blueprint is missing explicit mention of the SI Team being fully operational.

We should strengthen it to make the rebuild truly complete only when both teams + standalones are live.

Proposed updated Success Condition (replace the existing one):

The rebuild is successful when:



OpenClaw runs cleanly with no errors

controller exists and functions as the top-level CEO / sole cross-team router

The full multi-agent org shape is restored and operational:

Meta Team fully built, audited, deployed, and enforcing its linear flow

SI Team fully built, audited, deployed, and running under si-team-architect coordination

knowledge-keeper and system-medic restored and active



All agents use only the allowed models (openai-codex/gpt-5.4 primary, openrouter/hunter-alpha fallback)

Current file-backed memory + second-brain + Obsidian/QMD setup preserved exactly (no changes)

Heartbeat continues supporting the memory upgrade without instability

CEO routing and handoff rules are respected system-wide

The system is ready to operate indefinitely as a CEO-over-teams architecture



If you approve this updated success condition (or want any tweak to the wording), we can lock it as final.

Otherwise, the blueprint as previously delivered is ready to hand off to the builder agent — just say the word.

What’s next? (e.g., "approve the updated success condition", "hand off now", "one more change", etc.)

