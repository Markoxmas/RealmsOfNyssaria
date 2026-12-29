# 004 — Character & creature portraits, place art, and unlockable skins

**Status:** Not implemented

## Problem (today)

- **Battle** (`BattlePage`, `CombatantStatus`) shows **names and bars only** — no character or monster artwork during fights (battle, dungeon, boss).
- **Character** (`/character`) shows stats and equipment layout but **no visual identity** (no portrait or avatar).
- **Shops** expose `merchantName` in config and UI but **no merchant portrait** on the place activity screen or `ShopPage`.
- **Map locations** use **tile sprites** (houses, docks, castles) on the grid; the **place activity** screen (`PlaceTasksPage`) is text and forms only — no dedicated **scene / NPC / building illustration** for “being there.”
- **Monsters** in `monsters.yaml` have combat stats but **no `portrait` / `sprite` id**; the Book of Knowledge and battle UI cannot show consistent art per monster.
- There is **no skin system**: one implicit look for the player; no unlock path tied to gear tiers, bosses, gold, or achievements ([001](001-achievement-system.md)).

## Direction (target)

Introduce **config-backed portrait assets** and a small set of **URL helpers** (like `itemIconUrl`, `skillIconUrl`, `getMapAssetUrl`). Surface art on **Character**, **Battle**, **shop**, and **location** screens. Add **character skins** — multiple player images with **unlock rules** and a **selected skin** saved on the character.

World content stays in YAML; PNGs live under `public/assets/` with predictable naming.

### Asset layout (illustrative)

| Folder | Contents | Example id → file |
| --- | --- | --- |
| `public/assets/characters/` | Player skins (full or bust, consistent aspect) | `nyssario-default.png`, `nyssario-dragon-slayer.png` |
| `public/assets/monsters/` | Combat / catalog portraits | `monkey.png`, `dragon.png` |
| `public/assets/merchants/` | Shop NPC portraits | `sela-palms.png` |
| `public/assets/places/` | Location scene or building art (optional per place) | `palm-forest.png`, `castle-of-dungeons.png` |

**Format:** PNG for v1 (same as items/skills). **Size / art direction** — one battle layout spec (e.g. portrait left, bars right) documented when implementing; missing asset → **placeholder** silhouette (**to be decided**: class-based default vs generic).

### Config extensions

**1. Character skins** — new file, e.g. `src/config/default/yaml/characterSkins.yaml`:

```yaml
# illustrative
skins:
  - id: nyssario-default
    name: Wanderer
    image: nyssario-default          # under characters/
    unlock:
      kind: default                  # granted at character creation
  - id: tier-one-vanguard
    name: Tier-one vanguard
    image: nyssario-tier-1
    unlock:
      kind: allEquippedSlotsMinTier
      tier: 1
  - id: dragon-slayer
    name: Dragon slayer
    image: nyssario-dragon
    unlock:
      kind: bossKills
      bossId: dragon
      target: 1
  - id: gilded-traveler
    name: Gilded traveler
    image: nyssario-gilded
    unlock:
      kind: shopSkin                 # or goldPurchase — see below
      goldCost: 50000
```

**Unlock kinds** should **reuse** the same criterion vocabulary as achievements where possible (`bossKills`, `allEquippedSlotsMinTier`, `goldHeld`, `achievementUnlocked`, …) so one evaluator in `src/lib/unlocks/` or achievements can drive both (**to be decided**: skins only vs achievements grant skins).

**Gold-purchased skins:** deduct gold once on unlock; idempotent if already owned. **Shop skin** may mean “buy from merchant X” or “pay gold on Character / Wardrobe UI” — **to be decided**.

**2. Monsters** — optional field on each monster in `monsters.yaml`:

```yaml
portrait: monkey    # default: monster id if file exists, else placeholder
```

**3. Merchants** — extend `shops.yaml`:

```yaml
merchantPortrait: sela-palms   # under merchants/
```

**4. Places** — optional illustration per **named place** (not every map tile):

- **Option A:** `placeArt: palm-forest` on map tile YAML next to `place:`.
- **Option B:** `places.yaml` keyed by place display name or stable `placeId` (**to be decided** — prefer stable id if places can rename).

Kingdom / “city” hubs (Highmarket, Castle of Dungeons) get **place art** on `PlaceTasksPage` header; wilderness nodes (Pine Hollow) optional.

### Runtime state

