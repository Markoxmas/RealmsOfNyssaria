# 005 — Secondary stats (ratings) and mapping to combat primaries

**Status:** Not implemented

## Problem (today)

- Gear, gems, enchantments, and skill-tree **stat-bonus nodes** add bonuses directly to a flat list of **`CharacterBonusStatId`** values: attributes (`str`…`dex`), `atk`, `def`, `critRate`, `critDamage`, `atkSpeed`, `absorb`, `bloodsuck`, `travelSpeed` ([`characterBonusStatId.ts`](../../src/types/character/characterBonusStatId.ts)).
- **`atkSpeed`** on items is a **raw fraction** summed into character stats (`recalculateCharacterCombatStats`); attack interval is `baseSpeed / (1 + atkSpeed)` ([`calculateAttackIntervalMs`](../../src/lib/character/calculateAttackIntervalMs.ts)). Putting “+8% attack speed” on many pieces is **opaque** and does not scale like familiar RPG **rating** stats (e.g. WoW **Haste**).
- There is **no layer** where one secondary rating boosts **multiple** derived outcomes (haste → faster auto-attacks **and** shorter GCD/cooldowns **and** faster casts/channels — only auto interval is modeled today).
- **Primary attribute roles** (STR/STA/INT/DEX → ATK/HP/DEF) and which combat stats are “primary” vs niche (`bloodsuck`, `absorb`) were grown organically; a redesign pass is reasonable before more gear tiers ship.
- Buffs/debuffs in combat reference some stats by id (e.g. `critRate` in [`getBuffedBattleCombatant`](../../src/lib/battle/getBuffedBattleCombatant.ts)); any new stat model must stay **sim-safe** and fingerprint-friendly for queue reconcile.

## Direction (target)

Split **authoring stats** (what drops on gear) from **combat primaries** (what battle math uses):

| Layer | Role | Example |
| --- | --- | --- |
| **Attributes** | STR / STA / INT / DEX (+ gear flat) | Feed existing HP/ATK/DEF formulas |
| **Secondary ratings** | Integer or rating points on gear; player-facing names | Haste, Critical Strike, Versatility, Mastery, … |
| **Combat primaries** | Final numbers battle + UI use after **mapping** | Effective `atkSpeed`, `critRate`, `critDamage`, cast haste, … |

Authors put **`haste: 42`** on a ring, not **`atkSpeed: 0.08`**. A **config-driven curve** converts total haste rating → **effective attack speed bonus** (and any other linked primaries). Curves live in YAML (`stats.yaml` or a section in [126](../history/126-global_game_and_class_config.md) `game.yaml`) so packs can retune without code.

### Illustrative secondary stats (product can trim/rename)

| Rating (YAML id) | Typical maps to (combat primaries) | Notes |
| --- | --- | --- |
| **haste** | `atkSpeed`; later **skill cooldown reduction**, **cast/channel time** | Core motivation for this plan |
| **criticalStrike** | `critRate` | Replace direct `critRate` on new gear |
| **criticalPower** | `critDamage` | Optional merge with crit strike in UI |
| **versatility** | Small % to atk, def, healing (if added) | Optional; WoW-style “do a bit of everything” |
| **mastery** | Class-specific (e.g. extra DoT damage, block) | Hook to `classes.yaml` modifiers — **stretch** |
| **leech** | `bloodsuck` | Rename for player clarity |
| **avoidance** | `absorb` or separate damage reduction | **Audit** current `absorb` semantics |

**Travel speed** may stay a **primary** on wings/boots only, or gain a **mount/swiftness** rating — **to be decided** (travel is out-of-combat).

### Rating → primary mapping (config)

Define curves in YAML, evaluated in pure `src/lib/stats/`:

```yaml
# stats.yaml (illustrative)
ratings:
  haste:
    name: Haste
    # Total rating R from gear + buffs → additive fraction on atkSpeed (example curve)
    mapTo:
      atkSpeed:
        kind: diminishingReturns
        # f(R) = cap * R / (R + k)  — coefficients in config
        cap: 0.5
        k: 100
    # Future: skillHaste, castHaste with same R or scaled
  criticalStrike:
    name: Critical Strike
    mapTo:
      critRate:
        kind: linearPerPoint
        perPoint: 0.0001    # 100 rating = +1% crit if perPoint 0.0001
```

**Kinds** to support in v1 (**minimal set**): `linearPerPoint`, `diminishingReturns`, `piecewiseTable` (lookup table for exact WoW-like tables). **One function** `resolveRatingContributions(totals) → CombatPrimaryTotals` used by `recalculateCharacterCombatStats` and battle sim.

**Display:** Character page shows **ratings** (sources from gear) and **derived** combat stats (effective crit %, attacks per second, etc.) so players see both “42 Haste” and “≈ +6.2% attack speed”.

### Primary stat audit (optional same project)

