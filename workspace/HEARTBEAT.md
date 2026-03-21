# HEARTBEAT.md

## Rebuild Watchdog (every heartbeat while rebuild is active)
- [ ] If target architecture rebuild is active, check whether `ceo` has gone quiet or appears stalled
- [ ] If `ceo` has an active assigned step and has not provided a meaningful update recently, ask for a concise progress/blocker update using a non-blocking check pattern
- [ ] If `ceo` reports an operational blocker or appears unhealthy/stuck, involve `system-medic`
- [ ] Keep progress nudges concise; do not interrupt healthy active work unnecessarily

## Memory Update (every heartbeat)
- [ ] Check `memory/YYYY-MM-DD.md` (today) for recent changes
- [ ] If ANY conversation happened since last check — log/update daily memory WITH TIMESTAMPS (`[HH:MM:SS CDT]`)
- [ ] Run QMD search on today's topics: `qmd vsearch "recent discussion topics" -n 5 --md` — surface related context
- [ ] If any errors/lessons emerged — log to `second-brain/concepts/lessons/`
- [ ] If substantive content (decisions, projects, lessons) — curate into [[MEMORY]]
- [ ] If session was significant — write summary to `second-brain/journal/YYYY-MM-DD.md`
- [ ] Skip only if zero interaction since last update

## Tracking
- Last memory update: see `memory/heartbeat-state.json`
