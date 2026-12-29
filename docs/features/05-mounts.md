# Mounts

Route: `/mounts`.

## Overview

- User opens **Mounts** from the main navigation.
- **Owned mounts** appear in a scrollable list on the left; selecting a name shows that mount on the right.
- Detail shows the mount **image**, **name**, and an info box with the **speed increase** percent. Specialist mounts also name the **terrain** (sea and mountain mounts note that they unlock crossing those terrains). **General** mounts state the percent only (no grass/swamp/road list). Travel routing and terrain rules are described in [Map](04-map.md) and [Tasks](03-tasks.md).
- Redux tracks **`ownedMountIds`**; new mounts are added later via `mountUnlocked` (shop, quests, etc.). Until persistence loads a save, **every configured mount is owned** for testing.
- When **`persistEnabled`** is `true`, owned mount ids are saved to `localStorage` with other slices. Older saves without a mounts block still start with all mounts owned.
- Owned mounts apply automatically during map travel. The highest applicable **speed increase** is used on each tile (for example a swamp specialist beats a weaker general mount on swamp). A **sea** mount unlocks sea tiles; a **mountain** mount unlocks mountain tiles. The character sheet **Mount** slot shows the mount currently used on the occupied tile.