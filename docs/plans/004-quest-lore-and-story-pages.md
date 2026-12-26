# 004 — Quest lore and story pages

**Status:** Not implemented

## Problem (today)

- Quests in **`quests.yaml`** have a **`description`** field: an array of **plain-text paragraphs** shown in one scroll on the quest detail page before/after accept ([08-quests.md](../features/08-quests.md)).
- There is **no illustration**, **no paging**, and **no separate “briefing” vs “journal”** flow: accept is a single button under assignments and rewards on the same screen.
- **Book of Knowledge** quests tab repeats the same paragraph list — no rich layout.
- v1-plans called for readable **story / dialogue**; the current model is enough for a blurb, not for lore with art.

## Direction (target)

Add **config-driven quest lore**: multi-**page** stories the player **steps through** (like a short visual novel or WoW quest text panels). Each page is built from ordered **blocks** of **text** and/or **image**. After the story (or a skip path — **to be decided**), the player sees **objectives and rewards**, then **Accept**. On **ongoing** and **completed** quests, the detail view stays **practical** (assignments, tasks, rewards) with an optional **Read story** action to reopen the lore viewer.

### Content model (YAML)

Keep quests in **`src/config/default/yaml/quests.yaml`** (or split `questLore.yaml` referenced by id — **to be decided**). Extend the quest type:

```yaml
quests:
  - id: pirate-trouble
    title: Pirate Trouble
    # Optional short summary for list cards / BoK when lore exists
    summary: Raiders are threatening Palm Beach.
  lore:
    pages:
      - blocks:
          - type: image
            src: quests/pirate-trouble-01   # resolves like skill/map assets
            alt: Smuggler's camp at dusk
          - type: text
            paragraphs:
              - The harbormaster meets you at the jetty, voice low…
      - blocks:
          - type: text
            paragraphs:
              - "We'll pay well if you clear the beach."
          - type: image
            src: quests/pirate-trouble-02
            alt: Wanted poster
    assignments: [ … ]
    rewards: [ … ]
    exp: 150
```

Rules:

- **`lore.pages`** — non-empty array; each **page** is one “screen” in the UI (Next / Back).
- **`blocks`** — ordered on a page: **`text`** (`paragraphs: string[]`) and/or **`image`** (`src`, optional `alt` for a11y).
- A page may be text-only, image-only, or interleaved **text → image → text** as authors need.
- **Migration:** existing `description` arrays map to **one lore page** with a single text block (or copy into `summary` + one page) so old quests keep working until rewritten.
- Validate at parse time: known image refs, non-empty text paragraphs, at least one page when `lore` is present.

### Asset pipeline

- Lore images live under **`public/assets/quests/`** (or shared `public/assets/` with namespaced paths — match existing icon/map conventions in [architecture.md](../architecture.md)).
- Loader exposes a **`questLoreImageUrl(src)`** helper (same pattern as `skillIconUrl`).

### Accept flow (available quest)

1. Player opens quest from **Available**.
2. If **`lore`** exists: open **story mode** — page 1, **Next** until last page, **Back** optional; optional **Skip to objectives** (**to be decided**).
3. **Objectives screen** — assignments (descriptions only, no progress), rewards, **Accept**.
4. If no lore: objectives screen can match today’s layout (summary/description + accept).

Accept does **not** require viewing every page if skip is allowed; if not, disable Accept until last page seen once (**to be decided**).

### Ongoing / completed detail

- Default view: **title**, status, **summary** or one-line blurb, **assignments** (with progress / Create task), **rewards**, **Complete** when ready.
- **Read story** button opens the same **paged lore viewer** (read-only; no accept).
- Completed quests: same, without accept/complete actions.

### Quest list cards

- Show **title** only, or title + **`summary`** line — avoid dumping full lore in the accordion.

### Book of Knowledge

- Quest detail: show **`summary`** + optional **first lore image** thumbnail, or embed a read-only pager — **to be decided** (at minimum, mirror `summary` + link “full story” behavior consistent with game quest page).

### Layers

| Layer | Role |
| --- | --- |
| `quests.yaml` + parser | `lore.pages[]`, `summary`, migrate `description` |
| `src/lib/quests/` | Types, validation, default lore from legacy description |
| UI components | `QuestLorePager`, block renderers (text, image) |
| `QuestPage` | Route sub-states: story → briefing → accepted detail |
| BoK | Updated quest entries when lore ships |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Skip story | Allow skip vs require full read once before accept |
| `description` deprecation | Replace with `summary` + `lore` only after migration |
| Quest giver on map | Future: accept at NPC; lore plays on accept from map (**out of scope** v1 slice) |
| Localization | Single language in YAML for now |
| Audio / voice | Out of scope |

## Suggested implementation order

1. Types + parser + migration from `description` → default single-page lore.
2. **`QuestLorePager`** component (keyboard Next/Back, progress dots).
3. **Available** quest flow: lore → objectives → Accept.
4. **Ongoing/completed**: compact detail + **Read story**.
5. Refresh **1–2 example quests** with multi-page lore and images.
6. Update **08-quests.md**, BoK quest detail, [09-book-of-knowledge.md](../features/09-book-of-knowledge.md).

## Related docs

- [08-quests.md](../features/08-quests.md) — current accept/complete and assignments
- [09-book-of-knowledge.md](../features/09-book-of-knowledge.md) — quest tab
- [v1-plans.md](../v1-plans.md) — quest story intent

## Out of scope (first delivery)

- Branching dialogue or player choices in lore.
- In-world cutscenes on the map.
- Quest chains that auto-open the next quest’s lore.

## Why change

- **Lore + art** make quests memorable and explain *why* objectives matter.
- **Paging** keeps mobile-friendly reading without a wall of text.
- **Separate briefing vs journal** matches accept flow in RPGs while keeping the ongoing screen focused on tasks.