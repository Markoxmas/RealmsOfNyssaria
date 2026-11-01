# 033 — Added STR, STA, DEX, INT

**Commit:** `ee0b37b` · Fri Jul 25, 2026 · *Added STR, STA, DEX, INT*

## What was done

Primary attributes and class-based stat math.

- **Attributes** — STR/STA/DEX/INT on character; growth on level up; class primary attribute.
- **Derived stats** — HP from STA, DEF mitigation, ATK from primary + formulas.
- **UI** — **`CharacterStatsTable`** on Character page.
- **Battle** — **`characterToBattleCharacter`** carries attributes into fights.

## Outcome

Character sheet shows RPG attributes; combat and leveling use them explicitly.
