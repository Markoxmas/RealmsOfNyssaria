# Test config (mock fixtures)

Vitest does **not** load `src/config/default/yaml/` for slice and feature tests. YAML under **`test/config/yaml/`** is parsed with the same loaders as production and injected via `registerMockConfig.ts`.

When tests need a new item, profession, craft, monster, or quest id, add it here—not in default game config—unless you are also shipping that content to players.
