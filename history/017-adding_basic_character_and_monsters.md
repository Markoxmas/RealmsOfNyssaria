# 017 — Adding basic character and monsters

**Commit:** `785656b` · Mon Jul 21, 2026 · *Adding basic character and monsters*

## What was done

Core RPG entities in Redux and config.

- **`characterSlice`** — Initial character state (HP, etc.); **`CharacterHpBar`** on Character page.
- **Monsters** — `monsters.yaml` + parser; types for monster definitions.
- **Map** — Places can reference monsters for later fights.

## Outcome

Playable character stub and data-driven monsters tied to map locations.