| State | Purpose | Persistence |
| --- | --- | --- |
| `unlockedSkinIds` | Set of skin ids the player may use | Yes |
| `equippedSkinId` | Active character portrait in UI and battle | Yes |

On **new character**, unlock `default` skin(s) and set `equippedSkinId`. **Re-evaluate** unlock rules when relevant events fire (boss kill, equip change, gold change, achievement unlock) — same hooks as plan 001.

**Do not** store image paths in Redux — resolve `skinId` → config → URL at render time.

### UI surfaces

| Screen | Art to show |
| --- | --- |
| **`/character`** | Large **equipped skin** portrait (above or beside equipment circle); entry to **skins** picker (modal or subsection): locked skins show requirement hint, owned skins selectable. |
| **`/tasks/.../battle`** | **Player skin** + **current monster portrait** flanking or above `CombatantStatus` (dungeon: update portrait per fight index). |
| **Place activity** | **Place illustration** (if configured) + optional **merchant bust** when shop section exists. |
| **`/map/.../shop`** | **Merchant portrait** + name + stock grid. |
| **Book of Knowledge** (stretch) | Monster entries show **portrait** when unlocked. |

Battle layout must stay readable with existing **floating combat text**, skill bar, and cast bar — portraits are **decorative**, not hit targets.

### Lib and loaders

| Module | Role |
| --- | --- |
| `characterSkins.yaml` + loader | `defaultCharacterSkinsById`, default skin id |
| `parseCharacterSkinsConfig.ts` | Validate unlock payloads |
| `characterSkinImageUrl.ts`, `monsterPortraitUrl.ts`, `merchantPortraitUrl.ts`, `placeArtUrl.ts` | Consistent `/assets/...` paths |
| `evaluateSkinUnlock.ts` | Pure unlock checks given character + counters + inventory |
| `src/features/character/` or `characterSkins/` | `skinUnlocked`, `skinEquipped`, listener updates |

Validate at load: referenced image ids exist on disk or in an allowlist manifest (**optional** Vitest like map asset tests).

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| YAML + loaders | Skins, monster portraits, merchant portraits, place art refs |
| `public/assets/{characters,monsters,merchants,places}/` | Art pack |
| `src/lib/` | URL builders, unlock evaluation |
| Redux + persist | `unlockedSkinIds`, `equippedSkinId` |
| Components | `CharacterPortrait`, `MonsterPortrait`, `MerchantPortrait`, `PlaceArtBanner`, `CharacterSkinsModal` |
| Pages | Wire Character, Battle, PlaceTasks, Shop |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Skin vs class | One skin set for all classes vs warrior/mage/ranger variants |
| Unlock UX | Auto-unlock toast vs “New skin available” on Character only |
| Paid skins | Gold on Character wardrobe vs item consumable “skin token” |
| Place art vs map tile | Large illustration on activity page only; map unchanged |
| Monster default | Omit `portrait` → use `id` as filename vs required field |
| Criteria sharing | Implement achievements first, or shared `unlockCriteria` type from day one |
| Placeholder art | Ship grey silhouettes until real PNGs exist |

## Suggested implementation order

1. **Asset conventions + URL helpers** — folders, placeholders, parser tests for optional yaml fields.
2. **Monster portraits** — `monsters.yaml` + battle page (single fight); dungeon/boss reuse same component.
3. **Character skins config + default skin** — state, persist, show on Character page (no extra unlocks yet).
4. **Unlock evaluation** — wire boss/tier/gold rules; expand skin catalog.
5. **Skins UI** — picker, equip, locked tooltips.
6. **Merchant + place art** — shops.yaml, place refs, ShopPage + PlaceTasksPage headers.
7. **Content pass** — default pack PNGs for starter monsters, one merchant, key kingdom places.
8. **Docs** — `docs/features/` (character, map, battle), architecture asset table; cross-link [001](001-achievement-system.md).

## Related docs

- [01-character.md](../features/01-character.md) — character page (today: no portrait)
- [04-map.md](../features/04-map.md) — places and shops
- [03-tasks.md](../features/03-tasks.md) — battle playback
- [architecture.md](../architecture.md) — `public/assets/` table
- [001-achievement-system.md](001-achievement-system.md) — overlapping unlock criteria
- [002-global-game-config.md](002-global-game-config.md) — unrelated but same “config not hardcode” direction

## Why change

Portraits make **combat and character** screens feel like a game rather than a spreadsheet. **Skins** add collectible progression beyond stats. **Merchant and place art** ground shops and kingdom locations in the world without replacing the tactical map tiles.