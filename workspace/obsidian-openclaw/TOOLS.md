# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## QMD Semantic Search

- **Install:** `npm install -g @tobilu/qmd`
- **Binary:** `/home/joshr/.npm-global/bin/qmd` (add to PATH)
- **Collection:** `workspace` → indexes `/home/joshr/.openclaw/workspace/**/*.md`
- **Embeddings:** `embeddinggemma-300M-Q8_0` (local, no cloud)
- **Reranker:** `hf_tobilu/...` (local, ~1.28GB)
- **No GPU** — runs on CPU only (WSL2), expect 10-30s per search
- **Usage:** `qmd vsearch "query" -n 5 --md` for semantic, `qmd query "query"` for hybrid
- **Re-embed after adding files:** `qmd embed`

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.
