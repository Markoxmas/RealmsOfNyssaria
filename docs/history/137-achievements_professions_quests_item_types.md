# 137 — Achievements: professions, quests, companions, requirement lists

**Commit:** `62ddc9a` · Wed Dec 31, 2026 · *Expand achievements with tabs, requirement lists, and companions milestones.*

## What was done

- **Criteria** — Item-type obtains, profession level / gather / craft units, quest and map-part quest completion, pet/mount owned counts and id lists; **`requirements`** arrays (AND logic) with legacy single-field YAML shorthand on kills, items, professions, quests, and companions.
- **UI** — Achievements page tabs: Monsters, Items, Professions, Quests, Companions; multi-condition progress shows conditions met; single thresholds keep numeric bars.
- **Runtime** — Snapshot sync for profession levels, quests, and owned pets/mounts; persistence for new counters; `mapPartId` on quests config for regional meta achievements.
- **Docs** — [10-achievements.md](../features/10-achievements.md) updated; removed the shipped achievements plan file and pointed cross-links at feature docs.

## Outcome

Designers can define layered achievement goals in `achievements.yaml` (including multi-target kills, items, and companion collections); players browse and track them on the expanded Achievements page.