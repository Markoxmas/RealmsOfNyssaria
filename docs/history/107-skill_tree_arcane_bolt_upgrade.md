# 107 — Skill tree Arcane Bolt upgrade

**Commit:** `b8515cb` · Sun Dec 27, 2026 · *Add an Arcane Bolt skill-tree upgrade and 20 starter skill points.*

## What was done

- **Arcane Bolt split** — Base `arcane-bolt` has no proc. `arcane-bolt-ignite` is the same spell with a 50% Ignite chance.
- **`upgrade-skill` nodes** — Parser, known-skill swap, and loadout replacement when the upgrade is learned. The tree node uses the Arcane Bolt icon and a tooltip that describes the upgrade. The node sits under Blizzard, so Arcane Bolt itself does not branch to the upgrade.
- **Starter points** — `starterSkillPointsEnabled` starts a fresh character with 20 skill points. Level-ups still add 1.

## Outcome

Players can learn Arcane Bolt, then Blizzard, then upgrade Arcane Bolt so casts can Ignite, and can try the tree immediately with the testing skill-point pool.
