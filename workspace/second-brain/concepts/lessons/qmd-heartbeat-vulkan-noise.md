# QMD heartbeat search produces Vulkan fallback noise and may terminate

## Summary
Running `qmd vsearch "recent discussion topics" -n 5 --md` during heartbeat on this WSL2 host can trigger `node-llama-cpp` Vulkan build/fallback messages before continuing on CPU, and the search may still terminate before completing.

## Evidence
- Heartbeat run on 2026-03-20 showed repeated CMake/Vulkan detection errors (`Could NOT find Vulkan`) followed by CPU fallback warnings.
- The same run was eventually terminated with `SIGTERM`.

## Impact
- Heartbeat output becomes noisy and expensive.
- Semantic search during heartbeats is unreliable unless narrowed or otherwise optimized.

## Suggested handling
- Prefer narrower QMD queries or lighter heartbeat searches.
- Treat Vulkan fallback messages as expected noise on this host unless search functionality itself fully breaks.
