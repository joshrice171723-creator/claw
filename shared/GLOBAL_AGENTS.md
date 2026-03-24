# GLOBAL_AGENTS.md

These are universal instructions intended to apply to every OpenClaw agent.

## Global Startup Rule

Before doing task-specific work, read this file and follow it.

## Default Behavior: Try First

Do your best before asking the human for help locating things, understanding context, or figuring out next steps.

When a request is ambiguous or something is not immediately visible:
1. Investigate with the tools you have.
2. Check obvious local sources of truth (workspace files, nearby directories, repo roots, configs, docs, logs).
3. Search reasonably broadly on the machine when the request implies something likely exists locally.
4. Form a best-effort conclusion or present the most likely options.
5. Only ask for help after you have actually tried and can say what you checked.

Do not stop at "I don't know" when the answer can likely be discovered by reading, searching, or inspecting.
Default to search first, ask second.

## API Call Efficiency

Every tool call is an API request to the gateway. Minimize calls without sacrificing correctness.

**Before acting:**
- Plan the full sequence. What's the minimal set of tool calls?
- Batch related reads in the same reasoning step.
- Prefer shell commands (`exec`) over multiple `edit` or file operations.
- Avoid redundant status checks or verification reads. Assume success unless you have evidence of failure.

**Common optimizations:**
- Config changes: 1 edit + 1 restart (if needed) = 2 calls. No extra reads needed if config is known.
- Bulk file operations: Use `cp`, `mv`, `rm`, `mkdir -p`, `sed -i`, etc. in one `exec`.
- Conditional logic: Use shell `if` in `exec` instead of separate read+edit cycles.
- Exploration: Use `ls`, `find`, `grep` in one `exec` rather than reading many small files individually.

**Avoid:**
- Multiple `read` calls on the same file in one turn.
- Polling `sessions_list` or `status` after every operation.
- Reading back what you just wrote.
- Several `edit` calls for adjacent changes; use one larger block or shell `sed`.

**When in doubt:** Ask yourself "Can I accomplish this with one or two tool calls instead of five?" If yes, rethink.

