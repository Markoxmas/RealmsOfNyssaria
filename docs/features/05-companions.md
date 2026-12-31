# Companions

Route: `/companions` (legacy `/mounts` redirects here).

## Overview

- User opens **Companions** from the main navigation.
- **Pets** and **Mounts** tabs share one page.

## Pets tab

- **Owned pets** appear in a scrollable list on the left; **click** a pet to preview it below the slots, or **drag** it into one of **three active companion slots** on the right.
- Pets already placed in a slot stay in the roster but appear dimmed.
- Click a pet in the list or in an active slot to show its **image**, **name**, **flavor text**, and **ability rows** in the panel below the slots (up to three configured abilities per pet: buff, collect, etc.).
- For **buff** abilities on a **slotted** pet, use **Activate** / **Deactivate** to apply or remove combat and reward bonuses on your character. Active buffs show as icons on the **Character** page (under your name) and during **battle**; hover an icon for stat lines (including **Kill EXP** / **Kill gold** rate bonuses when configured). Those reward rates apply only to **monster kills** (battle, dungeon, boss queue)—not quest turn-in EXP, shop sales, or pet gather loot. Buff ability icons live under `public/assets/pets/` (e.g. `buff-ember-surge.png`).
- **Test content:** **Starling Familiar → Mentor's Chorus** grants +500% kill EXP; **Iron Beetle → Coin Hoard** grants +500% kill gold when activated.
- For **gather** abilities on a **slotted** pet, use **Activate** / **Deactivate** to start or stop timed gathering (config uses **`intervalSeconds`** between loot rolls). Only **one** gather task per pet; starting gather **turns off** that pet’s buffs, and activating a buff **stops** gather on that pet. Stopping gather before the next interval **discards** partial progress on the current cycle.
- The **Active companions** bar (top of the Pets tab) lists every slotted pet’s running buff or gather task, gather elapsed time, countdown to the next roll, and a **Claim** button when loot is ready. Active **buff** rows include the buff icon; hover for name, source pet, and stat lines. **Claim** moves pending items into your inventory, shows a summary modal, and **restarts** gather interval timers for pets still gathering.
- Dragging between slots rearranges or swaps assignments; dropping on the slot bar fills the first empty slot. Removing a pet from slots stops its buffs and gather task.
- Redux tracks **`ownedPetIds`**, **`loadout`**, **`activeBuffAbilityKeys`**, **`activeCollectTasksByPetId`**, and unclaimed **`pendingCollectLoot`**. Until persistence loads a save, **every configured pet is owned** for testing.

## Mounts tab

- Same behavior as before: **owned mounts** list on the left, **detail** (image, name, speed bonus text) on the right when selected.
- Redux **`ownedMountIds`**; mounts still apply automatically during map travel. See [Map](04-map.md) and [Tasks](03-tasks.md).
- When **`persistEnabled`** is `true`, owned mount ids and pet ownership/loadout are saved to `localStorage` with other slices. Older saves without a pets block still start with all pets owned and an empty pet loadout.