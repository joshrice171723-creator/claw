# Memory Maintenance SOP

> How to update memory during heartbeat polls and sessions.
> Triggered by [[HEARTBEAT]] checklist every 30 minutes.

## Heartbeat Memory Update

### Check (every heartbeat, ~30 min)

1. **Read `heartbeat-state.json`** — find `lastMemoryUpdate` timestamp
2. **Read today's `memory/YYYY-MM-DD.md`** — check what's been added since last update
3. **If ZERO interaction since last update** — skip, reply HEARTBEAT_OK
4. **If ANY interaction happened** — proceed to Log

### Log (always when interaction occurred)

1. **Open/append to `memory/YYYY-MM-DD.md`**
2. **Record everything since last update WITH TIMESTAMPS:**
   - `[HH:MM:SS CDT]` prefix on every entry
   - What was discussed (even "hi" gets noted with timestamp)
   - Files **changed** — full path, what changed, when
   - Files **created** — full path, what it contains, when
   - Files **deleted** — full path, what it was, when
   - Decisions made (with timestamp)
   - Preferences expressed
   - Context learned about the user
   - Errors encountered or problems solved
3. **Run QMD search** — `qmd vsearch "today's discussion topics" -n 5 --md` to surface related context from past
4. **Update `heartbeat-state.json`** — set `lastMemoryUpdate` to now

### Error & Lesson Tracking

If an error occurred or lesson was learned:
1. **Create/update** `second-brain/concepts/lessons/<topic>.md`
2. Include: what went wrong, why, what to do differently, file paths involved
3. Tag with `#lesson` `#error`
4. **Link from daily log** with `[[second-brain/concepts/lessons/<topic>]]`

### Session Summary (for significant sessions)

If the session had substantive work (not just a greeting):
1. **Write to** `second-brain/journal/YYYY-MM-DD.md`
2. Format:
   ```
   # YYYY-MM-DD Summary
   
   ## Topics Discussed
   ## Decisions Made  
   ## Files Changed (full paths)
   ## Open Questions
   ## Next Steps
   ```

### Curate (when substantive content exists)

1. **Read recent daily logs** (last 3-7 days)
2. **Distill into [[MEMORY]]** — only significant entries:
   - Key decisions
   - Active projects (add/remove/update)
   - People & context changes
   - Lessons learned
   - Open questions
   - Tools & infrastructure changes
3. **Remove stale entries** from MEMORY.md
4. **Update timestamp** in MEMORY.md

## Rules

- **Always log, even for trivial interactions** — "Josh said hi" > nothing
- **Always include timestamps** — `[HH:MM CDT]` format
- **Always include full file paths** for anything created, changed, or deleted
- **Be specific about what changed** — not "updated config" but "changed X field from A to B in ~/path/to/file"
- **Run QMD search** to find related context you might have missed
- **Track errors/lessons** in second-brain/concepts/lessons/
- **Write session summaries** for significant sessions
- MEMORY.md stays **short and high-signal** — no dumps
- Daily logs are **raw** — don't worry about formatting
- If unsure whether to curate something, curate it (err on retention)

## Frequency

- **Every 30 minutes** (heartbeat interval) — unless zero interaction since last update
- **During sessions** — log in real-time as things happen
- **More often during active projects**, always include full file paths and timestamps
