# 103 — Starter wings and plans 005/006

**Commit:** `a656d96` · Sat Dec 26, 2026 · *Add starter Rapid Angel Wings and persistence/resource plans.*

## What was done

- **`starterWingsEquipped`** — Dev default equips Rapid Angel Wings via `createInitialCharacter` for faster travel testing.
- **Plans** — Added `005` full save persistence (character, inventory, professions) and `006` per-class combat resources (MP, rage, skill costs); moved mana out of `001` into `006`.

## Why

Less manual equip on every refresh during dev; roadmap matches intended class resource complexity and remaining save gaps.