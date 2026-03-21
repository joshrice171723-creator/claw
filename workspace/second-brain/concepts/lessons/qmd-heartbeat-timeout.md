# QMD heartbeat timeout

#lesson #error

## What went wrong
A heartbeat-triggered `qmd vsearch` was started from `/home/joshr/.openclaw/workspace`, but the process was terminated before completion.

## Error
- Exec failure around 2026-03-18 17:00 CDT
- Code/signals observed: code 143 / SIGTERM
- Stack referenced `node-llama-cpp` inside the QMD runtime

## Why it matters
Running heavyweight semantic search during heartbeat can be too slow or expensive for short heartbeat windows, and can contribute to rate-limit-like or timeout behavior.

## What to do differently
- Prefer lighter/faster QMD queries during heartbeat
- Avoid blocking heartbeat on long semantic searches
- If QMD is needed, run it selectively for substantive sessions, not every heartbeat
- Consider caching/search throttling instead of per-heartbeat embedding-heavy work

## Paths involved
- Workspace searched: `/home/joshr/.openclaw/workspace/`
- Heartbeat instructions: `/home/joshr/.openclaw/workspace/HEARTBEAT.md`
- SOP: `/home/joshr/.openclaw/workspace/directives/memory-maintenance.md`
