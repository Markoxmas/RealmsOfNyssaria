# 103 — Starter wings and plans 005/006

**Commit:** · · *Equip Rapid Angel Wings on fresh character; add full-save and class-resource plans.*

## What was done

- **`starterWingsEquipped`** — Dev default equips Rapid Angel Wings via `createInitialCharacter` for faster travel testing.
- **Plans** — Added `005` full save persistence (character, inventory, professions) and `006` per-class combat resources (MP, rage, skill costs); moved mana out of `001` into `006`.

## Why

Less manual equip on every refresh during dev; roadmap matches intended class resource complexity and remaining save gaps.