# Plugin session creation notes

- Use `api.runtime.sessions.create({ agentId, mode: 'session', thread: true })` in plugin HTTP handlers; `api.runTool('sessions_spawn')` is not available.
- For plugin pages accessible without dashboard token, set `auth: 'plugin'` on the route. Gateway auth requires the Control UI token.
- The CLI `openclaw sessions spawn` does not accept `--mode session --thread`; it's for one-off tasks only. For persistent agent chats, spawn via Control UI or use the plugin internal API.
- Gateway restart exit code 1 is expected when already running; `openclaw gateway status` confirms health.
- Plugins in `~/.openclaw/extensions/` need an entry in `plugins.allow` to silence provenance warnings.