# 034 — Equipment has stat bonuses now

**Commit:** `31a7e3f` · Fri Jul 25, 2026 · *Equipment has stat bonuses now*

## What was done

Gear modifies attributes and combat totals.

- **Items config** — Optional stat bonuses on equipment entries.
- **`getEquipmentAttributeBonuses` / `getEffectiveAttributes`** — Sum bonuses from worn gear.
- **Recalc** — Combat stats and stat rows include equipment; battle uses effective stats.
- **Balance** — Monster/item YAML tweaks alongside new bonuses.

## Outcome

Equipping items changes ATK, HP, DEF, etc., not just appearance.