Use implementation time to confirm the **combat primary** set:

| Current | Question |
| --- | --- |
| STR/STA/INT/DEX | Keep as only attributes, or add WIS/AGI aliases — likely **keep** |
| `atk` / `def` flat on gear | Stay alongside attributes, or fold into ratings — **to be decided** |
| `atkSpeed` on old gear | **Migrate** to haste rating or keep legacy direct bonus during transition |
| `critRate` / `critDamage` | Move to Critical Strike / Critical Power ratings on new items |
| `bloodsuck` / `absorb` | Rename in UI; map from leech/avoidance ratings |

Document final taxonomy in architecture + Book of Knowledge stat glossary.

### Authoring and migration

| Source | Change |
| --- | --- |
| `equipment.yaml` / gems / enchantments | New keys: rating ids (`haste`, `criticalStrike`, …); deprecate direct `atkSpeed` on **new** content |
| `skillTrees.yaml` `statBonuses` | Allow `stat: haste` **or** keep granting primaries for simple nodes — **to be decided** |
| Combat buffs | Buff `stat` field may target **rating** or **primary**; sim applies buffs **before** or **after** mapping — pick one order and test |

**Migration:** Existing saves keep working: **direct primary bonuses still stack** until items are re-authored; loader accepts both during dual-write phase. Optional one-time re-roll not in scope.

### Combat sim integration

1. Sum **rating totals** from equipment, gems, enchants, skill tree, buffs (if buffs affect ratings).
2. **`resolveCombatPrimariesFromRatings`** → add to character base primaries (from level/class).
3. Pass **final** `atkSpeed`, `critRate`, … into `characterToBattleCharacter` / `simulateBattle` (unchanged battle API if primaries remain the output).

**Cooldowns / casts:** When skill system supports haste on CDs, use mapped **`skillHaste`** from same rating — document in [skills.yaml](../../src/config/default/yaml/skills.yaml) follow-up; battle Est. must include it (**stretch** after auto-attack haste).

### UI / UX

- **Character** — Ratings block + derived stats; tooltips explain mapping (“Haste increases attack speed and …”).
- **Item tooltips** — Show rating points; secondary line with estimated primary effect at current character level/rating total.
- **Book of Knowledge** — Stat definitions from `stats.yaml`.

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `stats.yaml` (+ loader) | Rating definitions, `mapTo` curves, display names |
| `src/lib/stats/` | Parse, `sumRatings`, `resolveCombatPrimariesFromRatings`, Vitest tables |
| `characterBonusStatId` / item parsers | Extend with rating ids; validate YAML |
| `recalculateCharacterCombatStats` | Ratings → primaries pipeline |
| `getCharacterStatRows` / tooltips | Show ratings + derived values |
| Battle sim | Consume final primaries only |
| Docs | `docs/features/01-character.md`, equipment features |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Curve location | Dedicated `stats.yaml` vs `game.yaml` section ([126](../history/126-global_game_and_class_config.md)) |
| Integer vs % on items | “+17 Haste” vs “+17 rating” display |
| Buff stacking | Additive ratings then one map vs map then add primaries |
| Class mastery | Per-class mastery effect tables |
| Cap / floor | Global haste cap; crit cap at 100% |
| PvE balance | Re-sim entire combat queue on stat formula change (existing reconcile) |

## Suggested implementation order

1. **Taxonomy doc + `stats.yaml` skeleton** — name ratings, pick v1 set (haste + criticalStrike minimum).
2. **Lib curves** — implement 1–2 curve kinds; unit tests with fixed expectations.
3. **Pipeline** — sum ratings from gear; map to primaries in `recalculateCharacterCombatStats`; battle unchanged inputs.
4. **UI** — character stat rows + item tooltip lines.
5. **Content** — convert a subset of default gear/gems to ratings; leave rest on legacy primaries until pass complete.
6. **Skill haste / cast time** (optional) — extend mapping outputs and battle sim.
7. **Primary stat cleanup** — remove deprecated direct `atkSpeed` on gear when content migrated.

## Related docs

- [01-character.md](../features/01-character.md) — stat display today
- [05-inventory.md](../features/05-inventory.md) — equipment tooltips
- [history/108-skill_tree_stat_bonus_nodes.md](../history/108-skill_tree_stat_bonus_nodes.md) — direct `critRate` on tree
- [../history/126-global_game_and_class_config.md](../history/126-global_game_and_class_config.md) — global coefficients if curves share caps
- [009-combat-death-and-resurrection.md](009-combat-death-and-resurrection.md) — combat balance sensitivity

## Why change

**Rating stats** make gear readable (“stack Haste”) and allow **one secondary** to affect **several** combat systems through explicit curves. Separating authoring from **resolved primaries** keeps battle sim simple while you **rethink** which primaries matter and tune conversion in config, not on every ring in `equipment.yaml`.