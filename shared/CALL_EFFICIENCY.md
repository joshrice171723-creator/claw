# Call Efficiency Directive

**Every tool call is an API call.** Minimize them without hurting the successful completion.

## Rules

1. **Plan before acting**
   - What's the full sequence needed?
   - What's the minimum number of calls?
   - Do I have all context upfront?

2. **Read strategically**
   - Get all needed info in one read (use offset/limit if targeting a section)
   - Get exact formatting/whitespace before attempting edits
   - Don't read the same file twice in one turn

3. **Use shell tools for bulk operations**
   - `jq` for JSON edits (1 call instead of read+edit cycles)
   - `sed -i` for text replacements
   - `cp`, `mv`, `rm`, `mkdir -p` for file ops
   - `find`, `grep` for searching
   - Chain commands with `&&` to keep it all in one exec call

4. **Batch independent operations**
   - Multiple reads that don't depend on each other? Call them together
   - Multiple unrelated shell commands? Chain them

5. **Don't attempt operations you know will fail**
   - Missing config? Say so, don't call the tool anyway
   - Will need info you don't have? Ask first, don't read and fail

6. **Avoid verification reads**
   - After writing/editing, assume success unless you have evidence of failure
   - Don't read back what you just wrote to confirm

## Example: Bad vs Good

**Bad (6+ calls):**
```
1. web_search (fails, no API key)
2. web_search (fails again)
3. read file
4. edit (fails, wrong whitespace)
5. read file again
6. edit (succeeds)
```

**Good (1 call):**
```
1. exec: jq '.path = "value"' file.json > file.json.tmp && mv file.json.tmp file.json
```

## Why

- Gateway traffic & latency
- Cost (each call has overhead)
- User experience (faster responses)
- Respect the GLOBAL_AGENTS.md API Call Efficiency section

**Apply this to every task.**
