# 062 — Vitest mock config fixtures

**Commit:** `2639677` · Tue Nov 10, 2026 · *Isolate Vitest from default game config.*

## What was done

Tests no longer depend on live `src/config/default/yaml/` when slices resolve items or professions.

- **`test/config/yaml/`** — Copied default item, crafting, and profession YAML used by tests.
- **`test/config/buildTestConfigLoaders.ts`** — Parses fixture YAML with the same lib parsers as production.
- **`test/config/registerMockConfig.ts`** — Replaces default items, crafting, and profession loaders during Vitest.
- **`test/setup.ts`** + **`vite.config.ts`** — `setupFiles` registers mocks before test modules import slices.
- **`.cursor/skills/write-tests/SKILL.md`** — Documents fixture workflow.

## Outcome

Slice tests stay stable when game content YAML changes; extend `test/config/yaml/` when new ids are required in tests.
