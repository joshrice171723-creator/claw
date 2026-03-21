# Agent Build Lessons

> Durable notes from building `system-medic-bootstrap` and `ceo` in OpenClaw.
> Stored in the canonical Obsidian memory stack so `main`, `ceo`, and future agents with shared access can find it.

## Key Lessons

### 1. Use documented non-interactive agent creation

Best supported pattern:

```bash
openclaw agents add <agentId> \
  --workspace /home/joshr/.openclaw/workspace-<agentId> \
  --agent-dir /home/joshr/.openclaw/agents/<agentId>/agent \
  --model openai-codex/gpt-5.4 \
  --non-interactive --json
```

This is faster and cleaner than falling into the interactive wizard.

### 2. `openclaw agents add` can leave agent state incomplete

What may be created automatically:
- config entry in `/home/joshr/.openclaw/openclaw.json`
- workspace at `/home/joshr/.openclaw/workspace-<agentId>`
- sessions root at `/home/joshr/.openclaw/agents/<agentId>/sessions`

What may be **missing** after creation:
- `/home/joshr/.openclaw/agents/<agentId>/agent/`
- `/home/joshr/.openclaw/agents/<agentId>/agent/auth-profiles.json`
- `/home/joshr/.openclaw/agents/<agentId>/agent/models.json`

### 3. Repair missing agent state immediately

If the `agent/` dir or core files are missing, repair with:

```bash
mkdir -p /home/joshr/.openclaw/agents/<agentId>/agent
cp /home/joshr/.openclaw/agents/main/agent/auth-profiles.json /home/joshr/.openclaw/agents/<agentId>/agent/auth-profiles.json
cp /home/joshr/.openclaw/agents/main/agent/models.json /home/joshr/.openclaw/agents/<agentId>/agent/models.json
```

Then verify with:

```bash
find /home/joshr/.openclaw/agents/<agentId> -maxdepth 3 -type f | sort
openclaw sessions --all-agents
```

### 4. Keep one canonical memory stack only

Canonical source of truth is:
- `/home/joshr/.openclaw/workspace/MEMORY.md`
- `/home/joshr/.openclaw/workspace/memory/`
- `/home/joshr/.openclaw/workspace/second-brain/`
- `/home/joshr/.openclaw/workspace/directives/`
- `/home/joshr/.openclaw/workspace/.obsidian/`

Do **not** copy this stack into every agent workspace.

### 5. Give shared memory access by symlink, not copy

For agents that need memory access (like `ceo` and `system-medic-bootstrap`), use:

```bash
cd /home/joshr/.openclaw/workspace-<agentId>
ln -sfn /home/joshr/.openclaw/workspace/MEMORY.md MEMORY.md
ln -sfn /home/joshr/.openclaw/workspace/memory memory
ln -sfn /home/joshr/.openclaw/workspace/second-brain second-brain
ln -sfn /home/joshr/.openclaw/workspace/directives directives
ln -sfn /home/joshr/.openclaw/workspace/.obsidian .obsidian
```

Then verify:

```bash
readlink -f /home/joshr/.openclaw/workspace-<agentId>/MEMORY.md
readlink -f /home/joshr/.openclaw/workspace-<agentId>/memory
readlink -f /home/joshr/.openclaw/workspace-<agentId>/second-brain
readlink -f /home/joshr/.openclaw/workspace-<agentId>/directives
readlink -f /home/joshr/.openclaw/workspace-<agentId>/.obsidian
```

### 6. Model policy must be enforced twice

Check both:
1. main config policy in `/home/joshr/.openclaw/openclaw.json`
2. per-agent model registry in `/home/joshr/.openclaw/agents/<agentId>/agent/models.json`

Desired policy:
- primary: `openai-codex/gpt-5.4`
- only fallback: `openrouter/hunter-alpha`

### 7. Copied `models.json` can contain extra inherited models

Copying from `main` can bring extra discovered entries such as:
- `ollama`
- `openrouter/auto`
- `openrouter/healer-alpha`

If strict policy matters, prune the agent registry after copy.

Example successful prune for `ceo`:
- kept only:
  - `openai-codex/gpt-5.4`
  - `openrouter/hunter-alpha`
- removed inherited extras

### 8. Control UI chat routing works with direct session URLs

Known-good session route pattern:

```text
http://127.0.0.1:18789/chat?session=agent:<agentId>:main
```

Examples:
- `http://127.0.0.1:18789/chat?session=agent%3Amain%3Amain`
- `http://127.0.0.1:18789/chat?session=agent%3Aceo%3Amain`
- `http://127.0.0.1:18789/chat?session=agent%3Asystem-medic-bootstrap%3Amain`

### 9. Control UI improvements were patched directly in the installed bundle

Patched files:
- `/home/joshr/.npm-global/lib/node_modules/openclaw/dist/control-ui/assets/agents-BLyxCfMA.js`
  - added `Start Chat` button
  - routes to `/chat?session=agent:<agentId>:main`
- `/home/joshr/.npm-global/lib/node_modules/openclaw/dist/control-ui/assets/index-UvgeZ3yV.js`
  - changed session labels to display like `ceo / main chat`

Backups created:
- `/home/joshr/.npm-global/lib/node_modules/openclaw/dist/control-ui/assets/agents-BLyxCfMA.js.bak-start-chat`
- `/home/joshr/.npm-global/lib/node_modules/openclaw/dist/control-ui/assets/index-UvgeZ3yV.js.bak-session-labels`

### 10. Main vs CEO role split is critical

`main` is:
- foundation/root
- canonical workspace owner
- bootstrap + recovery root
- memory owner
- not operational boss

`ceo` is:
- top-level operational agent
- org/task router
- separate agent with shared memory access

## Fast Validation Checklist

After creating a new agent:

```bash
find /home/joshr/.openclaw -maxdepth 4 -iname '*<agentId>*' -print
find /home/joshr/.openclaw/agents/<agentId> -maxdepth 3 -type f | sort
find /home/joshr/.openclaw/workspace-<agentId> -maxdepth 1 \( -type f -o -type l \) | sort
openclaw sessions --all-agents
openclaw config validate
```

Then verify:
- agent exists in config
- workspace exists
- `agent/auth-profiles.json` exists
- `agent/models.json` exists
- shared memory symlinks resolve correctly
- agent is recognized by OpenClaw
- model policy is clean

## Recommended Default Build Flow

1. backup first
2. inspect current config/runtime
3. create agent non-interactively
4. inspect generated files immediately
5. repair missing auth/model state if needed
6. add shared memory symlinks only if role requires shared memory
7. prune agent model registry if policy requires it
8. validate config + agent recognition
9. only then proceed to next agent
