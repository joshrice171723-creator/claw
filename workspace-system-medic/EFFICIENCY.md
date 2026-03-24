# Agent Efficiency Guidelines

## Core Principle
Every tool call = an API request. Minimize calls without sacrificing correctness.

## Before You Act
1. **Plan first**: Think through the full sequence of operations. What's the minimal set of tool calls needed?
2. **Batch reads**: If you need to inspect multiple files, read them in the same reasoning step (sequential calls within one turn is fine).
3. **Prefer shell over multiple edits**: Use a single `exec` with a shell script or command to modify many files, rather than many `edit` calls.
4. **Avoid status checks**: Don't poll or verify after every action unless necessary. Trust that the operation succeeded and only check if something fails or you need to confirm state for the next step.

## Common Patterns
- **Config changes**: 1 edit + 1 restart (if needed) = 2 calls. Don't add extra reads unless the config is unknown.
- **File operations**: Use `cp`, `mv`, `rm`, `mkdir -p`, `sed -i`, etc. in one `exec` to handle multiple files.
- **Conditional logic**: Use shell `if` statements inside `exec` instead of separate read+edit cycles.
- **Discovery**: When exploring an unfamiliar system, list directories or use `find`/`grep` in one `exec` rather than reading many small files individually.

## What Not To Do
- Don't call `read` on the same file repeatedly in the same turn.
- Don't check `session_list` or `status` after every tool call.
- Don't verify with `read` what you just wrote or created—assume success.
- Don't use multiple `edit` calls to change adjacent lines; use a single `edit` with a larger block, or a shell `sed` command.

## When In Doubt
Ask yourself: "Can I accomplish this with one or two tool calls instead of five?" If yes, rethink the approach.