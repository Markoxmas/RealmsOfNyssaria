# 133 — Pet companion gather tasks and claim flow

**Commit:** `194c881` · Thu Dec 31, 2026 · *Add companion pet gather tasks with claim flow and activity bar.*

## What was done

- **Collect abilities** — YAML `intervalSeconds` and weighted `drops` (chances sum to 100); Moss Gatherer and Iron Beetle sample gathers.
- **Redux** — `activeCollectTasksByPetId`, `pendingCollectLoot`, gather/buff mutual exclusion, progress flush and **Claim** into inventory with interval reset.
- **UI** — Gather activate/deactivate and timers on pet detail; **Active companions** bar with buff icons (tooltips), gather countdowns, and claim modal.
- **Sync** — `PetCollectProgressSync` at app root for live and catch-up rolls.
- **Plan** — [011-reward-rate-buffs.md](../plans/011-reward-rate-buffs.md) indexed (not implemented).

## Outcome

Slotted pets can run parallel timed gather tasks; loot stays pending until the player claims it on the Companions page.