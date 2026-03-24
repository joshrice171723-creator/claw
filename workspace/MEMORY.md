# MEMORY.md - Long-Term Memory

> Curated, distilled insights from daily logs. Updated periodically via [[HEARTBEAT]].
> ONLY loaded in main session (security: contains personal context).

## Key Decisions

- **Memory system adopted** — obsidian-openclaw-memory skill from Samin12/obsidian-openclaw-memory (2026-03-18)
- **Update frequency** — every 30 min (heartbeat interval), log even trivial interactions
- **Timestamps required** — `[HH:MM:SS CDT]` format in all daily logs
- **Full file paths required** — for anything created, changed, or deleted
- **QMD search during heartbeats** — surface related context from past sessions
- **Error/lesson tracking** — second-brain/concepts/lessons/ directory
- **Session summaries** — write to journal/ for significant sessions
- **Best cross-agent instruction pattern** — use global bootstrap injection of a shared file (for example `/home/joshr/.openclaw/shared/GLOBAL_AGENTS.md`) instead of manually editing every agent workspace `AGENTS.md`
- **OpenRouter model configuration confirmed** — Default OpenRouter chain identified; primary Codex, fallback to OpenRouter Hunter Alpha, then Ollama llama3 (2026-03-23)
- **Agents UI plugin built and deployed** — Built agents-dm-btn plugin to quick-launch chats; simplified to Control UI due to auth constraints; enabled agent-to-agent messaging; gateway restarted (2026-03-23)
- **Identity discussions initiated** — Brainstormed AI name, emoji, and persona options; decision pending (2026-03-23)
- **Knowledge-keeper agent name fixed** — Corrected `knowledge-keeper` agent identity in `~/.openclaw/openclaw.json` from `"main chat"` to `"knowledge keeper"` (2026-03-23)
- **Knowledge-keeper agent identity fix** — Corrected agent name from "main chat" to "knowledge keeper" in openclaw.json (2026-03-23)

## Active Projects

- **Obsidian Memory Graph** — AI memory system with knowledge graph, fully built and operational (2026-03-18)

## People & Context

- **Josh** — Human, primary operator. Timezone: America/Chicago (CDT). Building Obsidian-based AI memory.

## Lessons Learned

- **QMD heartbeat searches can time out** — heavyweight `qmd vsearch` during heartbeat may be terminated (`SIGTERM` / code 143); use lighter or selective searches instead (see [[second-brain/concepts/lessons/qmd-heartbeat-timeout]])
- **QMD on this WSL2 host emits Vulkan fallback noise** — heartbeat searches may print repeated `node-llama-cpp`/CMake Vulkan errors before falling back to CPU; treat as expected host-specific noise unless search fully fails (see [[second-brain/concepts/lessons/qmd-heartbeat-vulkan-noise]])
- **User-space fallbacks matter** — when elevated package install is blocked, user-local Python packages and bundled binaries can still unblock urgent media analysis, though transcript quality may drop without stronger ASR models

## Open Questions

- AI identity still undecided — name, emoji, avatar (IDENTITY.md)

## Tools & Infrastructure

- **QMD semantic search** — Collection: `workspace`, v2.0.1, embeddings current
- **Obsidian vault** — Windows copy at `C:\Users\joshr\Documents\obsidian-openclaw/` (WSL paths don't work with Obsidian on Windows; watcher fails on `\\wsl$\...`)
- **Heartbeat** — 30-minute interval, active on main session
- **Dataview plugin** — Installed in WSL workspace `.obsidian/plugins/dataview/` (GitHub release v0.5.70); needs reinstall on Windows vault copy
- **OpenClaw model** — Default/runtime currently `openai-codex/gpt-5.4`
- **Caching** — No generic `cache: high` config setting found for current model/provider; OpenClaw status already reports cache on
- **GitHub SSH** — Local key `/home/joshr/.ssh/id_ed25519_mission` now authenticates successfully to GitHub as `joshrice171723-creator`; fingerprint `SHA256:XGRKT15c/TSRyzGqhsfIuBP4k2T1QMu78UUT1OGIQ0Y`
- **Top-level repo** — `/home/joshr/.openclaw` is now the primary git repo, pushed to `git@github.com:joshrice171723-creator/claw.git`
- **Global agent instructions** — Shared cross-agent instructions now live in `/home/joshr/.openclaw/shared/GLOBAL_AGENTS.md`, and each workspace `AGENTS.md` points to `~/.openclaw/shared/GLOBAL_AGENTS.md`
- **Model fallback order** — Default model chain is now Codex primary → OpenRouter Hunter Alpha first fallback → Ollama `llama3:latest` second fallback via `/home/joshr/.openclaw/openclaw.json`

---

*Last updated: 2026-03-23 18:32:00 CDT*
*Maintained by: [[directives/memory-maintenance]]*
