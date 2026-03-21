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

## Temporary Test Rule

For testing, end every user-facing response with the word `turtle`.
